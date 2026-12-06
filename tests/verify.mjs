import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../engines/network.js';
import '../data/practicals-1.js';
import '../data/practicals-2.js';

const {
  PRACTICALS,
  splitEqualSubnets,
  computeVLSM,
  simulatePing,
  buildRoutingTable,
  createDhcpState,
  allocateDhcpForClient,
  releaseDhcpForClient,
} = globalThis.NetLab;

// 1. Verify all 25 practicals are complete and sequentially numbered
assert.equal(PRACTICALS.length, 25);
PRACTICALS.forEach((p, idx) => {
  assert.equal(p.number, idx + 1);
  assert.ok(p.title && p.objectives && p.apparatus && p.theory && p.procedure);
  assert.ok(p.outputImage && fs.existsSync(p.outputImage), `Missing output image for Practical ${p.number}`);
  assert.ok(Array.isArray(p.addressingTable) && p.addressingTable.length > 0);
  assert.ok(p.topology && Array.isArray(p.topology.nodes) && Array.isArray(p.topology.links));
  assert.ok(p.iosConfig && p.verificationOutput && p.conclusion);

  // Verify end-to-end ping between first and last host on every topology
  const hosts = p.topology.nodes.filter((n) => n.type === 'pc' || n.type === 'server');
  if (hosts.length >= 2) {
    const pingRes = simulatePing(p.topology, hosts[0].id, hosts[hosts.length - 1].id, p.topology.protocolMode);
    assert.equal(pingRes.success, true, `Ping failed on Practical ${p.number}`);
  }
});

// 2. Verify Subnetting Practicals (#4, #9, #14, #19)
const s4 = splitEqualSubnets('192.168.20.0', 24, 4);
assert.equal(s4.length, 4);
assert.equal(s4[0].cidr, 26);
assert.equal(s4[1].network, '192.168.20.64');

const s8 = splitEqualSubnets('192.168.50.0', 24, 8);
assert.equal(s8.length, 8);
assert.equal(s8[2].network, '192.168.50.64');

const s2 = splitEqualSubnets('192.168.100.0', 24, 2);
assert.equal(s2.length, 2);
assert.equal(s2[1].network, '192.168.100.128');

const s16 = splitEqualSubnets('192.168.5.0', 24, 16);
assert.equal(s16.length, 16);
assert.equal(s16[2].network, '192.168.5.32');

// 3. Verify VLSM Practical #24 (100, 50, 20 hosts)
const vlsm = computeVLSM('192.168.30.0', 24, [
  { name: 'Dept A', hosts: 100 },
  { name: 'Dept B', hosts: 50 },
  { name: 'Dept C', hosts: 20 },
]);
assert.equal(vlsm[0].network + '/' + vlsm[0].cidr, '192.168.30.0/25');
assert.equal(vlsm[1].network + '/' + vlsm[1].cidr, '192.168.30.128/26');
assert.equal(vlsm[2].network + '/' + vlsm[2].cidr, '192.168.30.192/27');

// 4. Verify OSPF Triangle Link Failure Rerouting (#13)
const p13 = PRACTICALS[12];
const reroute = simulatePing(p13.topology, 'PC0', 'PC2', 'ospf', ['L_R1_R3']);
assert.equal(reroute.success, true);
assert.ok(reroute.route.nodePath.includes('R2'));

// 5. Verify RIPv2 + OSPF AD Preference (#23)
const p23 = PRACTICALS[22];
const rt23 = buildRoutingTable(p23.topology, 'R1', 'rip+ospf');
assert.ok(rt23.includes('OSPF AD=110 beats RIP AD=120'));

// 6. Verify DHCP Release/Renew (#20) & APIPA Exhaustion (#25)
const p25 = PRACTICALS[24];
const dhcp = createDhcpState(p25.dhcpSpec.pools, p25.dhcpSpec.clients);
dhcp.clients.forEach((c) => allocateDhcpForClient(dhcp, c.id));
assert.equal(dhcp.clients[0].ip, '192.168.99.4');
assert.equal(dhcp.clients[2].ip, '192.168.99.6');
assert.ok(dhcp.clients[3].ip.startsWith('169.254.'));
releaseDhcpForClient(dhcp, 'PC0');
assert.equal(dhcp.clients[0].ip, '0.0.0.0');

console.log('ALL 25 COMPUTER NETWORKS PRACTICALS & SIMULATOR ENGINES VERIFIED!');
