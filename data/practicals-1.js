// Computer Networks & Cisco Packet Tracer Lab Practicals 1 - 13 (Detailed Edition)
(function (root) {
const PRACTICALS_1 = [
  {
    id: 'p1',
    number: 1,
    category: 'LAN Design',
    shortTitle: 'Two-Lab Class C LAN',
    title: 'Practical 1: Design a Two-Lab LAN Using One Router, Two Switches and Four PCs, Assign Class C Private IP Addresses, and Verify Connectivity Using Ping',
    objectives: `
      <ol>
        <li>To design a two-LAN network topology using 1 Router (2911), 2 Switches (2960), and 4 PCs in Cisco Packet Tracer.</li>
        <li>To assign Class C private IPv4 addresses (<code>192.168.1.0/24</code> and <code>192.168.2.0/24</code>) to router interfaces and host PCs.</li>
        <li>To configure default gateways on end devices and bring up router Ethernet interfaces.</li>
        <li>To verify intra-LAN and inter-LAN end-to-end connectivity using <code>ping</code>.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × Cisco 2911 Router (R1), 2 × Cisco 2960-24TT Switches (SW-Lab1, SW-Lab2), 4 × PC-PT (PC0–PC3), 6 × Copper Straight-Through Cables.',
    theory: `
      <p>A <strong>Local Area Network (LAN)</strong> interconnects end systems within a single Layer-2 broadcast domain using an Ethernet switch. Because a Layer-2 switch forwards frames strictly by MAC address within the same IP network, communication between two different networks (Lab 1 and Lab 2) requires a <strong>Layer-3 Router</strong> acting as the <strong>Default Gateway</strong>.</p>
      <ul>
        <li><strong>Class C Private IPv4 Block:</strong> <code>192.168.0.0 – 192.168.255.255</code> with default subnet mask <code>255.255.255.0</code> (<code>/24</code>), providing <code>2⁸ − 2 = 254</code> usable host addresses per subnet.</li>
        <li><strong>Inter-LAN Packet Flow:</strong> When PC0 (<code>192.168.1.10</code>) pings PC2 (<code>192.168.2.10</code>), PC0 ANDs the destination IP with its mask, detects it is remote, ARPs for its gateway <code>192.168.1.1</code>, and sends the frame to R1. R1 strips the L2 header, looks up <code>192.168.2.0/24</code> in its routing table, and forwards the packet out <code>Gig0/1</code> to PC2.</li>
        <li><strong>Directly Connected Routes:</strong> Router interfaces default to <em>administratively down</em>; issuing <code>no shutdown</code> brings them up and installs Connected (<code>C</code>) and Local (<code>L</code>) routes.</li>
      </ul>
    `,
    procedure: `
      <ol>
        <li><strong>Place Devices:</strong> Open Cisco Packet Tracer and drag 1 × <code>2911</code> Router (R1), 2 × <code>2960-24TT</code> Switches (SW-Lab1, SW-Lab2), and 4 × <code>PC-PT</code> (PC0, PC1, PC2, PC3) onto the Logical Workspace.</li>
        <li><strong>Cable Connections (Copper Straight-Through):</strong>
          <ul>
            <li>Connect <code>R1 (Gig0/0)</code> → <code>SW-Lab1 (Gig0/1)</code> and <code>R1 (Gig0/1)</code> → <code>SW-Lab2 (Gig0/1)</code>.</li>
            <li>Connect <code>PC0, PC1 (FastEth0)</code> → <code>SW-Lab1 (Fa0/1, Fa0/2)</code>.</li>
            <li>Connect <code>PC2, PC3 (FastEth0)</code> → <code>SW-Lab2 (Fa0/1, Fa0/2)</code>.</li>
          </ul>
        </li>
        <li><strong>Configure Router R1:</strong> Open R1 → <strong>CLI</strong> tab, enter privileged/global config mode, assign <code>192.168.1.1/24</code> to <code>Gig0/0</code> and <code>192.168.2.1/24</code> to <code>Gig0/1</code>, and issue <code>no shutdown</code> on both ports.</li>
        <li><strong>Configure PCs:</strong> On each PC → <strong>Desktop → IP Configuration</strong>, select <strong>Static</strong> and enter the IP, Subnet Mask (<code>255.255.255.0</code>), and Default Gateway per the Addressing Table.</li>
        <li><strong>Verify Connectivity:</strong> Wait for switch ports to turn green (or click <em>Fast Forward Time</em>), open <code>PC0 → Command Prompt</code>, and run <code>ping 192.168.1.11</code> (intra-LAN) and <code>ping 192.168.2.10</code> (inter-LAN).</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0', '192.168.1.1', '255.255.255.0', 'N/A'],
      ['R1', 'Gig0/1', '192.168.2.1', '255.255.255.0', 'N/A'],
      ['PC0 (Lab 1)', 'FastEth0', '192.168.1.10', '255.255.255.0', '192.168.1.1'],
      ['PC1 (Lab 1)', 'FastEth0', '192.168.1.11', '255.255.255.0', '192.168.1.1'],
      ['PC2 (Lab 2)', 'FastEth0', '192.168.2.10', '255.255.255.0', '192.168.2.1'],
      ['PC3 (Lab 2)', 'FastEth0', '192.168.2.11', '255.255.255.0', '192.168.2.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1', x: 350, y: 55, ip: '192.168.1.1 / 2.1' },
        { id: 'S1', type: 'switch', label: 'SW-Lab1', x: 175, y: 140 },
        { id: 'S2', type: 'switch', label: 'SW-Lab2', x: 525, y: 140 },
        { id: 'PC0', type: 'pc', label: 'PC0', x: 95, y: 225, ip: '192.168.1.10' },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 255, y: 225, ip: '192.168.1.11' },
        { id: 'PC2', type: 'pc', label: 'PC2', x: 445, y: 225, ip: '192.168.2.10' },
        { id: 'PC3', type: 'pc', label: 'PC3', x: 605, y: 225, ip: '192.168.2.11' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.1.0/24' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.2.0/24' },
        { id: 'L3', a: 'S1', b: 'PC0' },
        { id: 'L4', a: 'S1', b: 'PC1' },
        { id: 'L5', a: 'S2', b: 'PC2' },
        { id: 'L6', a: 'S2', b: 'PC3' },
      ],
    },
    iosConfig: `! === R1 Configuration ===
enable
configure terminal
hostname R1
interface GigabitEthernet0/0
 description Lab 1 Gateway
 ip address 192.168.1.1 255.255.255.0
 no shutdown
exit
interface GigabitEthernet0/1
 description Lab 2 Gateway
 ip address 192.168.2.1 255.255.255.0
 no shutdown
end
write memory

! === Verification Commands ===
show ip interface brief
show ip route`,
    verificationOutput: `R1# show ip route
C    192.168.1.0/24 is directly connected, GigabitEthernet0/0
C    192.168.2.0/24 is directly connected, GigabitEthernet0/1

PC0> ping 192.168.2.10
Pinging 192.168.2.10 with 32 bytes of data:
Reply from 192.168.2.10: bytes=32 time=2ms TTL=127
Reply from 192.168.2.10: bytes=32 time=1ms TTL=127
Ping statistics: Sent = 4, Received = 4, Lost = 0 (0% loss)`,
    outputImage: 'assets/outputs/p1.svg',
    conclusion:
      'Successfully designed a Two-Lab LAN with Class C private addressing and verified inter-LAN communication through R1 using Ping.',
  },
  {
    id: 'p2',
    number: 2,
    category: 'Static Routing',
    shortTitle: '3 Routers Line Static',
    title: 'Practical 2: Connect Three Routers in a Line and Configure Static Routes to Enable Communication Between Two Remote LANs',
    objectives: `
      <ol>
        <li>To build a linear three-router topology (<code>R1 — R2 — R3</code>) connecting two remote LANs.</li>
        <li>To assign IP addresses to Gigabit LAN links and Serial WAN links (including DCE <code>clock rate</code>).</li>
        <li>To configure static routes (<code>ip route</code>) on R1, R2, and R3 for bidirectional reachability.</li>
        <li>To verify end-to-end communication between LAN 1 and LAN 2 using <code>ping</code> and <code>show ip route</code>.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 3 × 2911 Routers (each with HWIC-2T Serial module), 2 × 2960 Switches, 2 × PCs, 2 × Serial DCE Cables, 4 × Straight-Through Cables.',
    theory: `
      <p><strong>Static Routing</strong> explicitly instructs a router where to forward packets destined for remote (non-directly-connected) networks using <code>ip route &lt;dest-network&gt; &lt;mask&gt; &lt;next-hop-ip&gt;</code>. Static routes carry an Administrative Distance (AD) of <code>1</code>.</p>
      <ul>
        <li><strong>Bidirectional Reachability:</strong> Communication requires both a forward path (LAN 1 → LAN 2) and a return path (LAN 2 → LAN 1). Therefore, R1 needs a route to <code>192.168.2.0/24</code> via <code>10.0.0.2</code>, R3 needs a route to <code>192.168.1.0/24</code> via <code>10.0.0.5</code>, and middle router R2 needs static routes to <em>both</em> LANs.</li>
        <li><strong>Serial DCE Clock Rate:</strong> In Packet Tracer, the router side with the clock icon on a Serial link must execute <code>clock rate 64000</code> to synchronize Layer-1 bit timing.</li>
      </ul>
    `,
    procedure: `
      <ol>
        <li><strong>Install HWIC-2T Modules:</strong> Power off each <code>2911</code> router under the <strong>Physical</strong> tab, insert an <code>HWIC-2T</code> card into slot 0, and power the router back on.</li>
        <li><strong>Cable Topology:</strong> Connect <code>PC0—SW1—R1(Gig0/0)</code>, Serial DCE <code>R1(Ser0/0/0)—R2(Ser0/0/0)</code>, Serial DCE <code>R2(Ser0/0/1)—R3(Ser0/0/1)</code>, and <code>R3(Gig0/0)—SW2—PC1</code>.</li>
        <li><strong>Configure Interfaces:</strong> Assign LAN and <code>/30</code> WAN IPs on R1, R2, and R3, setting <code>clock rate 64000</code> on DCE ports and enabling every interface with <code>no shutdown</code>.</li>
        <li><strong>Configure Static Routes:</strong> Enter <code>ip route</code> commands on R1, R2, and R3 as listed in the CLI section.</li>
        <li><strong>Test &amp; Verify:</strong> Run <code>show ip route</code> on R1 to confirm <code>S</code> entries and run <code>ping 192.168.2.10</code> from PC0 (first ARP packet may time out; subsequent 3–4 replies succeed).</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0', '192.168.1.1', '255.255.255.0', 'N/A'],
      ['R1', 'Ser0/0/0 (DCE)', '10.0.0.1', '255.255.255.252', 'N/A'],
      ['R2', 'Ser0/0/0', '10.0.0.2', '255.255.255.252', 'N/A'],
      ['R2', 'Ser0/0/1 (DCE)', '10.0.0.5', '255.255.255.252', 'N/A'],
      ['R3', 'Ser0/0/1', '10.0.0.6', '255.255.255.252', 'N/A'],
      ['R3', 'Gig0/0', '192.168.2.1', '255.255.255.0', 'N/A'],
      ['PC0', 'FastEth0', '192.168.1.10', '255.255.255.0', '192.168.1.1'],
      ['PC1', 'FastEth0', '192.168.2.10', '255.255.255.0', '192.168.2.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'PC0', type: 'pc', label: 'PC0', x: 70, y: 195, ip: '192.168.1.10' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 155, y: 195 },
        { id: 'R1', type: 'router', label: 'R1', x: 155, y: 95, ip: '10.0.0.1' },
        { id: 'R2', type: 'router', label: 'R2', x: 350, y: 95, ip: '10.0.0.2 / .5' },
        { id: 'R3', type: 'router', label: 'R3', x: 545, y: 95, ip: '10.0.0.6' },
        { id: 'S2', type: 'switch', label: 'SW2', x: 545, y: 195 },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 630, y: 195, ip: '192.168.2.10' },
      ],
      links: [
        { id: 'L1', a: 'PC0', b: 'S1' },
        { id: 'L2', a: 'S1', b: 'R1', ifB: 'Gig0/0', subnet: '192.168.1.0/24' },
        { id: 'L3', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '10.0.0.0/30' },
        { id: 'L4', a: 'R2', b: 'R3', ifA: 'Ser0/0/1', ifB: 'Ser0/0/1', subnet: '10.0.0.4/30' },
        { id: 'L5', a: 'R3', b: 'S2', ifA: 'Gig0/0', subnet: '192.168.2.0/24' },
        { id: 'L6', a: 'S2', b: 'PC1' },
      ],
    },
    iosConfig: `! === R1 Configuration ===
enable
configure terminal
hostname R1
interface GigabitEthernet0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
interface Serial0/0/0
 ip address 10.0.0.1 255.255.255.252
 clock rate 64000
 no shutdown
exit
ip route 192.168.2.0 255.255.255.0 10.0.0.2
ip route 10.0.0.4 255.255.255.252 10.0.0.2
end

! === R2 Configuration ===
enable
configure terminal
hostname R2
interface Serial0/0/0
 ip address 10.0.0.2 255.255.255.252
 no shutdown
interface Serial0/0/1
 ip address 10.0.0.5 255.255.255.252
 clock rate 64000
 no shutdown
exit
ip route 192.168.1.0 255.255.255.0 10.0.0.1
ip route 192.168.2.0 255.255.255.0 10.0.0.6
end

! === R3 Configuration ===
enable
configure terminal
hostname R3
interface Serial0/0/1
 ip address 10.0.0.6 255.255.255.252
 no shutdown
interface GigabitEthernet0/0
 ip address 192.168.2.1 255.255.255.0
 no shutdown
exit
ip route 192.168.1.0 255.255.255.0 10.0.0.5
ip route 10.0.0.0 255.255.255.252 10.0.0.5
end`,
    verificationOutput: `R1# show ip route
C    192.168.1.0/24 is directly connected, GigabitEthernet0/0
C    10.0.0.0/30 is directly connected, Serial0/0/0
S    10.0.0.4/30 [1/0] via 10.0.0.2
S    192.168.2.0/24 [1/0] via 10.0.0.2

PC0> ping 192.168.2.10
Reply from 192.168.2.10: bytes=32 time=7ms TTL=125
Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)`,
    outputImage: 'assets/outputs/p2.svg',
    conclusion:
      'Connected three routers in series and configured static routes on R1, R2, and R3, achieving full bidirectional communication between PC0 and PC1.',
  },
  {
    id: 'p3',
    number: 3,
    category: 'Dynamic Routing',
    shortTitle: 'RIPv2 vs OSPF (3 Routers)',
    title: 'Practical 3: Configure RIPv2 on Three Routers, Observe the Routing Table, Then Replace It with OSPF and Compare the Routing Table Changes',
    objectives: `
      <ol>
        <li>To configure dynamic routing using <strong>RIPv2</strong> across three interconnected routers.</li>
        <li>To inspect RIPv2 routing table entries (code <code>R</code>, AD <code>120</code>, hop-count metric).</li>
        <li>To remove RIPv2 (<code>no router rip</code>) and configure Single-Area <strong>OSPF</strong> (<code>router ospf 1</code>).</li>
        <li>To compare RIPv2 and OSPF routing tables (code <code>O</code>, AD <code>110</code>, bandwidth cost metric).</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 3 × 2911 Routers (with HWIC-2T), 2 × 2960 Switches, 2 × PCs, Serial DCE & Straight-Through cables.',
    theory: `
      <p>Dynamic routing protocols automate route discovery and topology adaptation. <strong>RIPv2</strong> is a classless Distance-Vector protocol (<code>224.0.0.9</code>), whereas <strong>OSPF</strong> is a Link-State protocol (<code>224.0.0.5</code>) using Dijkstra's SPF algorithm.</p>
      <table class="tt-table"><thead><tr><th>Feature</th><th>RIPv2</th><th>OSPF (Single Area)</th></tr></thead><tbody>
      <tr><td>Algorithm</td><td>Distance Vector (Bellman-Ford)</td><td>Link-State (Dijkstra SPF)</td></tr>
      <tr><td>Admin Distance</td><td>120</td><td>110</td></tr>
      <tr><td>Metric</td><td>Hop Count (Max 15)</td><td>Cost = 10⁸ / Bandwidth (bps)</td></tr>
      <tr><td>Route Code</td><td><code>R</code></td><td><code>O</code></td></tr>
      </tbody></table>
    `,
    procedure: `
      <ol>
        <li><strong>Build &amp; Address Topology:</strong> Connect <code>PC0—SW1—R1—R2—R3—SW2—PC1</code> and configure all LAN/Serial interfaces and PC IPs.</li>
        <li><strong>Phase 1 — Configure RIPv2:</strong> On R1, R2, and R3 run <code>router rip</code>, <code>version 2</code>, <code>no auto-summary</code>, and advertise directly connected networks.</li>
        <li><strong>Observe RIPv2 Table:</strong> Run <code>show ip route</code> on R1 and record routes marked <code>R</code> with metric <code>[120/1]</code> and <code>[120/2]</code>.</li>
        <li><strong>Phase 2 — Replace with OSPF:</strong> Remove RIP using <code>no router rip</code> on all three routers, then configure <code>router ospf 1</code> with wildcard masks in <code>area 0</code>.</li>
        <li><strong>Compare Tables:</strong> Run <code>show ip route</code> and <code>show ip ospf neighbor</code> to verify route code changes from <code>R</code> to <code>O</code> and metric changes from hop count to cumulative cost (<code>128</code> / <code>129</code>).</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 | Ser0/0/0 (DCE)', '192.168.10.1 | 10.1.1.1', '255.255.255.0 / .252', 'N/A'],
      ['R2', 'Ser0/0/0 | Ser0/0/1 (DCE)', '10.1.1.2 | 10.2.2.1', '255.255.255.252', 'N/A'],
      ['R3', 'Ser0/0/1 | Gig0/0', '10.2.2.2 | 192.168.20.1', '255.255.255.252 / .0', 'N/A'],
      ['PC0', 'FastEth0', '192.168.10.10', '255.255.255.0', '192.168.10.1'],
      ['PC1', 'FastEth0', '192.168.20.10', '255.255.255.0', '192.168.20.1'],
    ],
    topology: {
      protocolMode: 'ripv2',
      allowProtocolSwitch: ['ripv2', 'ospf'],
      nodes: [
        { id: 'PC0', type: 'pc', label: 'PC0', x: 70, y: 195, ip: '192.168.10.10' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 155, y: 195 },
        { id: 'R1', type: 'router', label: 'R1', x: 155, y: 95, ip: '10.1.1.1' },
        { id: 'R2', type: 'router', label: 'R2', x: 350, y: 95, ip: '10.1.1.2 / 2.1' },
        { id: 'R3', type: 'router', label: 'R3', x: 545, y: 95, ip: '10.2.2.2' },
        { id: 'S2', type: 'switch', label: 'SW2', x: 545, y: 195 },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 630, y: 195, ip: '192.168.20.10' },
      ],
      links: [
        { id: 'L1', a: 'PC0', b: 'S1' },
        { id: 'L2', a: 'S1', b: 'R1', ifB: 'Gig0/0', subnet: '192.168.10.0/24', cost: 1 },
        { id: 'L3', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '10.1.1.0/30', cost: 64 },
        { id: 'L4', a: 'R2', b: 'R3', ifA: 'Ser0/0/1', ifB: 'Ser0/0/1', subnet: '10.2.2.0/30', cost: 64 },
        { id: 'L5', a: 'R3', b: 'S2', ifA: 'Gig0/0', subnet: '192.168.20.0/24', cost: 1 },
        { id: 'L6', a: 'S2', b: 'PC1' },
      ],
    },
    iosConfig: `! === Phase 1: Interfaces + RIPv2 ===
! On R1:
interface GigabitEthernet0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
interface Serial0/0/0
 ip address 10.1.1.1 255.255.255.252
 clock rate 64000
 no shutdown
router rip
 version 2
 no auto-summary
 network 192.168.10.0
 network 10.0.0.0
exit

! On R2:
interface Serial0/0/0
 ip address 10.1.1.2 255.255.255.252
 no shutdown
interface Serial0/0/1
 ip address 10.2.2.1 255.255.255.252
 clock rate 64000
 no shutdown
router rip
 version 2
 no auto-summary
 network 10.0.0.0
exit

! On R3:
interface Serial0/0/1
 ip address 10.2.2.2 255.255.255.252
 no shutdown
interface GigabitEthernet0/0
 ip address 192.168.20.1 255.255.255.0
 no shutdown
router rip
 version 2
 no auto-summary
 network 192.168.20.0
 network 10.0.0.0
exit

! === Phase 2: Replace RIPv2 with OSPF ===
! R1:
no router rip
router ospf 1
 network 192.168.10.0 0.0.0.255 area 0
 network 10.1.1.0 0.0.0.3 area 0
! R2:
no router rip
router ospf 1
 network 10.1.1.0 0.0.0.3 area 0
 network 10.2.2.0 0.0.0.3 area 0
! R3:
no router rip
router ospf 1
 network 10.2.2.0 0.0.0.3 area 0
 network 192.168.20.0 0.0.0.255 area 0`,
    verificationOutput: `--- Phase 1 (RIPv2) ---
R1# show ip route
R    10.2.2.0/30 [120/1] via 10.1.1.2, Serial0/0/0
R    192.168.20.0/24 [120/2] via 10.1.1.2, Serial0/0/0

--- Phase 2 (OSPF) ---
R1# show ip route
O    10.2.2.0/30 [110/128] via 10.1.1.2, Serial0/0/0
O    192.168.20.0/24 [110/129] via 10.1.1.2, Serial0/0/0`,
    outputImage: 'assets/outputs/p3.svg',
    conclusion:
      'Observed RIPv2 routes marked R with AD 120 and hop count [120/2], then replaced RIPv2 with OSPF and observed route code O with AD 110 and cumulative interface cost [110/129].',
  },
  {
    id: 'p4',
    number: 4,
    category: 'Subnetting & VLSM',
    shortTitle: 'Subnet 192.168.20.0/24 (÷4)',
    title: 'Practical 4: Divide the Class C Network 192.168.20.0/24 into Four Subnets and Implement the First Two Subnets for the Faculty and Student Labs',
    objectives: `
      <ol>
        <li>To borrow 2 host bits from <code>192.168.20.0/24</code> to create <code>2² = 4</code> equal subnets (<code>/26</code>, mask <code>255.255.255.192</code>).</li>
        <li>To calculate Network ID, Usable Range, and Broadcast Address for all four subnets (62 usable hosts each).</li>
        <li>To implement Subnet 1 (Faculty Lab) and Subnet 2 (Student Lab) across one router and two switches.</li>
        <li>To verify inter-subnet connectivity between Faculty and Student PCs using Ping.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × 2911 Router (R1), 2 × 2960 Switches, 4 × PCs, Straight-Through cables.',
    theory: `
      <p>To divide <code>192.168.20.0/24</code> into <strong>4 equal subnets</strong>, borrow <code>n = 2</code> host bits (<code>2² = 4</code>):</p>
      <ul>
        <li><strong>New Prefix:</strong> <code>/24 + 2 = /26</code> (Subnet Mask: <code>255.255.255.192</code>).</li>
        <li><strong>Block Size:</strong> <code>256 − 192 = 64</code> total addresses per subnet, giving <code>64 − 2 = 62</code> usable host IPs each.</li>
        <li><strong>Subnet Boundaries:</strong> Subnet 1 = <code>.0/26</code> (Faculty), Subnet 2 = <code>.64/26</code> (Student), Subnet 3 = <code>.128/26</code>, Subnet 4 = <code>.192/26</code>.</li>
      </ul>
    `,
    procedure: `
      <ol>
        <li><strong>Subnet Calculation:</strong> Divide <code>192.168.20.0/24</code> by borrowing 2 bits → <code>/26</code> (<code>255.255.255.192</code>) with increments of 64.</li>
        <li><strong>Build Topology:</strong> Connect <code>R1 (Gig0/0)</code> → <code>SW-Faculty</code> (Fac-PC1, Fac-PC2) and <code>R1 (Gig0/1)</code> → <code>SW-Student</code> (Stu-PC1, Stu-PC2).</li>
        <li><strong>Configure Router R1:</strong> Assign <code>192.168.20.1 255.255.255.192</code> to <code>Gig0/0</code> and <code>192.168.20.65 255.255.255.192</code> to <code>Gig0/1</code>.</li>
        <li><strong>Configure Hosts:</strong> Assign Faculty PCs from <code>.10–.11</code> (GW <code>.1</code>) and Student PCs from <code>.70–.71</code> (GW <code>.65</code>) with mask <code>255.255.255.192</code>.</li>
        <li><strong>Verify:</strong> Check <code>show ip route</code> shows two <code>/26</code> subnets and ping <code>192.168.20.70</code> from <code>Fac-PC1</code>.</li>
      </ol>
    `,
    subnetSpec: { baseIp: '192.168.20.0', baseCidr: 24, numSubnets: 4, names: ['Faculty Lab (Used)', 'Student Lab (Used)', 'Reserved Subnet 3', 'Reserved Subnet 4'] },
    addressingTable: [
      ['R1', 'Gig0/0 (Faculty GW)', '192.168.20.1', '255.255.255.192', 'N/A'],
      ['R1', 'Gig0/1 (Student GW)', '192.168.20.65', '255.255.255.192', 'N/A'],
      ['Faculty-PC1', 'FastEth0', '192.168.20.10', '255.255.255.192', '192.168.20.1'],
      ['Faculty-PC2', 'FastEth0', '192.168.20.11', '255.255.255.192', '192.168.20.1'],
      ['Student-PC1', 'FastEth0', '192.168.20.70', '255.255.255.192', '192.168.20.65'],
      ['Student-PC2', 'FastEth0', '192.168.20.71', '255.255.255.192', '192.168.20.65'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1', x: 350, y: 55, ip: '.1 / .65 (/26)' },
        { id: 'S1', type: 'switch', label: 'SW-Faculty', x: 175, y: 140 },
        { id: 'S2', type: 'switch', label: 'SW-Student', x: 525, y: 140 },
        { id: 'PC0', type: 'pc', label: 'Fac-PC1', x: 95, y: 225, ip: '192.168.20.10' },
        { id: 'PC1', type: 'pc', label: 'Fac-PC2', x: 255, y: 225, ip: '192.168.20.11' },
        { id: 'PC2', type: 'pc', label: 'Stu-PC1', x: 445, y: 225, ip: '192.168.20.70' },
        { id: 'PC3', type: 'pc', label: 'Stu-PC2', x: 605, y: 225, ip: '192.168.20.71' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.20.0/26' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.20.64/26' },
        { id: 'L3', a: 'S1', b: 'PC0' },
        { id: 'L4', a: 'S1', b: 'PC1' },
        { id: 'L5', a: 'S2', b: 'PC2' },
        { id: 'L6', a: 'S2', b: 'PC3' },
      ],
    },
    iosConfig: `enable
configure terminal
hostname R1
interface GigabitEthernet0/0
 description Faculty Lab Subnet 1
 ip address 192.168.20.1 255.255.255.192
 no shutdown
interface GigabitEthernet0/1
 description Student Lab Subnet 2
 ip address 192.168.20.65 255.255.255.192
 no shutdown
end`,
    verificationOutput: `R1# show ip route
C    192.168.20.0/26 is directly connected, GigabitEthernet0/0
C    192.168.20.64/26 is directly connected, GigabitEthernet0/1

Fac-PC1> ping 192.168.20.70
Reply from 192.168.20.70: bytes=32 time=2ms TTL=127`,
    outputImage: 'assets/outputs/p4.svg',
    conclusion:
      'Divided 192.168.20.0/24 into four /26 subnets and deployed the first two subnets for Faculty and Student Labs with full inter-subnet reachability.',
  },
  {
    id: 'p5',
    number: 5,
    category: 'DHCP',
    shortTitle: 'Router DHCP (192.168.10.0/24)',
    title: 'Practical 5: Configure a Cisco Router as a DHCP Server for the 192.168.10.0/24 LAN and Verify Dynamic IP Allocation to Four PCs',
    objectives: `
      <ol>
        <li>To configure a Cisco Router as a DHCP server using <code>ip dhcp pool</code>.</li>
        <li>To exclude static gateway/reserved addresses using <code>ip dhcp excluded-address</code>.</li>
        <li>To switch four PCs from Static to DHCP mode and observe automatic IP, mask, gateway, and DNS assignment.</li>
        <li>To verify active leases on the router with <code>show ip dhcp binding</code>.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × 2911 Router (R1), 1 × 2960 Switch (SW1), 4 × PCs (PC0–PC3).',
    theory: `
      <p><strong>DHCP (Dynamic Host Configuration Protocol)</strong> automates IPv4 configuration via the 4-step <strong>DORA</strong> handshake: <em>Discover</em> (client broadcast) → <em>Offer</em> (server lease offer) → <em>Request</em> (client accepts) → <em>Acknowledge</em> (server commits lease).</p>
      <ul>
        <li><strong>Excluded Addresses:</strong> Reserve gateway and server IPs (<code>192.168.10.1 – 192.168.10.10</code>) with <code>ip dhcp excluded-address</code> so clients begin leasing at <code>192.168.10.11</code>.</li>
      </ul>
    `,
    procedure: `
      <ol>
        <li><strong>Build LAN:</strong> Connect <code>R1 (Gig0/0)</code> → <code>SW1</code> → <code>PC0, PC1, PC2, PC3</code>.</li>
        <li><strong>Configure R1 Interface:</strong> Assign <code>192.168.10.1 255.255.255.0</code> to <code>Gig0/0</code> and enable it.</li>
        <li><strong>Configure DHCP Pool:</strong> Reserve <code>192.168.10.1–.10</code>, create <code>ip dhcp pool LAN_POOL</code> with <code>network</code>, <code>default-router</code>, and <code>dns-server</code>.</li>
        <li><strong>Enable DHCP on PCs:</strong> On PC0–PC3 → <strong>Desktop → IP Configuration</strong>, click <strong>DHCP</strong> and verify each gets <code>192.168.10.11–.14</code>.</li>
        <li><strong>Verify Bindings:</strong> Run <code>show ip dhcp binding</code> on R1 and ping between PCs.</li>
      </ol>
    `,
    dhcpSpec: {
      pools: [{ name: 'LAN_POOL', network: '192.168.10.0', mask: '255.255.255.0', gateway: '192.168.10.1', dns: '8.8.8.8', startIp: '192.168.10.1', endIp: '192.168.10.254', excluded: ['192.168.10.1','192.168.10.2','192.168.10.3','192.168.10.4','192.168.10.5','192.168.10.6','192.168.10.7','192.168.10.8','192.168.10.9','192.168.10.10'] }],
      clients: [
        { id: 'PC0', poolName: 'LAN_POOL' },
        { id: 'PC1', poolName: 'LAN_POOL' },
        { id: 'PC2', poolName: 'LAN_POOL' },
        { id: 'PC3', poolName: 'LAN_POOL' },
      ],
    },
    addressingTable: [
      ['R1', 'Gig0/0', '192.168.10.1', '255.255.255.0', 'N/A'],
      ['PC0–PC3', 'FastEth0', '192.168.10.11 – .14 (DHCP)', '255.255.255.0', '192.168.10.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1 (DHCP)', x: 350, y: 55, ip: '192.168.10.1' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 350, y: 140 },
        { id: 'PC0', type: 'pc', label: 'PC0', x: 110, y: 225, ip: '192.168.10.11' },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 270, y: 225, ip: '192.168.10.12' },
        { id: 'PC2', type: 'pc', label: 'PC2', x: 430, y: 225, ip: '192.168.10.13' },
        { id: 'PC3', type: 'pc', label: 'PC3', x: 590, y: 225, ip: '192.168.10.14' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.10.0/24' },
        { id: 'L2', a: 'S1', b: 'PC0' },
        { id: 'L3', a: 'S1', b: 'PC1' },
        { id: 'L4', a: 'S1', b: 'PC2' },
        { id: 'L5', a: 'S1', b: 'PC3' },
      ],
    },
    iosConfig: `enable
configure terminal
hostname R1
interface GigabitEthernet0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
exit
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp pool LAN_POOL
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 8.8.8.8
end
show ip dhcp binding`,
    verificationOutput: `R1# show ip dhcp binding
IP address       Client-ID/Hardware address     Lease expiration        Type
192.168.10.11    0001.42A1.1001                 Automatic
192.168.10.12    0001.42A1.1002                 Automatic
192.168.10.13    0001.42A1.1003                 Automatic
192.168.10.14    0001.42A1.1004                 Automatic`,
    outputImage: 'assets/outputs/p5.svg',
    conclusion:
      'Configured R1 as a DHCP server for 192.168.10.0/24 and verified dynamic IP allocation to all four PCs while preserving excluded addresses.',
  },
  {
    id: 'p6',
    number: 6,
    category: 'LAN Design',
    shortTitle: 'Three-LAN Office Network',
    title: 'Practical 6: Implement a Three-LAN Office Network Using One Router, Three Switches and Six PCs, Configure Router Interfaces, and Verify Inter-LAN Connectivity Using Ping',
    objectives: `
      <ol>
        <li>To build a three-department Office LAN (HR, Sales, IT) connected to one router.</li>
        <li>To configure three separate Class C subnets across <code>Gig0/0</code>, <code>Gig0/1</code>, and <code>Gig0/2</code>.</li>
        <li>To verify full inter-LAN communication across all three office subnets using Ping.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × Cisco 2911 Router (3 Gigabit interfaces), 3 × 2960 Switches, 6 × PCs, 9 × Straight-Through cables.',
    theory: `
      <p>A Cisco 2911 router provides three built-in GigabitEthernet ports (<code>Gig0/0</code>, <code>Gig0/1</code>, <code>Gig0/2</code>), allowing a single router to segment three separate office departments (HR, Sales, IT) into independent broadcast domains with direct Layer-3 inter-VLAN/inter-LAN routing.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Connect Hardware:</strong> Connect <code>R1 (Gig0/0, Gig0/1, Gig0/2)</code> to <code>SW-HR</code>, <code>SW-Sales</code>, and <code>SW-IT</code>, with 2 PCs per switch.</li>
        <li><strong>Configure R1 Interfaces:</strong> Assign <code>192.168.1.1/24</code>, <code>192.168.2.1/24</code>, and <code>192.168.3.1/24</code> and enable all three ports.</li>
        <li><strong>Assign PC Static IPs:</strong> Configure PC0–PC5 with their respective subnet IPs and default gateways.</li>
        <li><strong>Verify:</strong> Run <code>show ip interface brief</code> on R1 and ping from HR (<code>192.168.1.10</code>) to IT (<code>192.168.3.10</code>) and Sales (<code>192.168.2.10</code>).</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 (HR)', '192.168.1.1', '255.255.255.0', 'N/A'],
      ['R1', 'Gig0/1 (Sales)', '192.168.2.1', '255.255.255.0', 'N/A'],
      ['R1', 'Gig0/2 (IT)', '192.168.3.1', '255.255.255.0', 'N/A'],
      ['PC0–PC1', 'HR LAN', '192.168.1.10–.11', '255.255.255.0', '192.168.1.1'],
      ['PC2–PC3', 'Sales LAN', '192.168.2.10–.11', '255.255.255.0', '192.168.2.1'],
      ['PC4–PC5', 'IT LAN', '192.168.3.10–.11', '255.255.255.0', '192.168.3.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'Office-R1', x: 350, y: 50, ip: '.1 / .2 / .3' },
        { id: 'S1', type: 'switch', label: 'SW-HR', x: 130, y: 135 },
        { id: 'S2', type: 'switch', label: 'SW-Sales', x: 350, y: 135 },
        { id: 'S3', type: 'switch', label: 'SW-IT', x: 570, y: 135 },
        { id: 'PC0', type: 'pc', label: 'PC0', x: 75, y: 225, ip: '192.168.1.10' },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 185, y: 225, ip: '192.168.1.11' },
        { id: 'PC2', type: 'pc', label: 'PC2', x: 295, y: 225, ip: '192.168.2.10' },
        { id: 'PC3', type: 'pc', label: 'PC3', x: 405, y: 225, ip: '192.168.2.11' },
        { id: 'PC4', type: 'pc', label: 'PC4', x: 515, y: 225, ip: '192.168.3.10' },
        { id: 'PC5', type: 'pc', label: 'PC5', x: 625, y: 225, ip: '192.168.3.11' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.1.0/24' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.2.0/24' },
        { id: 'L3', a: 'R1', b: 'S3', ifA: 'Gig0/2', subnet: '192.168.3.0/24' },
        { id: 'L4', a: 'S1', b: 'PC0' }, { id: 'L5', a: 'S1', b: 'PC1' },
        { id: 'L6', a: 'S2', b: 'PC2' }, { id: 'L7', a: 'S2', b: 'PC3' },
        { id: 'L8', a: 'S3', b: 'PC4' }, { id: 'L9', a: 'S3', b: 'PC5' },
      ],
    },
    iosConfig: `enable
configure terminal
hostname Office-R1
interface GigabitEthernet0/0
 description HR LAN
 ip address 192.168.1.1 255.255.255.0
 no shutdown
interface GigabitEthernet0/1
 description Sales LAN
 ip address 192.168.2.1 255.255.255.0
 no shutdown
interface GigabitEthernet0/2
 description IT LAN
 ip address 192.168.3.1 255.255.255.0
 no shutdown
end`,
    verificationOutput: `Office-R1# show ip interface brief
GigabitEthernet0/0   192.168.1.1   YES manual up up
GigabitEthernet0/1   192.168.2.1   YES manual up up
GigabitEthernet0/2   192.168.3.1   YES manual up up

PC0> ping 192.168.3.10
Reply from 192.168.3.10: bytes=32 time=2ms TTL=127`,
    outputImage: 'assets/outputs/p6.svg',
    conclusion:
      'Implemented a 3-LAN Office Network with 6 PCs and confirmed seamless routing across HR, Sales, and IT subnets.',
  },
  {
    id: 'p7',
    number: 7,
    category: 'Static Routing',
    shortTitle: 'Head & Branch Office Static',
    title: 'Practical 7: Connect Two Routers Representing a Head Office and a Branch Office and Configure Static Routing Between Their LANs',
    objectives: `
      <ol>
        <li>To connect a Head Office router (HO-R1) and Branch Office router (BR-R2) over a Serial WAN link.</li>
        <li>To configure static routes on HO-R1 and BR-R2 for bidirectional inter-office communication.</li>
        <li>To verify connectivity between Head Office and Branch Office hosts.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 2 × 2911 Routers (HO-R1, BR-R2 with HWIC-2T), 2 × Switches, 4 × PCs.',
    theory: `
      <p>Point-to-point WAN links between offices use a <code>/30</code> mask (<code>255.255.255.252</code>), providing exactly 2 usable host IP addresses for the two router interfaces with zero wasted IP space. Static routes on HO-R1 and BR-R2 enable direct inter-office packet forwarding.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Assemble Topology:</strong> Insert <code>HWIC-2T</code> in HO-R1 and BR-R2, connect <code>HO-R1(Ser0/0/0) — BR-R2(Ser0/0/0)</code> with Serial DCE, and attach switches/PCs to each router's <code>Gig0/0</code>.</li>
        <li><strong>Configure Interfaces:</strong> Assign <code>192.168.10.1/24</code> and <code>172.16.0.1/30</code> (with <code>clock rate 64000</code>) on HO-R1; <code>192.168.20.1/24</code> and <code>172.16.0.2/30</code> on BR-R2.</li>
        <li><strong>Configure Static Routes:</strong> Add <code>ip route 192.168.20.0 255.255.255.0 172.16.0.2</code> on HO-R1 and the reverse route on BR-R2.</li>
        <li><strong>Verify:</strong> Confirm <code>S</code> routes in <code>show ip route</code> and ping <code>192.168.20.10</code> from <code>HO-PC1</code>.</li>
      </ol>
    `,
    addressingTable: [
      ['HO-R1', 'Gig0/0', '192.168.10.1', '255.255.255.0', 'N/A'],
      ['HO-R1', 'Ser0/0/0 (DCE)', '172.16.0.1', '255.255.255.252', 'N/A'],
      ['BR-R2', 'Ser0/0/0', '172.16.0.2', '255.255.255.252', 'N/A'],
      ['BR-R2', 'Gig0/0', '192.168.20.1', '255.255.255.0', 'N/A'],
      ['HO-PC1/2', 'FastEth0', '192.168.10.10–.11', '255.255.255.0', '192.168.10.1'],
      ['BR-PC1/2', 'FastEth0', '192.168.20.10–.11', '255.255.255.0', '192.168.20.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'PC0', type: 'pc', label: 'HO-PC1', x: 75, y: 215, ip: '192.168.10.10' },
        { id: 'PC1', type: 'pc', label: 'HO-PC2', x: 185, y: 215, ip: '192.168.10.11' },
        { id: 'S1', type: 'switch', label: 'SW-HO', x: 130, y: 130 },
        { id: 'R1', type: 'router', label: 'HO-R1', x: 210, y: 65, ip: '172.16.0.1' },
        { id: 'R2', type: 'router', label: 'BR-R2', x: 490, y: 65, ip: '172.16.0.2' },
        { id: 'S2', type: 'switch', label: 'SW-BR', x: 570, y: 130 },
        { id: 'PC2', type: 'pc', label: 'BR-PC1', x: 515, y: 215, ip: '192.168.20.10' },
        { id: 'PC3', type: 'pc', label: 'BR-PC2', x: 625, y: 215, ip: '192.168.20.11' },
      ],
      links: [
        { id: 'L1', a: 'PC0', b: 'S1' }, { id: 'L2', a: 'PC1', b: 'S1' },
        { id: 'L3', a: 'S1', b: 'R1', ifB: 'Gig0/0', subnet: '192.168.10.0/24' },
        { id: 'L4', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '172.16.0.0/30' },
        { id: 'L5', a: 'R2', b: 'S2', ifA: 'Gig0/0', subnet: '192.168.20.0/24' },
        { id: 'L6', a: 'S2', b: 'PC2' }, { id: 'L7', a: 'S2', b: 'PC3' },
      ],
    },
    iosConfig: `! === HO-R1 ===
enable
configure terminal
hostname HO-R1
interface GigabitEthernet0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
interface Serial0/0/0
 ip address 172.16.0.1 255.255.255.252
 clock rate 64000
 no shutdown
exit
ip route 192.168.20.0 255.255.255.0 172.16.0.2
end

! === BR-R2 ===
enable
configure terminal
hostname BR-R2
interface GigabitEthernet0/0
 ip address 192.168.20.1 255.255.255.0
 no shutdown
interface Serial0/0/0
 ip address 172.16.0.2 255.255.255.252
 no shutdown
exit
ip route 192.168.10.0 255.255.255.0 172.16.0.1
end`,
    verificationOutput: `HO-R1# show ip route
S    192.168.20.0/24 [1/0] via 172.16.0.2

HO-PC1> ping 192.168.20.10
Reply from 192.168.20.10: bytes=32 time=5ms TTL=126`,
    outputImage: 'assets/outputs/p7.svg',
    conclusion:
      'Configured static routing between Head Office and Branch Office routers and verified end-to-end LAN communication.',
  },
  {
    id: 'p8',
    number: 8,
    category: 'Dynamic Routing',
    shortTitle: 'RIPv2 Passive Interface',
    title: 'Practical 8: Configure RIPv2 on Two Routers, Stop Updates on LAN Interfaces Using Passive Interface, and Observe RIP Update Behavior',
    objectives: `
      <ol>
        <li>To configure RIPv2 on two routers connected via a WAN link.</li>
        <li>To prevent unnecessary RIPv2 multicast updates (<code>224.0.0.9</code>) from flooding LAN segments using <code>passive-interface GigabitEthernet0/0</code>.</li>
        <li>To verify passive interface behavior using <code>show ip protocols</code> and <code>debug ip rip</code>.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 2 × 2911 Routers (R1, R2), 2 × Switches, 2 × PCs.',
    theory: `
      <p>By default, RIPv2 broadcasts/multicasts routing tables every <strong>30 seconds</strong> out every active interface matching a <code>network</code> command. Sending routing updates toward end-user PCs wastes bandwidth and poses a security risk (route spoofing). Applying <code>passive-interface GigabitEthernet0/0</code> suppresses outbound updates on the LAN while still advertising that LAN subnet out the Serial WAN port.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build &amp; Address Topology:</strong> Connect <code>PC0—SW1—R1(Ser0/0/0)—R2(Ser0/0/0)—SW2—PC1</code> and assign all IP addresses.</li>
        <li><strong>Enable RIPv2:</strong> Configure <code>router rip</code>, <code>version 2</code>, <code>no auto-summary</code>, and <code>network</code> statements on R1 and R2.</li>
        <li><strong>Configure Passive Interfaces:</strong> Enter <code>passive-interface GigabitEthernet0/0</code> inside <code>router rip</code> on both R1 and R2.</li>
        <li><strong>Observe Update Behavior:</strong> Run <code>show ip protocols</code> and <code>debug ip rip</code> (or switch to Packet Tracer <em>Simulation Mode</em> filtering for RIP) to confirm RIP packets leave only <code>Serial0/0/0</code>, not <code>Gig0/0</code>.</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 (Passive)', '192.168.1.1', '255.255.255.0', 'N/A'],
      ['R1', 'Ser0/0/0 (DCE)', '10.0.0.1', '255.255.255.252', 'N/A'],
      ['R2', 'Ser0/0/0', '10.0.0.2', '255.255.255.252', 'N/A'],
      ['R2', 'Gig0/0 (Passive)', '192.168.2.1', '255.255.255.0', 'N/A'],
    ],
    topology: {
      protocolMode: 'ripv2',
      nodes: [
        { id: 'PC0', type: 'pc', label: 'PC0', x: 75, y: 180, ip: '192.168.1.10' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 165, y: 180 },
        { id: 'R1', type: 'router', label: 'R1', x: 245, y: 80, ip: '10.0.0.1', passiveInterfaces: ['GigabitEthernet0/0'] },
        { id: 'R2', type: 'router', label: 'R2', x: 455, y: 80, ip: '10.0.0.2', passiveInterfaces: ['GigabitEthernet0/0'] },
        { id: 'S2', type: 'switch', label: 'SW2', x: 535, y: 180 },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 625, y: 180, ip: '192.168.2.10' },
      ],
      links: [
        { id: 'L1', a: 'PC0', b: 'S1' },
        { id: 'L2', a: 'S1', b: 'R1', ifB: 'Gig0/0', subnet: '192.168.1.0/24' },
        { id: 'L3', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '10.0.0.0/30' },
        { id: 'L4', a: 'R2', b: 'S2', ifA: 'Gig0/0', subnet: '192.168.2.0/24' },
        { id: 'L5', a: 'S2', b: 'PC1' },
      ],
    },
    iosConfig: `! === On R1 ===
interface GigabitEthernet0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
interface Serial0/0/0
 ip address 10.0.0.1 255.255.255.252
 clock rate 64000
 no shutdown
router rip
 version 2
 no auto-summary
 passive-interface GigabitEthernet0/0
 network 192.168.1.0
 network 10.0.0.0
end

! === On R2 ===
interface GigabitEthernet0/0
 ip address 192.168.2.1 255.255.255.0
 no shutdown
interface Serial0/0/0
 ip address 10.0.0.2 255.255.255.252
 no shutdown
router rip
 version 2
 no auto-summary
 passive-interface GigabitEthernet0/0
 network 192.168.2.0
 network 10.0.0.0
end

show ip protocols
debug ip rip`,
    verificationOutput: `R1# show ip protocols
Routing Protocol is "rip"
  Sending updates every 30 seconds, next due in 18 seconds
  Passive Interface(s):
    GigabitEthernet0/0
  Routing for Networks:
    10.0.0.0
    192.168.1.0

R1# debug ip rip
RIP: sending v2 update to 224.0.0.9 via Serial0/0/0 (10.0.0.1)
(No updates sent via GigabitEthernet0/0!)`,
    outputImage: 'assets/outputs/p8.svg',
    conclusion:
      'Confirmed that passive-interface stops RIPv2 multicast advertisements on LAN interfaces while still advertising the LAN network over Serial WAN interfaces.',
  },
  {
    id: 'p9',
    number: 9,
    category: 'Subnetting & VLSM',
    shortTitle: 'Subnet 192.168.50.0/24 (÷8)',
    title: 'Practical 9: Divide the Class C Network 192.168.50.0/24 into Eight Subnets and Implement the First Three Subnets for Three Departments',
    objectives: `
      <ol>
        <li>To borrow 3 host bits from <code>192.168.50.0/24</code> to create <code>2³ = 8</code> equal subnets (<code>/27</code>, mask <code>255.255.255.224</code>).</li>
        <li>To assign the first three subnets (<code>.0/27</code>, <code>.32/27</code>, <code>.64/27</code>) to Admin, Finance, and Engineering departments.</li>
        <li>To verify inter-department connectivity across all three subnets via Ping.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × Cisco 2911 Router, 3 × Switches, 3 × PCs.',
    theory: `
      <p>Borrowing <code>3</code> host bits from a <code>/24</code> network yields <code>2³ = 8</code> subnets of block size <code>32</code> addresses (<code>30</code> usable host IPs per subnet) with mask <code>255.255.255.224</code> (<code>/27</code>).</p>
    `,
    procedure: `
      <ol>
        <li><strong>Compute 8 Subnets:</strong> List all 8 blocks of size 32 starting at <code>.0, .32, .64, .96, .128, .160, .192, .224</code> with mask <code>255.255.255.224</code>.</li>
        <li><strong>Build Topology:</strong> Connect <code>R1 (Gig0/0, Gig0/1, Gig0/2)</code> to Admin, Finance, and Engineering switches/PCs.</li>
        <li><strong>Configure Interfaces &amp; Hosts:</strong> Assign <code>.1</code>, <code>.33</code>, and <code>.65</code> on R1 and static IPs from each subnet onto the 3 PCs.</li>
        <li><strong>Verify:</strong> Check <code>show ip route</code> displays three <code>/27</code> subnets and ping between Admin and Engineering PCs.</li>
      </ol>
    `,
    subnetSpec: { baseIp: '192.168.50.0', baseCidr: 24, numSubnets: 8, names: ['Dept 1: Admin (Used)', 'Dept 2: Finance (Used)', 'Dept 3: Engg (Used)', 'Subnet 4', 'Subnet 5', 'Subnet 6', 'Subnet 7', 'Subnet 8'] },
    addressingTable: [
      ['R1', 'Gig0/0 (Admin)', '192.168.50.1', '255.255.255.224', 'N/A'],
      ['R1', 'Gig0/1 (Finance)', '192.168.50.33', '255.255.255.224', 'N/A'],
      ['R1', 'Gig0/2 (Engg)', '192.168.50.65', '255.255.255.224', 'N/A'],
      ['PC-Admin', 'FastEth0', '192.168.50.10', '255.255.255.224', '192.168.50.1'],
      ['PC-Finance', 'FastEth0', '192.168.50.40', '255.255.255.224', '192.168.50.33'],
      ['PC-Engg', 'FastEth0', '192.168.50.70', '255.255.255.224', '192.168.50.65'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1', x: 350, y: 50, ip: '.1 / .33 / .65' },
        { id: 'S1', type: 'switch', label: 'SW-Admin', x: 130, y: 140 },
        { id: 'S2', type: 'switch', label: 'SW-Finance', x: 350, y: 140 },
        { id: 'S3', type: 'switch', label: 'SW-Engg', x: 570, y: 140 },
        { id: 'PC0', type: 'pc', label: 'Admin-PC', x: 130, y: 225, ip: '192.168.50.10' },
        { id: 'PC1', type: 'pc', label: 'Finance-PC', x: 350, y: 225, ip: '192.168.50.40' },
        { id: 'PC2', type: 'pc', label: 'Engg-PC', x: 570, y: 225, ip: '192.168.50.70' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.50.0/27' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.50.32/27' },
        { id: 'L3', a: 'R1', b: 'S3', ifA: 'Gig0/2', subnet: '192.168.50.64/27' },
        { id: 'L4', a: 'S1', b: 'PC0' }, { id: 'L5', a: 'S2', b: 'PC1' }, { id: 'L6', a: 'S3', b: 'PC2' },
      ],
    },
    iosConfig: `enable
configure terminal
interface GigabitEthernet0/0
 ip address 192.168.50.1 255.255.255.224
 no shutdown
interface GigabitEthernet0/1
 ip address 192.168.50.33 255.255.255.224
 no shutdown
interface GigabitEthernet0/2
 ip address 192.168.50.65 255.255.255.224
 no shutdown
end`,
    verificationOutput: `R1# show ip route
C    192.168.50.0/27 is directly connected, GigabitEthernet0/0
C    192.168.50.32/27 is directly connected, GigabitEthernet0/1
C    192.168.50.64/27 is directly connected, GigabitEthernet0/2

Admin-PC> ping 192.168.50.70
Reply from 192.168.50.70: bytes=32 time=2ms TTL=127`,
    outputImage: 'assets/outputs/p9.svg',
    conclusion:
      'Partitioned 192.168.50.0/24 into 8 equal /27 subnets and verified inter-departmental routing for the first three subnets.',
  },
  {
    id: 'p10',
    number: 10,
    category: 'DHCP',
    shortTitle: 'Two DHCP Pools (Faculty & Student)',
    title: 'Practical 10: Configure a Router with Two DHCP Pools to Serve the Faculty LAN and the Student LAN and Verify That Each Client Receives an Address from Its Own Pool',
    objectives: `
      <ol>
        <li>To configure two separate DHCP pools on one router: <code>FACULTY_POOL</code> (<code>192.168.10.0/24</code>) and <code>STUDENT_POOL</code> (<code>192.168.20.0/24</code>).</li>
        <li>To exclude both gateway addresses from automatic allocation.</li>
        <li>To verify that Faculty clients receive <code>192.168.10.x</code> and Student clients receive <code>192.168.20.x</code>.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × 2911 Router (R1), 2 × Switches, 4 × PCs.',
    theory: `
      <p>A Cisco IOS DHCP server automatically matches each incoming DHCP Discover to the correct pool based on the <strong>receiving router interface's subnet</strong>: requests arriving on <code>Gig0/0</code> (<code>192.168.10.1</code>) bind to <code>FACULTY_POOL</code>, while requests on <code>Gig0/1</code> (<code>192.168.20.1</code>) bind to <code>STUDENT_POOL</code>.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build Dual LAN:</strong> Connect <code>R1 (Gig0/0)</code> → <code>SW-Fac</code> (Fac-PC1, Fac-PC2) and <code>R1 (Gig0/1)</code> → <code>SW-Stu</code> (Stu-PC1, Stu-PC2).</li>
        <li><strong>Configure Router &amp; Exclusions:</strong> Assign interface IPs and exclude <code>192.168.10.1–.5</code> and <code>192.168.20.1–.5</code>.</li>
        <li><strong>Create Two Pools:</strong> Define <code>FACULTY_POOL</code> and <code>STUDENT_POOL</code> with their respective network and default-router values.</li>
        <li><strong>Verify Clients:</strong> Set all 4 PCs to DHCP, verify Faculty PCs get <code>192.168.10.6–.7</code> and Student PCs get <code>192.168.20.6–.7</code>, and check <code>show ip dhcp binding</code>.</li>
      </ol>
    `,
    dhcpSpec: {
      pools: [
        { name: 'FACULTY_POOL', network: '192.168.10.0', mask: '255.255.255.0', gateway: '192.168.10.1', startIp: '192.168.10.1', endIp: '192.168.10.254', excluded: ['192.168.10.1','192.168.10.2','192.168.10.3','192.168.10.4','192.168.10.5'] },
        { name: 'STUDENT_POOL', network: '192.168.20.0', mask: '255.255.255.0', gateway: '192.168.20.1', startIp: '192.168.20.1', endIp: '192.168.20.254', excluded: ['192.168.20.1','192.168.20.2','192.168.20.3','192.168.20.4','192.168.20.5'] },
      ],
      clients: [
        { id: 'Fac-PC1', poolName: 'FACULTY_POOL' },
        { id: 'Fac-PC2', poolName: 'FACULTY_POOL' },
        { id: 'Stu-PC1', poolName: 'STUDENT_POOL' },
        { id: 'Stu-PC2', poolName: 'STUDENT_POOL' },
      ],
    },
    addressingTable: [
      ['R1', 'Gig0/0 (Faculty)', '192.168.10.1', '255.255.255.0', 'N/A'],
      ['R1', 'Gig0/1 (Student)', '192.168.20.1', '255.255.255.0', 'N/A'],
      ['Fac-PC1/2', 'DHCP', '192.168.10.6–.7', '255.255.255.0', '192.168.10.1'],
      ['Stu-PC1/2', 'DHCP', '192.168.20.6–.7', '255.255.255.0', '192.168.20.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'R1 (2 Pools)', x: 350, y: 55, ip: '10.1 / 20.1' },
        { id: 'S1', type: 'switch', label: 'SW-Fac', x: 175, y: 140 },
        { id: 'S2', type: 'switch', label: 'SW-Stu', x: 525, y: 140 },
        { id: 'PC0', type: 'pc', label: 'Fac-PC1', x: 95, y: 225, ip: '192.168.10.6' },
        { id: 'PC1', type: 'pc', label: 'Fac-PC2', x: 255, y: 225, ip: '192.168.10.7' },
        { id: 'PC2', type: 'pc', label: 'Stu-PC1', x: 445, y: 225, ip: '192.168.20.6' },
        { id: 'PC3', type: 'pc', label: 'Stu-PC2', x: 605, y: 225, ip: '192.168.20.7' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '192.168.10.0/24' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '192.168.20.0/24' },
        { id: 'L3', a: 'S1', b: 'PC0' }, { id: 'L4', a: 'S1', b: 'PC1' },
        { id: 'L5', a: 'S2', b: 'PC2' }, { id: 'L6', a: 'S2', b: 'PC3' },
      ],
    },
    iosConfig: `enable
configure terminal
interface GigabitEthernet0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
interface GigabitEthernet0/1
 ip address 192.168.20.1 255.255.255.0
 no shutdown
exit
ip dhcp excluded-address 192.168.10.1 192.168.10.5
ip dhcp excluded-address 192.168.20.1 192.168.20.5
ip dhcp pool FACULTY_POOL
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
ip dhcp pool STUDENT_POOL
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
end`,
    verificationOutput: `R1# show ip dhcp binding
192.168.10.6   Automatic (FACULTY_POOL)
192.168.10.7   Automatic (FACULTY_POOL)
192.168.20.6   Automatic (STUDENT_POOL)
192.168.20.7   Automatic (STUDENT_POOL)`,
    outputImage: 'assets/outputs/p10.svg',
    conclusion:
      'Configured dual DHCP pools on R1 and verified isolated lease assignment to Faculty and Student LANs.',
  },
  {
    id: 'p11',
    number: 11,
    category: 'LAN Design',
    shortTitle: 'Campus Class B LAN',
    title: 'Practical 11: Create a Campus Block LAN Using Switches, a Router and PCs with Class B Private IP Addressing, and Verify End-to-End Connectivity Using Ping',
    objectives: `
      <ol>
        <li>To build a Campus Block network using switches, one router, and host PCs.</li>
        <li>To apply Class B private IP addressing (<code>172.16.0.0/16</code> and <code>172.17.0.0/16</code>, mask <code>255.255.0.0</code>).</li>
        <li>To verify end-to-end campus block connectivity using Ping.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 1 × 2911 Router (Campus-R1), 2 × 2960 Switches, 4 × PCs.',
    theory: `
      <p><strong>Class B Private IP Range:</strong> <code>172.16.0.0 – 172.31.255.255</code> with default mask <code>255.255.0.0</code> (<code>/16</code>), offering 16 host bits (<code>65,534</code> usable hosts per block) suited for medium-to-large university campuses.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build Campus Topology:</strong> Connect <code>Campus-R1 (Gig0/0)</code> → <code>SW-BlockA</code> (PC0, PC1) and <code>Campus-R1 (Gig0/1)</code> → <code>SW-BlockB</code> (PC2, PC3).</li>
        <li><strong>Configure Class B Gateways:</strong> Assign <code>172.16.0.1 255.255.0.0</code> and <code>172.17.0.1 255.255.0.0</code> on R1.</li>
        <li><strong>Configure PCs &amp; Ping:</strong> Assign Class B static IPs on PC0–PC3 and run <code>ping 172.17.0.10</code> from PC0.</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 (Block A)', '172.16.0.1', '255.255.0.0', 'N/A'],
      ['R1', 'Gig0/1 (Block B)', '172.17.0.1', '255.255.0.0', 'N/A'],
      ['PC0–PC1', 'Block A', '172.16.0.10–.11', '255.255.0.0', '172.16.0.1'],
      ['PC2–PC3', 'Block B', '172.17.0.10–.11', '255.255.0.0', '172.17.0.1'],
    ],
    topology: {
      protocolMode: 'static',
      nodes: [
        { id: 'R1', type: 'router', label: 'Campus-R1', x: 350, y: 55, ip: '172.16.0.1 / 17.0.1' },
        { id: 'S1', type: 'switch', label: 'SW-BlockA', x: 175, y: 140 },
        { id: 'S2', type: 'switch', label: 'SW-BlockB', x: 525, y: 140 },
        { id: 'PC0', type: 'pc', label: 'PC0', x: 95, y: 225, ip: '172.16.0.10' },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 255, y: 225, ip: '172.16.0.11' },
        { id: 'PC2', type: 'pc', label: 'PC2', x: 445, y: 225, ip: '172.17.0.10' },
        { id: 'PC3', type: 'pc', label: 'PC3', x: 605, y: 225, ip: '172.17.0.11' },
      ],
      links: [
        { id: 'L1', a: 'R1', b: 'S1', ifA: 'Gig0/0', subnet: '172.16.0.0/16' },
        { id: 'L2', a: 'R1', b: 'S2', ifA: 'Gig0/1', subnet: '172.17.0.0/16' },
        { id: 'L3', a: 'S1', b: 'PC0' }, { id: 'L4', a: 'S1', b: 'PC1' },
        { id: 'L5', a: 'S2', b: 'PC2' }, { id: 'L6', a: 'S2', b: 'PC3' },
      ],
    },
    iosConfig: `enable
configure terminal
hostname Campus-R1
interface GigabitEthernet0/0
 ip address 172.16.0.1 255.255.0.0
 no shutdown
interface GigabitEthernet0/1
 ip address 172.17.0.1 255.255.0.0
 no shutdown
end`,
    verificationOutput: `PC0> ping 172.17.0.10
Reply from 172.17.0.10: bytes=32 time=2ms TTL=127`,
    outputImage: 'assets/outputs/p11.svg',
    conclusion:
      'Built a Campus Block LAN using Class B private addressing and verified end-to-end connectivity across blocks.',
  },
  {
    id: 'p12',
    number: 12,
    category: 'Static Routing',
    shortTitle: 'Middle Static + Edge Default',
    title: 'Practical 12: Connect Three Routers and Configure Static Routes on the Middle Router and Default Routes on the Edge Routers',
    objectives: `
      <ol>
        <li>To connect three routers in series (Edge R1 — Middle R2 — Edge R3).</li>
        <li>To configure default routes (<code>ip route 0.0.0.0 0.0.0.0</code>) on edge routers R1 and R3.</li>
        <li>To configure specific static routes on middle router R2 toward both edge LANs.</li>
        <li>To verify routing tables (<code>S*</code> on edges, <code>S</code> on R2) and end-to-end ping.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 3 × 2911 Routers (R1, R2, R3 with HWIC-2T), 2 × Switches, 2 × PCs.',
    theory: `
      <p>A <strong>Default Route</strong> (<code>0.0.0.0/0</code>, Gateway of Last Resort, code <code>S*</code>) matches any destination network not explicitly listed in the routing table. Stub/edge routers with a single upstream link benefit from a single default route, whereas core/middle router R2 uses specific static routes so packets never loop.</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build Linear Topology:</strong> Connect <code>PC0—SW1—R1—R2—R3—SW2—PC1</code> and configure interface IPs.</li>
        <li><strong>Configure Edge Default Routes:</strong> On R1 configure <code>ip route 0.0.0.0 0.0.0.0 10.0.0.2</code>; on R3 configure <code>ip route 0.0.0.0 0.0.0.0 10.0.0.5</code>.</li>
        <li><strong>Configure Middle Static Routes:</strong> On R2 configure explicit static routes for <code>192.168.1.0/24</code> and <code>192.168.2.0/24</code>.</li>
        <li><strong>Verify:</strong> Check <code>S*</code> Gateway of Last Resort on R1/R3 and ping <code>192.168.2.10</code> from PC0.</li>
      </ol>
    `,
    addressingTable: [
      ['R1 (Edge)', 'Gig0/0 | Ser0/0/0', '192.168.1.1 | 10.0.0.1', '255.255.255.0 / .252', 'N/A'],
      ['R2 (Middle)', 'Ser0/0/0 | Ser0/0/1', '10.0.0.2 | 10.0.0.5', '255.255.255.252', 'N/A'],
      ['R3 (Edge)', 'Ser0/0/1 | Gig0/0', '10.0.0.6 | 192.168.2.1', '255.255.255.252 / .0', 'N/A'],
    ],
    topology: {
      protocolMode: 'default',
      nodes: [
        { id: 'PC0', type: 'pc', label: 'PC0', x: 70, y: 195, ip: '192.168.1.10' },
        { id: 'S1', type: 'switch', label: 'SW1', x: 155, y: 195 },
        { id: 'R1', type: 'router', label: 'R1 (Edge)', x: 155, y: 95, ip: '10.0.0.1' },
        { id: 'R2', type: 'router', label: 'R2 (Mid)', x: 350, y: 95, ip: '10.0.0.2 / .5' },
        { id: 'R3', type: 'router', label: 'R3 (Edge)', x: 545, y: 95, ip: '10.0.0.6' },
        { id: 'S2', type: 'switch', label: 'SW2', x: 545, y: 195 },
        { id: 'PC1', type: 'pc', label: 'PC1', x: 630, y: 195, ip: '192.168.2.10' },
      ],
      links: [
        { id: 'L1', a: 'PC0', b: 'S1' },
        { id: 'L2', a: 'S1', b: 'R1', ifB: 'Gig0/0', subnet: '192.168.1.0/24' },
        { id: 'L3', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '10.0.0.0/30' },
        { id: 'L4', a: 'R2', b: 'R3', ifA: 'Ser0/0/1', ifB: 'Ser0/0/1', subnet: '10.0.0.4/30' },
        { id: 'L5', a: 'R3', b: 'S2', ifA: 'Gig0/0', subnet: '192.168.2.0/24' },
        { id: 'L6', a: 'S2', b: 'PC1' },
      ],
    },
    iosConfig: `! === R1 (Edge Default Route) ===
interface GigabitEthernet0/0
 ip address 192.168.1.1 255.255.255.0
 no shutdown
interface Serial0/0/0
 ip address 10.0.0.1 255.255.255.252
 clock rate 64000
 no shutdown
ip route 0.0.0.0 0.0.0.0 10.0.0.2

! === R2 (Middle Static Routes) ===
interface Serial0/0/0
 ip address 10.0.0.2 255.255.255.252
 no shutdown
interface Serial0/0/1
 ip address 10.0.0.5 255.255.255.252
 clock rate 64000
 no shutdown
ip route 192.168.1.0 255.255.255.0 10.0.0.1
ip route 192.168.2.0 255.255.255.0 10.0.0.6

! === R3 (Edge Default Route) ===
interface Serial0/0/1
 ip address 10.0.0.6 255.255.255.252
 no shutdown
interface GigabitEthernet0/0
 ip address 192.168.2.1 255.255.255.0
 no shutdown
ip route 0.0.0.0 0.0.0.0 10.0.0.5`,
    verificationOutput: `R1# show ip route
Gateway of last resort is 10.0.0.2 to network 0.0.0.0
S*   0.0.0.0/0 [1/0] via 10.0.0.2

PC0> ping 192.168.2.10
Reply from 192.168.2.10: bytes=32 time=6ms TTL=125`,
    outputImage: 'assets/outputs/p12.svg',
    conclusion:
      'Combined default routes on edge routers with static routes on the middle router to achieve loop-free, minimal-configuration routing.',
  },
  {
    id: 'p13',
    number: 13,
    category: 'Dynamic Routing',
    shortTitle: 'Triangle OSPF + Link Failover',
    title: 'Practical 13: Configure Single-Area OSPF on Three Routers Connected in a Triangle and Observe Routing Table Changes When a Link Fails',
    objectives: `
      <ol>
        <li>To interconnect three routers (R1, R2, R3) in a redundant triangle topology.</li>
        <li>To configure Single-Area OSPF (Area 0) across all LAN and WAN links.</li>
        <li>To simulate a primary link failure (<code>shutdown</code> on R1–R3 link) and observe OSPF automatic reconvergence via R2.</li>
      </ol>
    `,
    apparatus: 'Cisco Packet Tracer, 3 × 2911 Routers (R1, R2, R3 with HWIC-2T), 3 × Switches, 3 × PCs.',
    theory: `
      <p>In a <strong>Redundant Triangle Topology</strong>, OSPF builds an identical Link-State Database (LSDB) on every router and runs Dijkstra's SPF algorithm. Normally R1 reaches <code>192.168.3.0/24</code> directly over <code>Ser0/0/1</code> (Cost = <code>64 + 1 = 65</code>). When that direct link fails, OSPF floods Link-State Updates (LSUs) and switches to the backup 2-hop path <code>R1 → R2 → R3</code> (Cost = <code>64 + 64 + 1 = 129</code>).</p>
    `,
    procedure: `
      <ol>
        <li><strong>Build Triangle Topology:</strong> Connect three Serial WAN links forming a ring (<code>R1—R2</code>, <code>R2—R3</code>, <code>R1—R3</code>) and attach one LAN PC to each router.</li>
        <li><strong>Configure OSPF Area 0:</strong> Enable <code>router ospf 1</code> on R1, R2, and R3 advertising all connected LAN and WAN subnets.</li>
        <li><strong>Inspect Normal Table:</strong> Run <code>show ip route</code> on R1 and observe direct route to <code>192.168.3.0/24</code> via <code>Ser0/0/1</code> (cost 65).</li>
        <li><strong>Simulate Link Failure:</strong> Issue <code>interface Serial0/0/1</code> → <code>shutdown</code> on R1.</li>
        <li><strong>Observe Failover:</strong> Run <code>show ip route</code> again and verify automatic rerouting via <code>10.0.0.2</code> (R2) with cost 129 while ping continues working.</li>
      </ol>
    `,
    addressingTable: [
      ['R1', 'Gig0/0 | Ser0/0/0 | Ser0/0/1', '192.168.1.1 | 10.0.0.1 | 10.0.0.9', '255.255.255.0 / .252', 'N/A'],
      ['R2', 'Gig0/0 | Ser0/0/0 | Ser0/0/1', '192.168.2.1 | 10.0.0.2 | 10.0.0.5', '255.255.255.0 / .252', 'N/A'],
      ['R3', 'Gig0/0 | Ser0/0/0 | Ser0/0/1', '192.168.3.1 | 10.0.0.6 | 10.0.0.10', '255.255.255.0 / .252', 'N/A'],
    ],
    topology: {
      protocolMode: 'ospf',
      toggleableLinks: ['L_R1_R3', 'L_R1_R2'],
      nodes: [
        { id: 'R1', type: 'router', label: 'R1', x: 185, y: 125, ip: '192.168.1.1' },
        { id: 'R2', type: 'router', label: 'R2', x: 350, y: 40, ip: '192.168.2.1' },
        { id: 'R3', type: 'router', label: 'R3', x: 515, y: 125, ip: '192.168.3.1' },
        { id: 'PC0', type: 'pc', label: 'PC1', x: 110, y: 225, ip: '192.168.1.10' },
        { id: 'PC1', type: 'pc', label: 'PC2', x: 350, y: 130, ip: '192.168.2.10' },
        { id: 'PC2', type: 'pc', label: 'PC3', x: 590, y: 225, ip: '192.168.3.10' },
      ],
      links: [
        { id: 'L_R1_R2', a: 'R1', b: 'R2', ifA: 'Ser0/0/0', ifB: 'Ser0/0/0', subnet: '10.0.0.0/30', cost: 64 },
        { id: 'L_R2_R3', a: 'R2', b: 'R3', ifA: 'Ser0/0/1', ifB: 'Ser0/0/0', subnet: '10.0.0.4/30', cost: 64 },
        { id: 'L_R1_R3', a: 'R1', b: 'R3', ifA: 'Ser0/0/1', ifB: 'Ser0/0/1', subnet: '10.0.0.8/30', cost: 64 },
        { id: 'L4', a: 'R1', b: 'PC0', ifA: 'Gig0/0', subnet: '192.168.1.0/24', cost: 1 },
        { id: 'L5', a: 'R2', b: 'PC1', ifA: 'Gig0/0', subnet: '192.168.2.0/24', cost: 1 },
        { id: 'L6', a: 'R3', b: 'PC2', ifA: 'Gig0/0', subnet: '192.168.3.0/24', cost: 1 },
      ],
    },
    iosConfig: `! === R1 OSPF ===
router ospf 1
 network 192.168.1.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0
 network 10.0.0.8 0.0.0.3 area 0
! === R2 OSPF ===
router ospf 1
 network 192.168.2.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0
 network 10.0.0.4 0.0.0.3 area 0
! === R3 OSPF ===
router ospf 1
 network 192.168.3.0 0.0.0.255 area 0
 network 10.0.0.4 0.0.0.3 area 0
 network 10.0.0.8 0.0.0.3 area 0

! Simulate Link Failure on R1:
interface Serial0/0/1
 shutdown
end
show ip route`,
    verificationOutput: `--- Before Link Failure ---
R1# show ip route
O    192.168.3.0/24 [110/65] via 10.0.0.10, Serial0/0/1

--- After R1 Ser0/0/1 Shutdown ---
R1# show ip route
O    192.168.3.0/24 [110/129] via 10.0.0.2, Serial0/0/0  (rerouted via R2!)`,
    outputImage: 'assets/outputs/p13.svg',
    conclusion:
      'OSPF in a triangle topology automatically detected the direct link failure and rerouted traffic through R2 with updated cumulative cost 129.',
  },
];

root.NetLab = Object.assign(root.NetLab || {}, { PRACTICALS: PRACTICALS_1 });
})(globalThis);
