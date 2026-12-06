// Interactive Packet Tracer-style Simulator UI for all 25 Computer Networks Practicals.
(function (root) {
const {
  splitEqualSubnets,
  computeVLSM,
  simulatePing,
  buildRoutingTable,
  createDhcpState,
  allocateDhcpForClient,
  releaseDhcpForClient,
} = root.NetLab;

function renderTopologySvg(topology, activeLinks = [], failedLinks = []) {
  const activeSet = new Set(activeLinks);
  const failedSet = new Set(failedLinks);
  const nodeMap = new Map(topology.nodes.map((n) => [n.id, n]));

  const linkEls = topology.links
    .map((link) => {
      const a = nodeMap.get(link.a);
      const b = nodeMap.get(link.b);
      if (!a || !b) return '';
      const isFailed = failedSet.has(link.id);
      const isActive = !isFailed && activeSet.has(link.id);
      const stroke = isFailed ? '#f43f5e' : isActive ? '#84cc16' : '#334d42';
      const width = isActive ? 3.5 : 2;
      const dash = isFailed ? '6 4' : '';
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;

      return `
        <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
              stroke="${stroke}" stroke-width="${width}" stroke-dasharray="${dash}" />
        ${
          link.subnet
            ? `<rect x="${mx - 48}" y="${my - 10}" width="96" height="16" rx="4" fill="#090d0b" stroke="#273a32"/>
               <text x="${mx}" y="${my + 1}" text-anchor="middle" fill="#a7f3d0" font-size="9" font-family="monospace">${link.subnet}</text>`
            : ''
        }
        ${isFailed ? `<text x="${mx}" y="${my - 12}" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="bold">LINK DOWN</text>` : ''}
      `;
    })
    .join('');

  const nodeEls = topology.nodes
    .map((n) => {
      let shape = '';
      if (n.type === 'router') {
        shape = `<circle cx="${n.x}" cy="${n.y}" r="22" fill="#065f46" stroke="#10b981" stroke-width="2.5"/>
                 <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#ecfdf5" font-size="11" font-weight="700">RTR</text>`;
      } else if (n.type === 'switch') {
        shape = `<rect x="${n.x - 24}" y="${n.y - 14}" width="48" height="28" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
                 <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">SW</text>`;
      } else if (n.type === 'server') {
        shape = `<rect x="${n.x - 18}" y="${n.y - 20}" width="36" height="40" rx="5" fill="#1e3a3a" stroke="#38bdf8" stroke-width="2"/>
                 <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="700">SRV</text>`;
      } else {
        shape = `<rect x="${n.x - 18}" y="${n.y - 14}" width="36" height="26" rx="4" fill="#111827" stroke="#6ee7b7" stroke-width="2"/>
                 <text x="${n.x}" y="${n.y + 3}" text-anchor="middle" fill="#ecfdf5" font-size="10" font-weight="700">PC</text>`;
      }

      const labelY = n.type === 'router' ? n.y - 28 : n.y + 26;
      const ipY = n.type === 'router' ? n.y + 34 : n.y + 38;
      return `
        ${shape}
        <text x="${n.x}" y="${labelY}" text-anchor="middle" fill="#ecfdf5" font-size="11" font-weight="600">${n.label}</text>
        ${n.ip ? `<text x="${n.x}" y="${ipY}" text-anchor="middle" fill="#94b3a6" font-size="9.5" font-family="monospace">${n.ip}</text>` : ''}
      `;
    })
    .join('');

  return `<svg viewBox="0 0 700 275" class="topo-svg">${linkEls}${nodeEls}</svg>`;
}

function mountLabSimulator(practical, container) {
  const topo = practical.topology;
  const hosts = topo.nodes.filter((n) => n.type === 'pc' || n.type === 'server');
  const routers = topo.nodes.filter((n) => n.type === 'router');

  let currentProtocol = topo.protocolMode || 'static';
  let failedLinks = [];
  let activeLinks = [];
  let lastPingOut = 'Select Source and Destination hosts and click "Run Ping" to test connectivity.';

  container.innerHTML = `
    <div class="sim-controls">
      ${
        hosts.length >= 2
          ? `<label>Source Host
              <select id="sim-src">${hosts.map((h, i) => `<option value="${h.id}" ${i === 0 ? 'selected' : ''}>${h.label} (${h.ip || ''})</option>`).join('')}</select>
            </label>
            <label>Destination Host
              <select id="sim-dst">${hosts.map((h, i) => `<option value="${h.id}" ${i === hosts.length - 1 ? 'selected' : ''}>${h.label} (${h.ip || ''})</option>`).join('')}</select>
            </label>
            <button class="btn primary" id="sim-ping">Run Ping</button>`
          : ''
      }
      ${
        topo.allowProtocolSwitch
          ? `<label>Routing Protocol
              <select id="sim-proto">${topo.allowProtocolSwitch.map((p) => `<option value="${p}" ${p === currentProtocol ? 'selected' : ''}>${p.toUpperCase()}</option>`).join('')}</select>
            </label>`
          : ''
      }
      ${
        routers.length > 0
          ? `<label>Inspect Router
              <select id="sim-rtr">${routers.map((r) => `<option value="${r.id}">${r.label}</option>`).join('')}</select>
            </label>`
          : ''
      }
      ${
        (topo.toggleableLinks || [])
          .map((lid) => `<button class="btn warn-btn" data-toggle-link="${lid}">Toggle Link ${lid}</button>`)
          .join('')
      }
    </div>

    <div id="sim-topo-wrap" class="topo-wrap"></div>

    <div class="sim-two-col">
      <div>
        <div class="mini-head">Ping / Connectivity Output</div>
        <div class="sim-log" id="sim-ping-log"></div>
      </div>
      <div>
        <div class="mini-head">Router CLI: show ip route</div>
        <div class="sim-log" id="sim-route-log"></div>
      </div>
    </div>

    ${practical.subnetSpec ? '<div id="sim-subnet-wrap" class="extra-panel"></div>' : ''}
    ${practical.dhcpSpec ? '<div id="sim-dhcp-wrap" class="extra-panel"></div>' : ''}
  `;

  const updateView = () => {
    container.querySelector('#sim-topo-wrap').innerHTML = renderTopologySvg(topo, activeLinks, failedLinks);
    container.querySelector('#sim-ping-log').textContent = lastPingOut;

    const rtrSel = container.querySelector('#sim-rtr');
    const routeLog = container.querySelector('#sim-route-log');
    if (rtrSel) {
      routeLog.textContent = buildRoutingTable(topo, rtrSel.value, currentProtocol, failedLinks);
    } else {
      routeLog.textContent = 'No Layer-3 router in this LAN (Layer-2 Switch + DHCP Server topology).';
    }
  };

  const pingBtn = container.querySelector('#sim-ping');
  if (pingBtn) {
    pingBtn.onclick = () => {
      const src = container.querySelector('#sim-src').value;
      const dst = container.querySelector('#sim-dst').value;
      const res = simulatePing(topo, src, dst, currentProtocol, failedLinks);
      activeLinks = res.route ? res.route.linkPath : [];
      lastPingOut = res.cliOutput;
      updateView();
    };
  }

  const protoSel = container.querySelector('#sim-proto');
  if (protoSel) {
    protoSel.onchange = () => {
      currentProtocol = protoSel.value;
      if (pingBtn) pingBtn.click();
      else updateView();
    };
  }

  const rtrSel = container.querySelector('#sim-rtr');
  if (rtrSel) rtrSel.onchange = updateView;

  container.querySelectorAll('[data-toggle-link]').forEach((btn) => {
    btn.onclick = () => {
      const lid = btn.dataset.toggleLink;
      if (failedLinks.includes(lid)) {
        failedLinks = failedLinks.filter((x) => x !== lid);
        btn.classList.remove('active-fail');
      } else {
        failedLinks = [...failedLinks, lid];
        btn.classList.add('active-fail');
      }
      if (pingBtn) pingBtn.click();
      else updateView();
    };
  });

  if (practical.subnetSpec) renderSubnetWidget(practical.subnetSpec, container.querySelector('#sim-subnet-wrap'));
  if (practical.dhcpSpec) renderDhcpWidget(practical.dhcpSpec, container.querySelector('#sim-dhcp-wrap'));

  if (pingBtn) pingBtn.click();
  else updateView();
}

function renderSubnetWidget(spec, el) {
  const rows = spec.vlsm
    ? computeVLSM(spec.baseIp, spec.baseCidr, spec.vlsm)
    : splitEqualSubnets(spec.baseIp, spec.baseCidr, spec.numSubnets);

  el.innerHTML = `
    <div class="mini-head">Calculated Subnetting Table (${spec.baseIp}/${spec.baseCidr}${spec.vlsm ? ' — VLSM' : ` ÷ ${spec.numSubnets}`})</div>
    <div class="table-scroll">
      <table class="tt-table">
        <thead>
          <tr>
            <th># / Dept</th><th>Network ID</th><th>Mask</th><th>First Host</th><th>Last Host</th><th>Broadcast</th><th>Usable</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r, idx) => `
            <tr>
              <td>${r.name || (spec.names && spec.names[idx]) || `Subnet ${r.index}`}</td>
              <td>${r.network}/${r.cidr}</td>
              <td>${r.mask}</td>
              <td>${r.firstHost}</td>
              <td>${r.lastHost}</td>
              <td>${r.broadcast}</td>
              <td>${r.usableHosts}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderDhcpWidget(spec, el) {
  let state = createDhcpState(spec.pools, spec.clients);
  // Pre-allocate initially so user immediately sees bound/APIPA state, while still allowing Release/Renew!
  state.clients.forEach((c) => allocateDhcpForClient(state, c.id));

  const paint = () => {
    el.innerHTML = `
      <div class="mini-head">Interactive DHCP Server & Client Lease Console</div>
      <div class="sim-controls" style="margin-top:8px">
        <button class="btn primary" id="dhcp-all">Renew All Clients</button>
        <button class="btn" id="dhcp-reset">Release All</button>
      </div>
      <div class="table-scroll">
        <table class="tt-table">
          <thead>
            <tr><th>Client</th><th>Pool</th><th>IPv4 Address</th><th>Subnet Mask</th><th>Gateway</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${state.clients
              .map(
                (c) => `
              <tr class="${c.status.includes('APIPA') ? 'row-warn' : c.status.includes('Bound') ? 'row-ok' : ''}">
                <td><strong>${c.id}</strong></td>
                <td>${c.poolName}</td>
                <td>${c.ip || '0.0.0.0'}</td>
                <td>${c.mask || '0.0.0.0'}</td>
                <td>${c.gateway || 'N/A'}</td>
                <td>${c.status}</td>
                <td>
                  <button class="btn btn-xs" data-dhcp-renew="${c.id}">Renew</button>
                  <button class="btn btn-xs" data-dhcp-rel="${c.id}">Release</button>
                </td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
      <div class="sim-log" style="margin-top:10px; min-height:90px">${state.log.slice(-8).join('\n')}</div>
    `;

    el.querySelector('#dhcp-all').onclick = () => {
      state.clients.forEach((c) => allocateDhcpForClient(state, c.id));
      paint();
    };
    el.querySelector('#dhcp-reset').onclick = () => {
      state.clients.forEach((c) => releaseDhcpForClient(state, c.id));
      paint();
    };
    el.querySelectorAll('[data-dhcp-renew]').forEach((b) => {
      b.onclick = () => {
        allocateDhcpForClient(state, b.dataset.dhcpRenew);
        paint();
      };
    });
    el.querySelectorAll('[data-dhcp-rel]').forEach((b) => {
      b.onclick = () => {
        releaseDhcpForClient(state, b.dataset.dhcpRel);
        paint();
      };
    });
  };
  paint();
}

root.NetLab = Object.assign(root.NetLab || {}, { mountLabSimulator });
})(globalThis);
