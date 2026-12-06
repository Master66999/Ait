import fs from 'node:fs';
import path from 'node:path';
import '../engines/network.js';
import '../data/practicals-1.js';
import '../data/practicals-2.js';

const { PRACTICALS } = globalThis.NetLab;
const outDir = path.resolve('assets/outputs');
fs.mkdirSync(outDir, { recursive: true });

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

for (const p of PRACTICALS) {
  const topo = p.topology;
  const nodeMap = new Map(topo.nodes.map((n) => [n.id, n]));
  const failed = new Set(p.number === 13 ? ['L_R1_R3'] : []);

  // Scale 700x275 topology cleanly into (20, 62) .. (630, 415)
  const sx = (x) => Math.round(20 + (x / 700) * 600);
  const sy = (y) => Math.round(68 + (y / 275) * 335);

  const linkSvg = topo.links
    .map((l) => {
      const a = nodeMap.get(l.a);
      const b = nodeMap.get(l.b);
      if (!a || !b) return '';
      const x1 = sx(a.x), y1 = sy(a.y);
      const x2 = sx(b.x), y2 = sy(b.y);
      const isDown = failed.has(l.id);
      const stroke = isDown ? '#f43f5e' : '#38bdf8';
      const dash = isDown ? '6 4' : '';
      const mx = Math.round((x1 + x2) / 2);
      const my = Math.round((y1 + y2) / 2);

      // Green Packet Tracer link triangles near endpoints
      const t1x = Math.round(x1 + (x2 - x1) * 0.18);
      const t1y = Math.round(y1 + (y2 - y1) * 0.18);
      const t2x = Math.round(x1 + (x2 - x1) * 0.82);
      const t2y = Math.round(y1 + (y2 - y1) * 0.82);
      const dotColor = isDown ? '#f43f5e' : '#22c55e';

      return `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2.2" stroke-dasharray="${dash}"/>
        <circle cx="${t1x}" cy="${t1y}" r="4" fill="${dotColor}"/>
        <circle cx="${t2x}" cy="${t2y}" r="4" fill="${dotColor}"/>
        ${
          l.subnet
            ? `<rect x="${mx - 48}" y="${my - 9}" width="96" height="16" rx="4" fill="#0f172a" stroke="#334155"/>
               <text x="${mx}" y="${my + 2}" text-anchor="middle" fill="#a7f3d0" font-size="9" font-family="monospace">${esc(l.subnet)}</text>`
            : ''
        }
        ${isDown ? `<text x="${mx}" y="${my - 12}" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="700">LINK DOWN (Failover)</text>` : ''}
      `;
    })
    .join('');

  const nodeSvg = topo.nodes
    .map((n) => {
      const x = sx(n.x), y = sy(n.y);
      let icon = '';
      if (n.type === 'router') {
        icon = `<circle cx="${x}" cy="${y}" r="21" fill="#065f46" stroke="#10b981" stroke-width="2.5"/>
                <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#ecfdf5" font-size="10.5" font-weight="700">RTR</text>`;
      } else if (n.type === 'switch') {
        icon = `<rect x="${x - 23}" y="${y - 13}" width="46" height="26" rx="5" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
                <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700">SW</text>`;
      } else if (n.type === 'server') {
        icon = `<rect x="${x - 16}" y="${y - 18}" width="32" height="36" rx="4" fill="#164e63" stroke="#38bdf8" stroke-width="2"/>
                <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#bae6fd" font-size="9.5" font-weight="700">SRV</text>`;
      } else {
        const isApipa = (n.ip || '').startsWith('169.254.');
        icon = `<rect x="${x - 17}" y="${y - 13}" width="34" height="24" rx="4" fill="#0f172a" stroke="${isApipa ? '#fb7185' : '#6ee7b7'}" stroke-width="2"/>
                <text x="${x}" y="${y + 3}" text-anchor="middle" fill="${isApipa ? '#fecdd3' : '#ecfdf5'}" font-size="9.5" font-weight="700">PC</text>`;
      }
      const ly = n.type === 'router' ? y - 27 : y + 24;
      const iy = n.type === 'router' ? y + 33 : y + 36;
      return `
        ${icon}
        <text x="${x}" y="${ly}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="600">${esc(n.label)}</text>
        ${n.ip ? `<text x="${x}" y="${iy}" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">${esc(n.ip)}</text>` : ''}
      `;
    })
    .join('');

  const cliLines = p.verificationOutput.split('\n').slice(0, 15);
  const cliSvg = cliLines
    .map(
      (line, idx) =>
        `<text x="664" y="${108 + idx * 20}" fill="${line.includes('Reply') || line.includes('Automatic') || line.includes('Successful') ? '#86efac' : line.includes('failed') || line.includes('APIPA') ? '#fda4af' : '#e2e8f0'}" font-size="11.5" font-family="Consolas, monospace">${esc(line.slice(0, 58))}</text>`
    )
    .join('');

  const titleShort = p.title.length > 94 ? p.title.slice(0, 91) + '...' : p.title;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="440" viewBox="0 0 1120 440">
  <rect width="1120" height="440" rx="12" fill="#090d0b"/>
  <!-- Top Header -->
  <rect x="0" y="0" width="1120" height="48" rx="12" fill="#101714"/>
  <rect x="0" y="36" width="1120" height="12" fill="#101714"/>
  <line x1="0" y1="48" x2="1120" y2="48" stroke="#273a32" stroke-width="1"/>
  <rect x="16" y="11" width="94" height="26" rx="6" fill="#059669"/>
  <text x="63" y="28" text-anchor="middle" fill="#ecfdf5" font-size="12" font-weight="700" font-family="system-ui, sans-serif">PRACTICAL ${p.number}</text>
  <text x="124" y="29" fill="#ecfdf5" font-size="13" font-weight="600" font-family="system-ui, sans-serif">${esc(titleShort)}</text>

  <!-- Left: Packet Tracer Logical Workspace -->
  <rect x="16" y="62" width="618" height="362" rx="10" fill="#0c1310" stroke="#273a32"/>
  <text x="30" y="82" fill="#f59e0b" font-size="11" font-weight="700" font-family="system-ui, sans-serif">PACKET TRACER LOGICAL WORKSPACE (GREEN = LINK UP)</text>
  ${linkSvg}
  ${nodeSvg}

  <!-- Right: CLI / Ping Verification Output -->
  <rect x="648" y="62" width="456" height="362" rx="10" fill="#060908" stroke="#273a32"/>
  <rect x="648" y="62" width="456" height="28" rx="10" fill="#18241f"/>
  <circle cx="666" cy="76" r="5" fill="#fb7185"/>
  <circle cx="682" cy="76" r="5" fill="#f59e0b"/>
  <circle cx="698" cy="76" r="5" fill="#10b981"/>
  <text x="716" y="80" fill="#94b3a6" font-size="11" font-weight="600" font-family="Consolas, monospace">Router CLI / PC Command Prompt Output</text>
  ${cliSvg}
</svg>`;

  fs.writeFileSync(path.join(outDir, `p${p.number}.svg`), svg, 'utf8');
}

console.log(`Generated ${PRACTICALS.length} Packet Tracer output preview images in assets/outputs/`);
