// Pure Computer Networks simulation engine for all 25 Cisco Packet Tracer practicals.
// Works in classic browser scripts (file:// and http://) and Node.js verification tests.
(function (root) {

function ipToInt(ip) {
  const parts = ip.trim().split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    throw new Error(`Invalid IPv4 address: ${ip}`);
  }
  return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
}

function intToIp(num) {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

function cidrToMask(cidr) {
  const maskInt = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
  return intToIp(maskInt);
}

function wildcardFromCidr(cidr) {
  const maskInt = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
  return intToIp((~maskInt) >>> 0);
}

function subnetInfo(netInt, cidr) {
  const size = Math.pow(2, 32 - cidr);
  const bcastInt = (netInt + size - 1) >>> 0;
  const usable = cidr >= 31 ? 0 : size - 2;
  return {
    network: intToIp(netInt),
    cidr,
    mask: cidrToMask(cidr),
    wildcard: wildcardFromCidr(cidr),
    firstHost: cidr >= 31 ? intToIp(netInt) : intToIp((netInt + 1) >>> 0),
    lastHost: cidr >= 31 ? intToIp(bcastInt) : intToIp((bcastInt - 1) >>> 0),
    broadcast: intToIp(bcastInt),
    usableHosts: usable,
    totalAddresses: size,
  };
}

function splitEqualSubnets(baseIp, baseCidr, numSubnets) {
  const bits = Math.ceil(Math.log2(Math.max(1, numSubnets)));
  const newCidr = baseCidr + bits;
  if (newCidr > 30) throw new Error('Too many subnets for usable host range.');
  const maskInt = (0xffffffff << (32 - baseCidr)) >>> 0;
  const startInt = (ipToInt(baseIp) & maskInt) >>> 0;
  const step = Math.pow(2, 32 - newCidr);
  const count = Math.pow(2, bits);
  const list = [];
  for (let i = 0; i < count; i++) {
    const info = subnetInfo((startInt + i * step) >>> 0, newCidr);
    list.push({ index: i + 1, ...info });
  }
  return list;
}

function computeVLSM(baseIp, baseCidr, requirements) {
  // requirements: [{ name: 'Dept A', hosts: 100 }, ...]
  const maskInt = (0xffffffff << (32 - baseCidr)) >>> 0;
  let cursor = (ipToInt(baseIp) & maskInt) >>> 0;
  const blockEnd = (cursor + Math.pow(2, 32 - baseCidr)) >>> 0;

  const sorted = [...requirements].sort((a, b) => b.hosts - a.hosts);
  const allocated = [];
  for (const req of sorted) {
    let hostBits = 2;
    while (Math.pow(2, hostBits) - 2 < req.hosts) hostBits++;
    const cidr = 32 - hostBits;
    const size = Math.pow(2, hostBits);
    // Align cursor to block size
    if (cursor % size !== 0) {
      cursor = (Math.ceil(cursor / size) * size) >>> 0;
    }
    if (cursor + size > blockEnd) {
      throw new Error(`VLSM overflow: cannot fit ${req.name} (${req.hosts} hosts) inside ${baseIp}/${baseCidr}`);
    }
    allocated.push({
      name: req.name,
      neededHosts: req.hosts,
      ...subnetInfo(cursor, cidr),
    });
    cursor = (cursor + size) >>> 0;
  }
  return allocated;
}

function findBestPath(topology, srcNodeId, dstNodeId, protocolMode, failedLinks = []) {
  const failed = new Set(failedLinks);
  const adj = new Map();
  for (const n of topology.nodes) adj.set(n.id, []);

  for (const link of topology.links) {
    if (failed.has(link.id)) continue;
    const cost = protocolMode === 'ospf' || protocolMode === 'rip+ospf' ? (link.cost || 10) : 1;
    adj.get(link.a)?.push({ to: link.b, cost, linkId: link.id });
    adj.get(link.b)?.push({ to: link.a, cost, linkId: link.id });
  }

  // Dijkstra
  const dist = new Map([[srcNodeId, 0]]);
  const prev = new Map();
  const visited = new Set();
  const pq = [{ id: srcNodeId, d: 0 }];

  while (pq.length > 0) {
    pq.sort((x, y) => x.d - y.d);
    const curr = pq.shift();
    if (visited.has(curr.id)) continue;
    visited.add(curr.id);
    if (curr.id === dstNodeId) break;

    for (const edge of adj.get(curr.id) || []) {
      if (visited.has(edge.to)) continue;
      const nd = curr.d + edge.cost;
      if (!dist.has(edge.to) || nd < dist.get(edge.to)) {
        dist.set(edge.to, nd);
        prev.set(edge.to, { node: curr.id, linkId: edge.linkId });
        pq.push({ id: edge.to, d: nd });
      }
    }
  }

  if (!dist.has(dstNodeId)) return null;

  const nodePath = [];
  const linkPath = [];
  let cur = dstNodeId;
  while (cur) {
    nodePath.unshift(cur);
    const p = prev.get(cur);
    if (!p) break;
    linkPath.unshift(p.linkId);
    cur = p.node;
  }
  return { nodePath, linkPath, metric: dist.get(dstNodeId) };
}

function simulatePing(topology, srcId, dstId, protocolMode = 'static', failedLinks = []) {
  const src = topology.nodes.find((n) => n.id === srcId);
  const dst = topology.nodes.find((n) => n.id === dstId);
  if (!src || !dst) return { success: false, cliOutput: 'Invalid source or destination host.' };

  if (srcId === dstId) {
    return {
      success: true,
      hops: 0,
      cliOutput: `Pinging ${dst.ip} with 32 bytes of data:\nReply from ${dst.ip}: bytes=32 time<1ms TTL=128\n\nPing statistics: Sent = 4, Received = 4, Lost = 0 (0% loss)`,
    };
  }

  const route = findBestPath(topology, srcId, dstId, protocolMode, failedLinks);
  if (!route) {
    return {
      success: false,
      hops: 0,
      cliOutput: `Pinging ${dst.ip} with 32 bytes of data:\nRequest timed out.\nDestination host unreachable.\n\nPing statistics: Sent = 4, Received = 0, Lost = 4 (100% loss)`,
    };
  }

  const routerHops = route.nodePath.filter((id) => id.startsWith('R')).length;
  const ttl = Math.max(1, 128 - routerHops);
  const rtt = Math.max(1, routerHops * 2 + 1);
  const pathNames = route.nodePath.join(' -> ');

  const lines = [
    `C:\\> ping ${dst.ip}`,
    `Pinging ${dst.ip} with 32 bytes of data:`,
    `Reply from ${dst.ip}: bytes=32 time=${rtt}ms TTL=${ttl}`,
    `Reply from ${dst.ip}: bytes=32 time=${rtt}ms TTL=${ttl}`,
    `Reply from ${dst.ip}: bytes=32 time=${Math.max(1, rtt - 1)}ms TTL=${ttl}`,
    `Reply from ${dst.ip}: bytes=32 time=${rtt}ms TTL=${ttl}`,
    ``,
    `Ping statistics for ${dst.ip}: Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)`,
    `Active Path (${protocolMode.toUpperCase()}): ${pathNames}`,
  ];
  return { success: true, hops: routerHops, route, cliOutput: lines.join('\n') };
}

function buildRoutingTable(topology, routerId, protocolMode = 'static', failedLinks = []) {
  const failed = new Set(failedLinks);
  const router = topology.nodes.find((n) => n.id === routerId);
  if (!router) return 'Router not found.';

  const lines = [
    `${routerId}# show ip route`,
    'Codes: C - connected, S - static, R - RIP, O - OSPF, * - candidate default',
    '',
  ];

  // Directly connected subnets via links touching routerId
  const connectedSubnets = new Set();
  for (const link of topology.links) {
    if ((link.a === routerId || link.b === routerId) && !failed.has(link.id) && link.subnet) {
      connectedSubnets.add(`${link.subnet} is directly connected, ${link.a === routerId ? (link.ifA || 'Gig0/0') : (link.ifB || 'Gig0/1')}`);
    }
  }
  for (const c of connectedSubnets) lines.push(`C    ${c}`);

  // Remote LAN subnets reachable through other nodes
  const remoteSubnets = new Map();
  for (const link of topology.links) {
    if (link.subnet && link.a !== routerId && link.b !== routerId) {
      remoteSubnets.set(link.subnet, link.a.startsWith('R') ? link.a : link.b);
    }
  }

  for (const [subnet, targetNode] of remoteSubnets.entries()) {
    const path = findBestPath(topology, routerId, targetNode, protocolMode, failedLinks);
    if (!path || path.nodePath.length < 2) continue;
    const nextHopNode = path.nodePath[1];
    const routerCount = path.nodePath.filter((id) => id.startsWith('R')).length - 1;

    if (protocolMode === 'static') {
      lines.push(`S    ${subnet} [1/0] via ${nextHopNode}`);
    } else if (protocolMode === 'default') {
      lines.push(`S*   0.0.0.0/0 [1/0] via ${nextHopNode}  (reaches ${subnet})`);
    } else if (protocolMode === 'ripv2') {
      lines.push(`R    ${subnet} [120/${Math.max(1, routerCount)}] via ${nextHopNode}`);
    } else if (protocolMode === 'ospf') {
      lines.push(`O    ${subnet} [110/${path.metric}] via ${nextHopNode}`);
    } else if (protocolMode === 'rip+ospf') {
      lines.push(`O    ${subnet} [110/${path.metric}] via ${nextHopNode}  (OSPF AD=110 beats RIP AD=120)`);
    }
  }

  if (router.passiveInterfaces && router.passiveInterfaces.length > 0 && (protocolMode === 'ripv2' || protocolMode === 'rip+ospf')) {
    lines.push('');
    lines.push(`Passive Interface(s): ${router.passiveInterfaces.join(', ')} (RIP updates suppressed on LAN)`);
  }

  return lines.join('\n');
}

function createDhcpState(pools, initialClients) {
  return {
    pools: pools.map((p) => ({ ...p, excludedSet: new Set(p.excluded || []) })),
    clients: initialClients.map((c) => ({ ...c, ip: null, mask: null, gateway: null, dns: null, status: 'Unconfigured' })),
    log: [],
  };
}

function allocateDhcpForClient(state, clientId) {
  const client = state.clients.find((c) => c.id === clientId);
  if (!client) return state;
  const pool = state.pools.find((p) => p.name === client.poolName) || state.pools[0];
  if (!pool) return state;

  const usedIps = new Set(state.clients.filter((c) => c.ip && !c.ip.startsWith('169.254.')).map((c) => c.ip));
  const startInt = ipToInt(pool.startIp);
  const endInt = ipToInt(pool.endIp);

  let assigned = null;
  for (let addr = startInt; addr <= endInt; addr++) {
    const candidate = intToIp(addr >>> 0);
    if (!pool.excludedSet.has(candidate) && !usedIps.has(candidate)) {
      assigned = candidate;
      break;
    }
  }

  if (assigned) {
    client.ip = assigned;
    client.mask = pool.mask;
    client.gateway = pool.gateway;
    client.dns = pool.dns || '8.8.8.8';
    client.status = pool.relayVia ? `DHCP Bound (via Relay ${pool.relayVia})` : 'DHCP Bound';
    state.log.push(`[DORA] ${client.id}: Discover -> Offer ${assigned} -> Request -> ACK (${pool.name})`);
  } else {
    // Pool exhausted -> APIPA fallback
    const hostByte = 10 + state.clients.indexOf(client);
    client.ip = `169.254.1.${hostByte}`;
    client.mask = '255.255.0.0';
    client.gateway = 'N/A';
    client.dns = 'N/A';
    client.status = 'APIPA (Pool Exhausted)';
    state.log.push(`[WARN] ${client.id}: Pool '${pool.name}' exhausted! Fallback to APIPA ${client.ip}/16`);
  }
  return state;
}

function releaseDhcpForClient(state, clientId) {
  const client = state.clients.find((c) => c.id === clientId);
  if (!client) return state;
  const prev = client.ip || '0.0.0.0';
  client.ip = '0.0.0.0';
  client.mask = '0.0.0.0';
  client.gateway = 'N/A';
  client.status = 'Released (ipconfig /release)';
  state.log.push(`[RELEASE] ${client.id}: Released ${prev}`);
  return state;
}

root.NetLab = Object.assign(root.NetLab || {}, {
  ipToInt,
  intToIp,
  cidrToMask,
  wildcardFromCidr,
  splitEqualSubnets,
  computeVLSM,
  findBestPath,
  simulatePing,
  buildRoutingTable,
  createDhcpState,
  allocateDhcpForClient,
  releaseDhcpForClient,
});
})(globalThis);
