// Computer Networks & Cisco Packet Tracer Lab Practicals 14 - 25 (Detailed Edition)
(function (root) {
const PRACTICALS_2 = [
  {
    id: 'p14',
    number: 14,
    category: 'Subnetting & VLSM',
    shortTitle: 'Subnet 192.168.100.0/24 (÷2)',
    title: 'Practical 14: Divide the Class C Network 192.168.100.0/24 into Two Subnets for the Faculty and Student Networks and Verify Inter-Subnet Communication',
    objectives: `
      <ol>
        <li>To borrow 1 host bit from <code>192.168.100.0/24</code> to form <code>2¹ = 2</code> subnets (<code>/25</code>, mask <code>255.255.255.128</code>).</li>
        <li>To assign Subnet 1 (<code>192.168.100.0/25</code>) to Faculty and Subnet 2 (<code>192.168.100.128/25</code>) to Student Network.</li>
        <li>To verify inter-subnet communication across the router using Ping.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × 2911 Router (R1), 2 × 2960 Switches, 4 × PCs, Straight-Through cables.',
    theory: `
      <p>Borrowing <strong>1 host bit</strong> from a <code>/24</code> Class C network creates <code>2¹ = 2</code> equal subnets with prefix <code>/25</code> (<code>255.255.255.128</code>). Each half contains <code>128</code> total IP addresses and <code>126</code> usable host addresses: Subnet 1 spans <code>.0–.127</code> and Subnet 2 spans <code>.128–.255</code>.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Calculate Two Halves:</strong> Split <code>192.168.100.0/24</code> into <code>192.168.100.0/25</code> (usable <code>.1–.126</code>) and <code>192.168.100.128/25</code> (usable <code>.129–.254</code>).</li>
        <li><strong>Build Topology:</strong> Connect <code>R1 (Gig0/0)</code> → <code>SW-Faculty</code> (Fac-PC1, Fac-PC2) and <code>R1 (Gig0/1)</code> → <code>SW-Student</code> (Stu-PC1, Stu-PC2).</li>
        <li><strong>Configure Interfaces &amp; Hosts:</strong> Assign <code>192.168.100.1/25</code> and <code>192.168.100.129/25</code> on R1, and configure all 4 PCs with mask <code>255.255.255.128</code>.</li>
        <li><strong>Verify:</strong> Run <code>ping 192.168.100.138</code> from <code>Fac-PC1</code> and inspect <code>show ip route</code> on R1.</li>
      </ol>
    `,
    subnetSpec: { baseIp: '192.168.100.0', baseCidr: 24, numSubnets: 2, names: ['Faculty Network', 'Student Network'] },
    addressingTable: [
      ['R1', 'Gig0/0 (Faculty)', '192.168.100.1', '255.255.255.128', 'N/A'],
      ['R1', 'Gig0/1 (Student)', '192.168.100.129', '255.255.255.128', 'N/A'],
      ['Fac-PC1/2', 'FastEth0', '192.168.100.10–.11', '255.255.255.128', '192.168.100.1'],
      ['Stu-PC1/2', 'FastEth0', '192.168.100.138–.139', '255.255.255.128', '192.168.100.129'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1', x: 350, y: 55, ip: '.1 / .129 (/25)' },
        { id: 'S1', type: 'switch', label: 'SW-Faculty', x: 175, y: 140 },
        { id: 'S2', type: 'switch', label: 'SW-Student', x: 525, y: 140 },
        { id: 'PC0', type: 'pc', label: 'Fac-PC1', x: 95, y: 225, ip: '192.168.100.10' },
        { id: 'PC1', type: 'pc', label: 'Fac-PC2', x: 255, y: 225, ip: '192.168.100.11' },
        { id: 'PC2', type: 'pc', label: 'Stu-PC1', x: 445, y: 225, ip: '192.168.100.138' },
        { id: 'PC3', type: 'pc', label: 'Stu-PC2', x: 605, y: 225, ip: '192.168.100.139' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.100.0/25' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.100.128/25' },
        { id: 'L3', a: 'S1', b: 'PC0' }, { id: 'L4', a: 'S1', b: 'PC1' },
        { id: 'L5', a: 'S2', b: 'PC2' }, { id: 'L6', a: 'S2', b: 'PC3' },
      ],
    },
    iosConfig: `enable
configure terminal
interface GigabitEthernet0/0
 ip address 192.168.100.1 255.255.255.128
 no shutdown
interface GigabitEthernet0/1
 ip address 192.168.100.129 255.255.255.128
 no shutdown
end`,
    verificationOutput: `R1# show ip route
C    192.168.100.0/25 is directly connected, GigabitEthernet0/0
C    192.168.100.128/25 is directly connected, GigabitEthernet0/1

Fac-PC1> ping 192.168.100.138
Reply from 192.168.100.138: bytes=32 time=2ms TTL=127`,
    outputImage: 'assets/outputs/p14.svg',
    conclusion:
      'Divided 192.168.100.0/24 into two /25 subnets and verified inter-subnet routing between Faculty and Student PCs.',
  },
  {
    id: 'p15',
    number: 15,
    category: 'DHCP',
    shortTitle: 'DHCP Relay Agent',
    title: 'Practical 15: Configure a DHCP Server on a Different Network from the Clients and Use a Relay Agent on the Router so That the Clients Still Obtain IP Addresses',
    objectives: `
      <ol>
        <li>To place a dedicated DHCP Server in a separate network (<code>192.168.20.0/24</code>) from client PCs (<code>192.168.10.0/24</code>).</li>
        <li>To configure <code>ip helper-address 192.168.20.2</code> on the client-facing router interface (<code>Gig0/0</code>).</li>
        <li>To observe broadcast DHCP Discover messages converted into unicast packets and verify clients obtain valid leases.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × 2911 Router (R1), 2 × Switches, 1 × Server-PT (DHCP), 2 × Client PCs.',
    theory: `
      <p>Routers block Layer-2 broadcasts (<code>255.255.255.255</code>) by default, so a client's DHCP Discover never reaches a DHCP server located across a router. Issuing <code>ip helper-address &lt;server-ip&gt;</code> on the client-side router interface enables a <strong>DHCP Relay Agent</strong> that forwards UDP port 67/68 broadcasts as <strong>unicast</strong> packets to the remote server (setting <code>giaddr = 192.168.10.1</code> so the server picks the right pool).</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build Multi-Subnet LAN:</strong> Connect Client LAN (PC0, PC1 → SW-Clients → <code>R1 Gig0/0</code>) and Server LAN (<code>R1 Gig0/1</code> → SW-Server → DHCP-Srv).</li>
        <li><strong>Configure DHCP Server:</strong> Set static IP <code>192.168.20.2</code> (GW <code>192.168.20.1</code>) and under <strong>Services → DHCP</strong> create pool <code>CLIENT_POOL</code> for <code>192.168.10.0/24</code> (GW <code>192.168.10.1</code>, Start <code>192.168.10.10</code>).</li>
        <li><strong>Configure Relay on R1:</strong> Under <code>interface GigabitEthernet0/0</code> execute <code>ip helper-address 192.168.20.2</code>.</li>
        <li><strong>Verify Leases:</strong> Switch PC0 and PC1 to <strong>DHCP</strong> and confirm they receive <code>192.168.10.10</code> and <code>192.168.10.11</code>.</li>
      </ol>
    `,
    dhcpSpec: {
      pools: [{ name: 'REMOTE_CLIENT_POOL', network: '192.168.10.0', mask: '255.255.255.0', gateway: '192.168.10.1', startIp: '192.168.10.10', endIp: '192.168.10.100', relayVia: '192.168.20.2' }],
      clients: [
        { id: 'PC0', poolName: 'REMOTE_CLIENT_POOL' },
        { id: 'PC1', poolName: 'REMOTE_CLIENT_POOL' },
      ],
    },
    addressingTable: [
      ['R1', 'Gig0/0 (Client LAN)', '192.168.10.1 (ip helper-address 192.168.20.2)', '255.255.255.0', 'N/A'],
      ['R1', 'Gig0/1 (Server LAN)', '192.168.20.1', '255.255.255.0', 'N/A'],
      ['DHCP-Server', 'FastEth0 (Static)', '192.168.20.2', '255.255.255.0', '192.168.20.1'],
      ['PC0–PC1', 'DHCP via Relay', '192.168.10.10–.11', '255.255.255.0', '192.168.10.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1 (Relay)', x: 350, y: 55, ip: '10.1 / 20.1' },
        { id: 'S1', type: 'switch', label: 'SW-Clients', x: 175, y: 140 },
        { id: 'S2', type: 'switch', label: 'SW-Server', x: 525, y: 140 },
        { id: 'PC0', type: 'pc', label: 'PC0', x: 105, y: 225, ip: '192.168.10.10' },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 245, y: 225, ip: '192.168.10.11' },
        { id: 'SRV', type: 'server', label: 'DHCP-Srv', x: 525, y: 225, ip: '192.168.20.2' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.10.0/24' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.20.0/24' },
        { id: 'L3', a: 'S1', b: 'PC0' }, { id: 'L4', a: 'S1', b: 'PC1' },
        { id: 'L5', a: 'S2', b: 'SRV' },
      ],
    },
    iosConfig: `! === R1 Relay Agent Configuration ===
enable
configure terminal
interface GigabitEthernet0/0
 description Client LAN
 ip address 192.168.10.1 255.255.255.0
 ip helper-address 192.168.20.2
 no shutdown
interface GigabitEthernet0/1
 description DHCP Server Network
 ip address 192.168.20.1 255.255.255.0
 no shutdown
end`,
    verificationOutput: `PC0> ipconfig
IPv4 Address. . . . . . . . . . . : 192.168.10.10
Subnet Mask . . . . . . . . . . . : 255.255.255.0
Default Gateway . . . . . . . . . : 192.168.10.1
DHCP Request Successful (Relayed via 192.168.10.1 to 192.168.20.2)`,
    outputImage: 'assets/outputs/p15.svg',
    conclusion:
      'Configured ip helper-address on R1 so broadcast DHCP requests from 192.168.10.0/24 were relayed across the router to the remote DHCP server in 192.168.20.0/24.',
  },
  {
    id: 'p16',
    number: 16,
    category: 'LAN Design',
    shortTitle: 'Two-Floor Class A LAN',
    title: 'Practical 16: Build a Two-Floor Company LAN Using One Router, Two Switches and Six PCs with Class A Private IP Addressing, and Verify Connectivity Using Ping',
    objectives: `
      <ol>
        <li>To build a Two-Floor Company LAN using 1 Router, 2 Switches, and 6 PCs (3 PCs per floor).</li>
        <li>To assign Class A private IPv4 addresses (<code>10.1.0.0/16</code> and <code>10.2.0.0/16</code> from the <code>10.0.0.0/8</code> private space).</li>
        <li>To verify inter-floor connectivity across the router using Ping.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × 2911 Router (Company-R1), 2 × Switches, 6 × PCs.',
    theory: `
      <p><strong>Class A Private IP Range:</strong> <code>10.0.0.0 – 10.255.255.255</code> (<code>/8</code>, over 16.7 million addresses). Large companies commonly divide the <code>10.0.0.0/8</code> space into <code>/16</code> blocks per building or floor (<code>10.1.0.0/16</code> for Floor 1, <code>10.2.0.0/16</code> for Floor 2).</p>
    `,
    procedure: `
      <ol>
        <li><strong>Assemble Two-Floor LAN:</strong> Connect <code>Company-R1 (Gig0/0)</code> → <code>SW-Floor1</code> (F1-PC1..3) and <code>Gig0/1</code> → <code>SW-Floor2</code> (F2-PC1..3).</li>
        <li><strong>Configure Router Gateways:</strong> Assign <code>10.1.0.1/16</code> and <code>10.2.0.1/16</code> and enable both ports.</li>
        <li><strong>Configure 6 PCs &amp; Ping:</strong> Assign Class A static IPs on all 6 PCs and ping <code>10.2.0.10</code> from <code>F1-PC1</code>.</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 (Floor 1)', '10.1.0.1', '255.255.0.0', 'N/A'],
      ['R1', 'Gig0/1 (Floor 2)', '10.2.0.1', '255.255.0.0', 'N/A'],
      ['F1-PC1..3', 'Floor 1 LAN', '10.1.0.10–.12', '255.255.0.0', '10.1.0.1'],
      ['F2-PC1..3', 'Floor 2 LAN', '10.2.0.10–.12', '255.255.0.0', '10.2.0.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'Company-R1', x: 350, y: 50, ip: '10.1.0.1 / 10.2.0.1' },
        { id: 'S1', type: 'switch', label: 'SW-Floor1', x: 175, y: 135 },
        { id: 'S2', type: 'switch', label: 'SW-Floor2', x: 525, y: 135 },
        { id: 'PC0', type: 'pc', label: 'F1-PC1', x: 70, y: 225, ip: '10.1.0.10' },
        { id: 'PC1', type: 'pc', label: 'F1-PC2', x: 175, y: 225, ip: '10.1.0.11' },
        { id: 'PC2', type: 'pc', label: 'F1-PC3', x: 280, y: 225, ip: '10.1.0.12' },
        { id: 'PC3', type: 'pc', label: 'F2-PC1', x: 420, y: 225, ip: '10.2.0.10' },
        { id: 'PC4', type: 'pc', label: 'F2-PC2', x: 525, y: 225, ip: '10.2.0.11' },
        { id: 'PC5', type: 'pc', label: 'F2-PC3', x: 630, y: 225, ip: '10.2.0.12' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '10.1.0.0/16' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '10.2.0.0/16' },
        { id: 'L3', a: 'S1', b: 'PC0' }, { id: 'L4', a: 'S1', b: 'PC1' }, { id: 'L5', a: 'S1', b: 'PC2' },
        { id: 'L6', a: 'S2', b: 'PC3' }, { id: 'L7', a: 'S2', b: 'PC4' }, { id: 'L8', a: 'S2', b: 'PC5' },
      ],
    },
    iosConfig: `enable
configure terminal
interface GigabitEthernet0/0
 ip address 10.1.0.1 255.255.0.0
 no shutdown
interface GigabitEthernet0/1
 ip address 10.2.0.1 255.255.0.0
 no shutdown
end`,
    verificationOutput: `F1-PC1> ping 10.2.0.10
Reply from 10.2.0.10: bytes=32 time=2ms TTL=127`,
    outputImage: 'assets/outputs/p16.svg',
    conclusion:
      'Built a Two-Floor Company LAN using Class A private addressing across 6 PCs and verified connectivity.',
  },
  {
    id: 'p17',
    number: 17,
    category: 'Static Routing',
    shortTitle: '4 Routers Series Static',
    title: 'Practical 17: Connect Four Routers in Series and Configure Static Routing Tables for End-to-End Communication Between Two LANs',
    objectives: `
      <ol>
        <li>To connect four routers in series (<code>R1 — R2 — R3 — R4</code>) linking LAN 1 to LAN 2.</li>
        <li>To configure static routes on every router along the 4-router chain for forward and return traffic.</li>
        <li>To verify multi-hop end-to-end communication via Ping and Traceroute.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 4 × 2911 Routers (R1–R4 with HWIC-2T), 2 × Switches, 2 × PCs.',
    theory: `
      <p>With <strong>4 routers in series</strong>, packets traverse 3 WAN hops (<code>10.0.0.0/30</code>, <code>10.0.0.4/30</code>, <code>10.0.0.8/30</code>). Because static routing does not propagate routes dynamically, every router along the path must contain explicit <code>ip route</code> entries pointing to the next-hop IP for both remote LANs.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build 4-Router Chain:</strong> Connect <code>PC0—SW1—R1—R2—R3—R4—SW2—PC1</code> using Serial DCE links between routers.</li>
        <li><strong>Configure All Interfaces:</strong> Assign LAN and <code>/30</code> WAN IPs and set <code>clock rate 64000</code> on DCE sides.</li>
        <li><strong>Add Static Routes:</strong> Configure forward and reverse static routes on R1, R2, R3, and R4.</li>
        <li><strong>Verify:</strong> Run <code>ping 192.168.2.10</code> and <code>tracert 192.168.2.10</code> from PC0 to observe all 4 router hops.</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 | Ser0/0/0 (DCE)', '192.168.1.1 | 10.0.0.1', '255.255.255.0 / .252', 'N/A'],
      ['R2', 'Ser0/0/0 | Ser0/0/1 (DCE)', '10.0.0.2 | 10.0.0.5', '255.255.255.252', 'N/A'],
      ['R3', 'Ser0/0/0 | Ser0/0/1 (DCE)', '10.0.0.6 | 10.0.0.9', '255.255.255.252', 'N/A'],
      ['R4', 'Ser0/0/0 | Gig0/0', '10.0.0.10 | 192.168.2.1', '255.255.255.252 / .0', 'N/A'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'PC0', type: 'pc', label: 'PC0', x: 65, y: 195, ip: '192.168.1.10' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 130, y: 195 },
        { id: 'R1', type: 'router', label: 'R1', x: 130, y: 95, ip: '10.0.0.1' },
        { id: 'R2', type: 'router', label: 'R2', x: 275, y: 95, ip: '.2 / .5' },
        { id: 'R3', type: 'router', label: 'R3', x: 425, y: 95, ip: '.6 / .9' },
        { id: 'R4', type: 'router', label: 'R4', x: 570, y: 95, ip: '10.0.0.10' },
        { id: 'S2', type: 'switch', label: 'SW2', x: 570, y: 195 },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 635, y: 195, ip: '192.168.2.10' },
      ],
      links: [
        { id: 'L1', a: 'PC0', b: 'S1' },
        { id: 'L2', a: 'S1', b: 'R1', ifB: 'Gig0/0', subnet: '192.168.1.0/24' },
        { id: 'L3', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '10.0.0.0/30' },
        { id: 'L4', a: 'R2', b: 'R3', ifA: 'Ser0/0/1', ifB: 'Ser0/0/0', subnet: '10.0.0.4/30' },
        { id: 'L5', a: 'R3', b: 'R4', ifA: 'Ser0/0/1', ifB: 'Ser0/0/0', subnet: '10.0.0.8/30' },
        { id: 'L6', a: 'R4', b: 'S2', ifA: 'Gig0/0', subnet: '192.168.2.0/24' },
        { id: 'L7', a: 'S2', b: 'PC1' },
      ],
    },
    iosConfig: `! === Static Routes Across R1 - R2 - R3 - R4 ===
! On R1:
ip route 192.168.2.0 255.255.255.0 10.0.0.2
! On R2:
ip route 192.168.1.0 255.255.255.0 10.0.0.1
ip route 192.168.2.0 255.255.255.0 10.0.0.6
! On R3:
ip route 192.168.1.0 255.255.255.0 10.0.0.5
ip route 192.168.2.0 255.255.255.0 10.0.0.10
! On R4:
ip route 192.168.1.0 255.255.255.0 10.0.0.9`,
    verificationOutput: `PC0> ping 192.168.2.10
Reply from 192.168.2.10: bytes=32 time=9ms TTL=124  (4 router hops)`,
    outputImage: 'assets/outputs/p17.svg',
    conclusion:
      'Configured static routing tables across four routers in series and confirmed 4-hop end-to-end communication.',
  },
  {
    id: 'p18',
    number: 18,
    category: 'Dynamic Routing',
    shortTitle: '4 Routers RIPv2 vs OSPF',
    title: 'Practical 18: Configure RIPv2 and OSPF on Four Routers in Series and Compare Hop-Count and Cost Metrics and Convergence After a Link Failure',
    objectives: `
      <ol>
        <li>To configure RIPv2 on 4 routers in series and inspect hop-count metrics (3 hops to remote LAN).</li>
        <li>To configure OSPF on the same 4 routers and inspect cumulative cost metrics.</li>
        <li>To simulate a link failure in the middle of the series chain and compare RIPv2 (holddown/flush timers, slow convergence) vs OSPF (immediate SPF withdrawal).</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 4 × 2911 Routers (R1–R4), 2 × Switches, 2 × PCs.',
    theory: `
      <p>Across 4 routers in series, <strong>RIPv2</strong> uses hop count (<code>[120/3]</code>) and suffers slow convergence during link failures (waiting up to 180s invalid + 240s flush timers). <strong>OSPF</strong> sums link costs (<code>[110/193]</code> across three serial links + 1 GigE) and immediately triggers SPF recalculation when a neighbor interface goes down.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Configure RIPv2:</strong> Enable RIPv2 on R1–R4 and run <code>show ip route</code> on R1 to record metric <code>[120/3]</code>.</li>
        <li><strong>Test RIPv2 Failure:</strong> Shut down <code>R2 Ser0/0/1</code> and monitor <code>show ip route</code> on R1 to observe slow invalid/possibly-down countdown.</li>
        <li><strong>Switch to OSPF:</strong> Restore the link, run <code>no router rip</code>, enable <code>router ospf 1</code> across R1–R4, and record OSPF cost <code>[110/193]</code>.</li>
        <li><strong>Compare OSPF Failure:</strong> Shut down <code>R2 Ser0/0/1</code> again and observe instantaneous route withdrawal in R1's table.</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 | Ser0/0/0', '192.168.1.1 | 10.0.0.1', '255.255.255.0 / .252', 'N/A'],
      ['R2', 'Ser0/0/0 | Ser0/0/1', '10.0.0.2 | 10.0.0.5', '255.255.255.252', 'N/A'],
      ['R3', 'Ser0/0/0 | Ser0/0/1', '10.0.0.6 | 10.0.0.9', '255.255.255.252', 'N/A'],
      ['R4', 'Ser0/0/0 | Gig0/0', '10.0.0.10 | 192.168.2.1', '255.255.255.252 / .0', 'N/A'],
    ],
    topology: {
      protocolMode: 'ospf',
      allowProtocolSwitch: ['ripv2', 'ospf'],
      toggleableLinks: ['L4'],
      nodes: [
        { id: 'PC0', type: 'pc', label: 'PC0', x: 65, y: 195, ip: '192.168.1.10' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 130, y: 195 },
        { id: 'R1', type: 'router', label: 'R1', x: 130, y: 95, ip: '10.0.0.1' },
        { id: 'R2', type: 'router', label: 'R2', x: 275, y: 95, ip: '.2 / .5' },
        { id: 'R3', type: 'router', label: 'R3', x: 425, y: 95, ip: '.6 / .9' },
        { id: 'R4', type: 'router', label: 'R4', x: 570, y: 95, ip: '10.0.0.10' },
        { id: 'S2', type: 'switch', label: 'SW2', x: 570, y: 195 },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 635, y: 195, ip: '192.168.2.10' },
      ],
      links: [
        { id: 'L1', a: 'PC0', b: 'S1' },
        { id: 'L2', a: 'S1', b: 'R1', ifB: 'Gig0/0', subnet: '192.168.1.0/24', cost: 1 },
        { id: 'L3', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '10.0.0.0/30', cost: 64 },
        { id: 'L4', a: 'R2', b: 'R3', ifA: 'Ser0/0/1', ifB: 'Ser0/0/0', subnet: '10.0.0.4/30', cost: 64 },
        { id: 'L5', a: 'R3', b: 'R4', ifA: 'Ser0/0/1', ifB: 'Ser0/0/0', subnet: '10.0.0.8/30', cost: 64 },
        { id: 'L6', a: 'R4', b: 'S2', ifA: 'Gig0/0', subnet: '192.168.2.0/24', cost: 1 },
        { id: 'L7', a: 'S2', b: 'PC1' },
      ],
    },
    iosConfig: `! === RIPv2 (on R1..R4) ===
router rip
 version 2
 no auto-summary
 network 10.0.0.0
 network 192.168.1.0   ! (on R1; 192.168.2.0 on R4)

! === OSPF (after 'no router rip') ===
router ospf 1
 network 10.0.0.0 0.0.0.255 area 0
 network 192.168.1.0 0.0.0.255 area 0   ! (on R1; 192.168.2.0 on R4)`,
    verificationOutput: `RIPv2 Metric : R  192.168.2.0/24 [120/3] via 10.0.0.2
OSPF  Metric : O  192.168.2.0/24 [110/193] via 10.0.0.2
Link Failure : OSPF converges immediately on LSA update; RIPv2 waits up to 180s invalid/240s flush timers.`,
    outputImage: 'assets/outputs/p18.svg',
    conclusion:
      'Compared RIPv2 hop-count (3) vs OSPF cumulative bandwidth cost (193) across 4 routers in series and observed faster OSPF convergence after link failure.',
  },
  {
    id: 'p19',
    number: 19,
    category: 'Subnetting & VLSM',
    shortTitle: 'Subnet 192.168.5.0/24 (÷16)',
    title: 'Practical 19: Divide the Class C Network 192.168.5.0/24 into Sixteen Subnets and Implement Three of Them for Small Office Networks',
    objectives: `
      <ol>
        <li>To borrow 4 host bits from <code>192.168.5.0/24</code> to create <code>2⁴ = 16</code> subnets (<code>/28</code>, mask <code>255.255.255.240</code>).</li>
        <li>To calculate all 16 subnets of block size 16 (14 usable hosts per subnet).</li>
        <li>To implement the first three subnets (<code>.0/28</code>, <code>.16/28</code>, <code>.32/28</code>) for three small offices.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × Cisco 2911 Router, 3 × Switches, 3 × PCs.',
    theory: `
      <p>Borrowing <code>4</code> bits from a <code>/24</code> network yields <code>2⁴ = 16</code> subnets with prefix <code>/28</code> (<code>255.255.255.240</code>), block size <code>16</code>, and <code>14</code> usable host IPs per subnet—ideal for small branch/office LANs.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Compute 16 Subnets:</strong> Increment by 16 (<code>.0, .16, .32, .48, ..., .240</code>) with mask <code>255.255.255.240</code>.</li>
        <li><strong>Build Three-Office Topology:</strong> Connect <code>R1 (Gig0/0, Gig0/1, Gig0/2)</code> to Office 1, Office 2, and Office 3 switches/PCs.</li>
        <li><strong>Configure Interfaces &amp; Ping:</strong> Assign <code>.1</code>, <code>.17</code>, and <code>.33</code> on R1 and verify inter-office Ping from Office 1 to Office 3.</li>
      </ol>
    `,
    subnetSpec: { baseIp: '192.168.5.0', baseCidr: 24, numSubnets: 16, names: ['Office 1 (Used)', 'Office 2 (Used)', 'Office 3 (Used)'] },
    addressingTable: [
      ['R1', 'Gig0/0 (Office 1)', '192.168.5.1', '255.255.255.240', 'N/A'],
      ['R1', 'Gig0/1 (Office 2)', '192.168.5.17', '255.255.255.240', 'N/A'],
      ['R1', 'Gig0/2 (Office 3)', '192.168.5.33', '255.255.255.240', 'N/A'],
      ['Off1-PC', 'FastEth0', '192.168.5.5', '255.255.255.240', '192.168.5.1'],
      ['Off2-PC', 'FastEth0', '192.168.5.20', '255.255.255.240', '192.168.5.17'],
      ['Off3-PC', 'FastEth0', '192.168.5.36', '255.255.255.240', '192.168.5.33'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1', x: 350, y: 50, ip: '.1 / .17 / .33 (/28)' },
        { id: 'S1', type: 'switch', label: 'SW-Off1', x: 130, y: 140 },
        { id: 'S2', type: 'switch', label: 'SW-Off2', x: 350, y: 140 },
        { id: 'S3', type: 'switch', label: 'SW-Off3', x: 570, y: 140 },
        { id: 'PC0', type: 'pc', label: 'Off1-PC', x: 130, y: 225, ip: '192.168.5.5' },
        { id: 'PC1', type: 'pc', label: 'Off2-PC', x: 350, y: 225, ip: '192.168.5.20' },
        { id: 'PC2', type: 'pc', label: 'Off3-PC', x: 570, y: 225, ip: '192.168.5.36' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.5.0/28' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.5.16/28' },
        { id: 'L3', a: 'R1', b: 'S3', ifA: 'Gig0/2', subnet: '192.168.5.32/28' },
        { id: 'L4', a: 'S1', b: 'PC0' }, { id: 'L5', a: 'S2', b: 'PC1' }, { id: 'L6', a: 'S3', b: 'PC2' },
      ],
    },
    iosConfig: `enable
configure terminal
interface GigabitEthernet0/0
 ip address 192.168.5.1 255.255.255.240
 no shutdown
interface GigabitEthernet0/1
 ip address 192.168.5.17 255.255.255.240
 no shutdown
interface GigabitEthernet0/2
 ip address 192.168.5.33 255.255.255.240
 no shutdown
end`,
    verificationOutput: `Off1-PC> ping 192.168.5.36
Reply from 192.168.5.36: bytes=32 time=2ms TTL=127`,
    outputImage: 'assets/outputs/p19.svg',
    conclusion:
      'Divided 192.168.5.0/24 into 16 /28 subnets and implemented three small office networks with verified routing.',
  },
  {
    id: 'p20',
    number: 20,
    category: 'DHCP',
    shortTitle: 'Server DHCP Release & Renew',
    title: 'Practical 20: Configure a Packet Tracer Server as the DHCP Server for the 172.16.1.0/24 LAN and Demonstrate Address Release and Renewal on the Clients',
    objectives: `
      <ol>
        <li>To configure a dedicated Packet Tracer Server (<code>Services → DHCP</code>) for the <code>172.16.1.0/24</code> LAN.</li>
        <li>To verify dynamic Class B subnet lease allocation on client PCs.</li>
        <li>To demonstrate <code>ipconfig /release</code> (returning IP to <code>0.0.0.0</code>) and <code>ipconfig /renew</code> (re-acquiring a lease).</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × Server-PT (DHCP-Server), 1 × 2960 Switch, 3 × PCs.',
    theory: `
      <p>A dedicated <strong>Packet Tracer Server</strong> can act as a centralized DHCP server. Clients dynamically request IP configurations and can manually release their lease back to the server pool using <code>ipconfig /release</code> (sending a unicast <code>DHCPRELEASE</code>) and re-acquire an address via <code>ipconfig /renew</code>.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build LAN:</strong> Connect <code>DHCP-Server</code> and <code>PC0, PC1, PC2</code> to <code>SW1</code>.</li>
        <li><strong>Configure Server Static IP &amp; DHCP Service:</strong> Set static IP <code>172.16.1.2/24</code>, then under <strong>Services → DHCP</strong> turn service <strong>ON</strong>, set Start IP <code>172.16.1.10</code>, Mask <code>255.255.255.0</code>, GW <code>172.16.1.1</code>, and Save.</li>
        <li><strong>Obtain Leases:</strong> Enable DHCP on PC0–PC2 to receive <code>172.16.1.10–.12</code>.</li>
        <li><strong>Demonstrate Release &amp; Renew:</strong> Open <code>PC0 → Command Prompt</code>, run <code>ipconfig /release</code> (verify <code>0.0.0.0</code>), then run <code>ipconfig /renew</code> (verify new lease).</li>
      </ol>
    `,
    dhcpSpec: {
      pools: [{ name: 'SERVER_172_POOL', network: '172.16.1.0', mask: '255.255.255.0', gateway: '172.16.1.1', startIp: '172.16.1.10', endIp: '172.16.1.100' }],
      clients: [
        { id: 'PC0', poolName: 'SERVER_172_POOL' },
        { id: 'PC1', poolName: 'SERVER_172_POOL' },
        { id: 'PC2', poolName: 'SERVER_172_POOL' },
      ],
    },
    addressingTable: [
      ['DHCP-Server', 'FastEth0 (Static)', '172.16.1.2', '255.255.255.0', '172.16.1.1'],
      ['PC0–PC2', 'DHCP', '172.16.1.10–.12', '255.255.255.0', '172.16.1.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'SRV', type: 'server', label: 'DHCP-Server', x: 350, y: 55, ip: '172.16.1.2' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 350, y: 140 },
        { id: 'PC0', type: 'pc', label: 'PC0', x: 150, y: 225, ip: '172.16.1.10' },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 350, y: 225, ip: '172.16.1.11' },
        { id: 'PC2', type: 'pc', label: 'PC2', x: 550, y: 225, ip: '172.16.1.12' },
      ],
      links: [
        { id: 'L1', a: 'SRV', b: 'S1', subnet: '172.16.1.0/24' },
        { id: 'L2', a: 'S1', b: 'PC0' }, { id: 'L3', a: 'S1', b: 'PC1' }, { id: 'L4', a: 'S1', b: 'PC2' },
      ],
    },
    iosConfig: `! === On Packet Tracer Server (Desktop -> IP Configuration) ===
IP Address      : 172.16.1.2
Subnet Mask     : 255.255.255.0
Default Gateway : 172.16.1.1

! === Services -> DHCP -> ON ===
Pool Name       : serverPool
Default Gateway : 172.16.1.1
Start IP Address: 172.16.1.10
Subnet Mask     : 255.255.255.0
Max Users       : 90

! === On Client PC Command Prompt ===
ipconfig /release
ipconfig /renew`,
    verificationOutput: `PC0> ipconfig /release
IPv4 Address. . . : 0.0.0.0

PC0> ipconfig /renew
IPv4 Address. . . : 172.16.1.10
Subnet Mask . . . : 255.255.255.0
Default Gateway . : 172.16.1.1`,
    outputImage: 'assets/outputs/p20.svg',
    conclusion:
      'Configured a Packet Tracer Server as DHCP server for 172.16.1.0/24 and successfully demonstrated client address release and renewal.',
  },
  {
    id: 'p21',
    number: 21,
    category: 'LAN Design',
    shortTitle: 'Library & Admin LAN (5 PCs)',
    title: 'Practical 21: Implement a Library and Administration Block LAN Using One Router, Two Switches and Five PCs, Configure Router Interfaces, and Verify Connectivity Using Ping',
    objectives: `
      <ol>
        <li>To design a Library (3 PCs) and Administration Block (2 PCs) LAN connected via 1 Router and 2 Switches.</li>
        <li>To configure router interfaces as gateways for both blocks.</li>
        <li>To verify cross-block connectivity between Library and Admin PCs using Ping.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × 2911 Router (Campus-R1), 2 × Switches, 5 × PCs.',
    theory: `
      <p>Segmenting the <strong>Library</strong> (<code>192.168.10.0/24</code>) and <strong>Administration</strong> (<code>192.168.20.0/24</code>) blocks onto separate router interfaces isolates broadcast domains while allowing controlled Layer-3 routing between campus buildings.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Place &amp; Connect Devices:</strong> Connect <code>Campus-R1 (Gig0/0)</code> → <code>SW-Library</code> (3 PCs) and <code>Gig0/1</code> → <code>SW-Admin</code> (2 PCs).</li>
        <li><strong>Configure Gateways:</strong> Assign <code>192.168.10.1/24</code> and <code>192.168.20.1/24</code> on R1 and bring up both interfaces.</li>
        <li><strong>Assign PC IPs &amp; Test:</strong> Configure all 5 PCs and ping <code>192.168.20.10</code> from <code>Lib-PC1</code>.</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 (Library)', '192.168.10.1', '255.255.255.0', 'N/A'],
      ['R1', 'Gig0/1 (Admin)', '192.168.20.1', '255.255.255.0', 'N/A'],
      ['Lib-PC1..3', 'Library LAN', '192.168.10.10–.12', '255.255.255.0', '192.168.10.1'],
      ['Adm-PC1..2', 'Admin LAN', '192.168.20.10–.11', '255.255.255.0', '192.168.20.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'Campus-R1', x: 350, y: 50, ip: '10.1 / 20.1' },
        { id: 'S1', type: 'switch', label: 'SW-Library', x: 185, y: 135 },
        { id: 'S2', type: 'switch', label: 'SW-Admin', x: 515, y: 135 },
        { id: 'PC0', type: 'pc', label: 'Lib-PC1', x: 75, y: 225, ip: '192.168.10.10' },
        { id: 'PC1', type: 'pc', label: 'Lib-PC2', x: 185, y: 225, ip: '192.168.10.11' },
        { id: 'PC2', type: 'pc', label: 'Lib-PC3', x: 295, y: 225, ip: '192.168.10.12' },
        { id: 'PC3', type: 'pc', label: 'Adm-PC1', x: 455, y: 225, ip: '192.168.20.10' },
        { id: 'PC4', type: 'pc', label: 'Adm-PC2', x: 575, y: 225, ip: '192.168.20.11' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.10.0/24' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.20.0/24' },
        { id: 'L3', a: 'S1', b: 'PC0' }, { id: 'L4', a: 'S1', b: 'PC1' }, { id: 'L5', a: 'S1', b: 'PC2' },
        { id: 'L6', a: 'S2', b: 'PC3' }, { id: 'L7', a: 'S2', b: 'PC4' },
      ],
    },
    iosConfig: `enable
configure terminal
interface GigabitEthernet0/0
 description Library Block
 ip address 192.168.10.1 255.255.255.0
 no shutdown
interface GigabitEthernet0/1
 description Administration Block
 ip address 192.168.20.1 255.255.255.0
 no shutdown
end`,
    verificationOutput: `Lib-PC1> ping 192.168.20.10
Reply from 192.168.20.10: bytes=32 time=2ms TTL=127`,
    outputImage: 'assets/outputs/p21.svg',
    conclusion:
      'Implemented the Library and Administration Block LAN with 5 PCs and verified full inter-LAN connectivity.',
  },
  {
    id: 'p22',
    number: 22,
    category: 'Static Routing',
    shortTitle: 'Hub-and-Spoke Static',
    title: 'Practical 22: Connect Three Routers in a Hub-and-Spoke Topology and Configure Static Routes So That the Head Office and Two Branch LANs Can Communicate',
    objectives: `
      <ol>
        <li>To connect Head Office (Hub router) to Branch 1 and Branch 2 (Spoke routers) in a Hub-and-Spoke WAN.</li>
        <li>To configure static routes on Hub and both Spoke routers so all three LANs (including Branch-to-Branch via Hub) can communicate.</li>
        <li>To verify Head-to-Branch and Branch-to-Branch reachability via Ping.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 3 × 2911 Routers (Hub-HO, Spoke-BR1, Spoke-BR2), 3 × Switches, 3 × PCs.',
    theory: `
      <p>In a <strong>Hub-and-Spoke Topology</strong>, the central Hub router terminates separate WAN links from Branch 1 and Branch 2. Because there is no direct link between Spoke-BR1 and Spoke-BR2, Spoke-to-Spoke traffic routes through the Hub router.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build Hub-and-Spoke WAN:</strong> Connect <code>Hub-HO (Ser0/0/0)</code> → <code>Spoke-BR1 (Ser0/0/0)</code> and <code>Hub-HO (Ser0/0/1)</code> → <code>Spoke-BR2 (Ser0/0/0)</code>, plus LAN switches/PCs on each router.</li>
        <li><strong>Configure Interfaces &amp; Static Routes:</strong> Assign IPs and configure static routes on Hub-HO (to <code>192.168.2.0/24</code> and <code>192.168.3.0/24</code>) and on both Spokes (toward Hub-HO for all remote LANs).</li>
        <li><strong>Verify:</strong> Ping from <code>HO-PC</code> to <code>BR1-PC</code> and from <code>BR1-PC</code> to <code>BR2-PC</code> (confirming 3-router Hub transit).</li>
      </ol>
    `,
    addressingTable: [
      ['Hub-HO', 'Gig0/0 | Ser0/0/0 | Ser0/0/1', '192.168.1.1 | 10.0.0.1 | 10.0.0.5', '255.255.255.0 / .252', 'N/A'],
      ['Spoke-BR1', 'Ser0/0/0 | Gig0/0', '10.0.0.2 | 192.168.2.1', '255.255.255.252 / .0', 'N/A'],
      ['Spoke-BR2', 'Ser0/0/0 | Gig0/0', '10.0.0.6 | 192.168.3.1', '255.255.255.252 / .0', 'N/A'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'PC0', type: 'pc', label: 'HO-PC', x: 350, y: 35, ip: '192.168.1.10' },
        { id: 'R1', type: 'router', label: 'Hub-HO', x: 350, y: 115, ip: '192.168.1.1' },
        { id: 'R2', type: 'router', label: 'Spoke-BR1', x: 155, y: 185, ip: '192.168.2.1' },
        { id: 'R3', type: 'router', label: 'Spoke-BR2', x: 545, y: 185, ip: '192.168.3.1' },
        { id: 'PC1', type: 'pc', label: 'BR1-PC', x: 95, y: 240, ip: '192.168.2.10' },
        { id: 'PC2', type: 'pc', label: 'BR2-PC', x: 605, y: 240, ip: '192.168.3.10' },
      ],
      links: [
        { id: 'L1', a: 'PC0', b: 'R1', ifB: 'Gig0/0', subnet: '192.168.1.0/24' },
        { id: 'L2', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '10.0.0.0/30' },
        { id: 'L3', a: 'R1', b: 'R3', ifA: 'Ser0/0/1', ifB: 'Ser0/0/0', subnet: '10.0.0.4/30' },
        { id: 'L4', a: 'R2', b: 'PC1', ifA: 'Gig0/0', subnet: '192.168.2.0/24' },
        { id: 'L5', a: 'R3', b: 'PC2', ifA: 'Gig0/0', subnet: '192.168.3.0/24' },
      ],
    },
    iosConfig: `! === Hub-HO ===
ip route 192.168.2.0 255.255.255.0 10.0.0.2
ip route 192.168.3.0 255.255.255.0 10.0.0.6

! === Spoke-BR1 ===
ip route 192.168.1.0 255.255.255.0 10.0.0.1
ip route 192.168.3.0 255.255.255.0 10.0.0.1

! === Spoke-BR2 ===
ip route 192.168.1.0 255.255.255.0 10.0.0.5
ip route 192.168.2.0 255.255.255.0 10.0.0.5`,
    verificationOutput: `BR1-PC> ping 192.168.3.10
Reply from 192.168.3.10: bytes=32 time=6ms TTL=125  (BR1 -> Hub-HO -> BR2)`,
    outputImage: 'assets/outputs/p22.svg',
    conclusion:
      'Configured Hub-and-Spoke static routing so Head Office and both Branch LANs communicate seamlessly.',
  },
  {
    id: 'p23',
    number: 23,
    category: 'Dynamic Routing',
    shortTitle: 'RIPv2 + OSPF (AD Race)',
    title: 'Practical 23: Configure Both RIPv2 and OSPF on the Same Routers and Observe Which Protocol\'s Routes Are Installed in the Routing Table',
    objectives: `
      <ol>
        <li>To enable <strong>both</strong> RIPv2 and OSPF simultaneously on the same routers advertising identical networks.</li>
        <li>To inspect <code>show ip route</code> and observe that <strong>OSPF</strong> routes are installed instead of RIPv2.</li>
        <li>To understand <strong>Administrative Distance (AD)</strong>: OSPF (<code>AD = 110</code>) is preferred over RIPv2 (<code>AD = 120</code>).</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 2 × 2911 Routers (R1, R2), 2 × Switches, 2 × PCs.',
    theory: `
      <p>When a router learns an identical prefix from multiple routing protocols simultaneously, Cisco IOS selects the source with the lowest <strong>Administrative Distance (AD)</strong>: Connected (<code>0</code>) &lt; Static (<code>1</code>) &lt; <strong>OSPF (<code>110</code>)</strong> &lt; <strong>RIPv2 (<code>120</code>)</strong>. Therefore, OSPF routes (<code>O</code>) always win installation over RIPv2 routes (<code>R</code>).</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build Dual-Router Topology:</strong> Connect <code>PC0—SW1—R1(Ser0/0/0)—R2(Ser0/0/0)—SW2—PC1</code> and configure IPs.</li>
        <li><strong>Configure RIPv2 First:</strong> Enable RIPv2 on R1 and R2; verify <code>R 192.168.2.0/24 [120/1]</code> appears in <code>show ip route</code>.</li>
        <li><strong>Add OSPF Without Removing RIPv2:</strong> Configure <code>router ospf 1</code> on both routers for the exact same networks.</li>
        <li><strong>Observe AD Replacement:</strong> Run <code>show ip route</code> and <code>show ip protocols</code>; verify OSPF (<code>O [110/65]</code>) replaces RIPv2 (<code>120</code>) in the routing table.</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 | Ser0/0/0', '192.168.1.1 | 10.0.0.1', '255.255.255.0 / .252', 'N/A'],
      ['R2', 'Ser0/0/0 | Gig0/0', '10.0.0.2 | 192.168.2.1', '255.255.255.252 / .0', 'N/A'],
    ],
    topology: {
      protocolMode: 'rip+ospf',
      allowProtocolSwitch: ['rip+ospf', 'ripv2', 'ospf'],
      nodes: [
        { id: 'PC0', type: 'pc', label: 'PC0', x: 75, y: 180, ip: '192.168.1.10' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 165, y: 180 },
        { id: 'R1', type: 'router', label: 'R1 (RIP+OSPF)', x: 245, y: 80, ip: '10.0.0.1' },
        { id: 'R2', type: 'router', label: 'R2 (RIP+OSPF)', x: 455, y: 80, ip: '10.0.0.2' },
        { id: 'S2', type: 'switch', label: 'SW2', x: 535, y: 180 },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 625, y: 180, ip: '192.168.2.10' },
      ],
      links: [
        { id: 'L1', a: 'PC0', b: 'S1' },
        { id: 'L2', a: 'S1', b: 'R1', ifB: 'Gig0/0', subnet: '192.168.1.0/24', cost: 1 },
        { id: 'L3', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '10.0.0.0/30', cost: 64 },
        { id: 'L4', a: 'R2', b: 'S2', ifA: 'Gig0/0', subnet: '192.168.2.0/24', cost: 1 },
        { id: 'L5', a: 'S2', b: 'PC1' },
      ],
    },
    iosConfig: `! === Enable BOTH RIPv2 and OSPF on R1 ===
router rip
 version 2
 no auto-summary
 network 192.168.1.0
 network 10.0.0.0
exit
router ospf 1
 network 192.168.1.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0
end

! Same dual configuration on R2 for 192.168.2.0 & 10.0.0.0
show ip route
show ip protocols`,
    verificationOutput: `R1# show ip route
O    192.168.2.0/24 [110/65] via 10.0.0.2, Serial0/0/0
! Note: RIPv2 (AD 120) is running in background, but OSPF (AD 110) wins!`,
    outputImage: 'assets/outputs/p23.svg',
    conclusion:
      'Observed that when both RIPv2 and OSPF run simultaneously, OSPF routes are installed in the routing table because OSPF has a lower Administrative Distance (110 vs 120).',
  },
  {
    id: 'p24',
    number: 24,
    category: 'Subnetting & VLSM',
    shortTitle: 'VLSM (100, 50, 20 Hosts)',
    title: 'Practical 24: Divide the Class C Network 192.168.30.0/24 into Three Subnets of Different Sizes Using VLSM for Departments Needing 100, 50 and 20 Hosts',
    objectives: `
      <ol>
        <li>To apply <strong>Variable Length Subnet Masking (VLSM)</strong> on <code>192.168.30.0/24</code> sorted from largest host requirement to smallest.</li>
        <li>To allocate: Dept A (100 hosts → <code>/25</code>, 126 usable), Dept B (50 hosts → <code>/26</code>, 62 usable), Dept C (20 hosts → <code>/27</code>, 30 usable).</li>
        <li>To implement all three VLSM subnets on a router and verify zero-overlap inter-department communication.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × Cisco 2911 Router, 3 × Switches, 3 × PCs.',
    theory: `
      <p><strong>VLSM (Variable Length Subnet Masking)</strong> allocates custom-sized subnets rather than fixed equal blocks, always assigning the <strong>largest host requirement first</strong>:</p>
      <ul>
        <li><strong>Dept A (100 hosts):</strong> <code>2⁷ − 2 = 126 ≥ 100</code> → <code>192.168.30.0/25</code> (<code>255.255.255.128</code>).</li>
        <li><strong>Dept B (50 hosts):</strong> <code>2⁶ − 2 = 62 ≥ 50</code> → <code>192.168.30.128/26</code> (<code>255.255.255.192</code>).</li>
        <li><strong>Dept C (20 hosts):</strong> <code>2⁵ − 2 = 30 ≥ 20</code> → <code>192.168.30.192/27</code> (<code>255.255.255.224</code>).</li>
      </ul>
    `,
    procedure: `
      <ol>
        <li><strong>Perform VLSM Allocation (Largest → Smallest):</strong> Allocate <code>/25</code> (100 hosts), then <code>/26</code> (50 hosts), then <code>/27</code> (20 hosts).</li>
        <li><strong>Connect 3 Department LANs:</strong> Attach <code>R1 (Gig0/0, Gig0/1, Gig0/2)</code> to Dept A, B, and C switches/PCs.</li>
        <li><strong>Configure Variable Masks:</strong> Enter exact masks <code>.128</code>, <code>.192</code>, and <code>.224</code> on R1 and matching masks on each PC.</li>
        <li><strong>Verify:</strong> Confirm <code>show ip route</code> displays <code>/25</code>, <code>/26</code>, and <code>/27</code> and ping across departments.</li>
      </ol>
    `,
    subnetSpec: {
      baseIp: '192.168.30.0',
      baseCidr: 24,
      vlsm: [
        { name: 'Dept A (100 hosts)', hosts: 100 },
        { name: 'Dept B (50 hosts)', hosts: 50 },
        { name: 'Dept C (20 hosts)', hosts: 20 },
      ],
    },
    addressingTable: [
      ['R1', 'Gig0/0 (Dept A)', '192.168.30.1', '255.255.255.128', 'N/A'],
      ['R1', 'Gig0/1 (Dept B)', '192.168.30.129', '255.255.255.192', 'N/A'],
      ['R1', 'Gig0/2 (Dept C)', '192.168.30.193', '255.255.255.224', 'N/A'],
      ['DeptA-PC', 'FastEth0', '192.168.30.10', '255.255.255.128', '192.168.30.1'],
      ['DeptB-PC', 'FastEth0', '192.168.30.140', '255.255.255.192', '192.168.30.129'],
      ['DeptC-PC', 'FastEth0', '192.168.30.200', '255.255.255.224', '192.168.30.193'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1 (VLSM)', x: 350, y: 50, ip: '/25, /26, /27' },
        { id: 'S1', type: 'switch', label: 'SW-DeptA', x: 130, y: 140 },
        { id: 'S2', type: 'switch', label: 'SW-DeptB', x: 350, y: 140 },
        { id: 'S3', type: 'switch', label: 'SW-DeptC', x: 570, y: 140 },
        { id: 'PC0', type: 'pc', label: 'DeptA-PC', x: 130, y: 225, ip: '192.168.30.10' },
        { id: 'PC1', type: 'pc', label: 'DeptB-PC', x: 350, y: 225, ip: '192.168.30.140' },
        { id: 'PC2', type: 'pc', label: 'DeptC-PC', x: 570, y: 225, ip: '192.168.30.200' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.30.0/25' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.30.128/26' },
        { id: 'L3', a: 'R1', b: 'S3', ifA: 'Gig0/2', subnet: '192.168.30.192/27' },
        { id: 'L4', a: 'S1', b: 'PC0' }, { id: 'L5', a: 'S2', b: 'PC1' }, { id: 'L6', a: 'S3', b: 'PC2' },
      ],
    },
    iosConfig: `enable
configure terminal
interface GigabitEthernet0/0
 description Dept A - 100 Hosts (/25)
 ip address 192.168.30.1 255.255.255.128
 no shutdown
interface GigabitEthernet0/1
 description Dept B - 50 Hosts (/26)
 ip address 192.168.30.129 255.255.255.192
 no shutdown
interface GigabitEthernet0/2
 description Dept C - 20 Hosts (/27)
 ip address 192.168.30.193 255.255.255.224
 no shutdown
end`,
    verificationOutput: `R1# show ip route
C    192.168.30.0/25 is directly connected, GigabitEthernet0/0
C    192.168.30.128/26 is directly connected, GigabitEthernet0/1
C    192.168.30.192/27 is directly connected, GigabitEthernet0/2

DeptA-PC> ping 192.168.30.200
Reply from 192.168.30.200: bytes=32 time=2ms TTL=127`,
    outputImage: 'assets/outputs/p24.svg',
    conclusion:
      'Efficiently subnetted 192.168.30.0/24 using VLSM into /25, /26, and /27 subnets for 100, 50, and 20 hosts while leaving 192.168.30.224/27 free for future growth.',
  },
  {
    id: 'p25',
    number: 25,
    category: 'DHCP',
    shortTitle: 'DHCP Exhaustion & APIPA',
    title: 'Practical 25: Configure a Router DHCP Server with a Deliberately Small Pool, Connect More PCs Than Available Addresses, and Observe the APIPA Address on the PC That Cannot Obtain a Lease',
    objectives: `
      <ol>
        <li>To configure a deliberately small DHCP pool (<code>/29</code> with 6 host IPs and 3 excluded, leaving only <strong>3</strong> available leases).</li>
        <li>To connect 4 PCs (more clients than available addresses) and request DHCP leases.</li>
        <li>To observe the <strong>APIPA</strong> self-assigned address (<code>169.254.x.x / 255.255.0.0</code>) on the 4th PC when the DHCP pool is exhausted.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × 2911 Router (R1), 1 × 2960 Switch, 4 × PCs.',
    theory: `
      <p><strong>APIPA (Automatic Private IP Addressing)</strong> (<code>169.254.0.0/16</code>) is an OS/Packet Tracer fallback mechanism triggered when a DHCP client receives no offer (e.g., server down or pool exhausted). An APIPA host gets mask <code>255.255.0.0</code> and no default gateway.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build LAN:</strong> Connect <code>R1 (Gig0/0)</code> → <code>SW1</code> → <code>PC0, PC1, PC2, PC3</code>.</li>
        <li><strong>Constrain Pool Size:</strong> Assign <code>192.168.99.1 255.255.255.248</code> (<code>/29</code> = 6 hosts: <code>.1–.6</code>) and exclude <code>192.168.99.1–.3</code>, leaving only 3 free IPs (<code>.4, .5, .6</code>).</li>
        <li><strong>Request Leases Sequentially:</strong> Switch PC0, PC1, PC2 to DHCP first (receiving <code>.4, .5, .6</code>), then switch PC3 to DHCP.</li>
        <li><strong>Observe APIPA:</strong> Check PC3's IP configuration / <code>ipconfig</code> to see <code>DHCP failed. APIPA is being used.</code> and <code>169.254.x.x</code>.</li>
      </ol>
    `,
    dhcpSpec: {
      pools: [{ name: 'TINY_POOL', network: '192.168.99.0', mask: '255.255.255.248', gateway: '192.168.99.1', startIp: '192.168.99.1', endIp: '192.168.99.6', excluded: ['192.168.99.1','192.168.99.2','192.168.99.3'] }],
      clients: [
        { id: 'PC0', poolName: 'TINY_POOL' },
        { id: 'PC1', poolName: 'TINY_POOL' },
        { id: 'PC2', poolName: 'TINY_POOL' },
        { id: 'PC3 (Extra)', poolName: 'TINY_POOL' },
      ],
    },
    addressingTable: [
      ['R1', 'Gig0/0', '192.168.99.1', '255.255.255.248 (/29)', 'N/A'],
      ['Excluded', 'Reserved', '192.168.99.1 – .3', 'Leaves only .4, .5, .6 (3 IPs)', 'N/A'],
      ['PC0–PC2', 'DHCP Bound', '192.168.99.4 – .6', '255.255.255.248', '192.168.99.1'],
      ['PC3 (4th PC)', 'DHCP Failed -> APIPA', '169.254.x.x', '255.255.0.0', 'None (0.0.0.0)'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1 (Tiny Pool)', x: 350, y: 55, ip: '192.168.99.1/29' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 350, y: 140 },
        { id: 'PC0', type: 'pc', label: 'PC0', x: 110, y: 225, ip: '192.168.99.4' },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 270, y: 225, ip: '192.168.99.5' },
        { id: 'PC2', type: 'pc', label: 'PC2', x: 430, y: 225, ip: '192.168.99.6' },
        { id: 'PC3', type: 'pc', label: 'PC3 (APIPA)', x: 590, y: 225, ip: '169.254.1.13' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.99.0/29' },
        { id: 'L2', a: 'S1', b: 'PC0' }, { id: 'L3', a: 'S1', b: 'PC1' },
        { id: 'L4', a: 'S1', b: 'PC2' }, { id: 'L5', a: 'S1', b: 'PC3' },
      ],
    },
    iosConfig: `enable
configure terminal
interface GigabitEthernet0/0
 ip address 192.168.99.1 255.255.255.248
 no shutdown
exit
! /29 has only 6 usable IPs (.1 to .6). Excluding .1-.3 leaves 3 IPs (.4, .5, .6):
ip dhcp excluded-address 192.168.99.1 192.168.99.3
ip dhcp pool SMALL_POOL
 network 192.168.99.0 255.255.255.248
 default-router 192.168.99.1
end
show ip dhcp binding
show ip dhcp pool`,
    verificationOutput: `R1# show ip dhcp binding
192.168.99.4   Automatic (PC0)
192.168.99.5   Automatic (PC1)
192.168.99.6   Automatic (PC2)

PC3> ipconfig
DHCP failed. APIPA is being used.
IPv4 Address. . . . . . . . . . . : 169.254.1.13
Subnet Mask . . . . . . . . . . . : 255.255.0.0
Default Gateway . . . . . . . . . : (blank)`,
    outputImage: 'assets/outputs/p25.svg',
    conclusion:
      'Demonstrated DHCP pool exhaustion on a constrained /29 pool and verified that the excess 4th PC automatically falls back to an APIPA address (169.254.x.x/16).',
  },
];

root.NetLab = Object.assign(root.NetLab || {}, {
  PRACTICALS: [...(root.NetLab?.PRACTICALS || []), ...PRACTICALS_2],
});
})(globalThis);
