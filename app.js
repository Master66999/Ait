// Main controller for Computer Networks Lab Studio (25 Cisco Packet Tracer Practicals)
(function (root) {
const { PRACTICALS, mountLabSimulator } = root.NetLab;

const navEl = document.getElementById('exp-nav');
const mainEl = document.getElementById('main-content');
const searchEl = document.getElementById('exp-search');
const catEl = document.getElementById('exp-category');
const allBtn = document.getElementById('btn-all-view');
const printBtn = document.getElementById('btn-print');

let currentId = PRACTICALS[0].id;
let allView = false;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderSidebar() {
  const q = (searchEl.value || '').trim().toLowerCase();
  const cat = catEl.value || 'ALL';

  const filtered = PRACTICALS.filter((p) => {
    const matchCat = cat === 'ALL' || p.category === cat;
    const matchQ =
      !q ||
      String(p.number) === q ||
      p.shortTitle.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  navEl.innerHTML = filtered
    .map(
      (p) => `
      <button class="nav-item ${!allView && p.id === currentId ? 'active' : ''}" data-id="${p.id}">
        <span class="nav-num">${p.number}</span>
        <span>${p.shortTitle}</span>
      </button>
    `
    )
    .join('');

  navEl.querySelectorAll('.nav-item').forEach((btn) => {
    btn.onclick = () => {
      allView = false;
      allBtn.textContent = 'All 25 Lab Reports';
      currentId = btn.dataset.id;
      renderSidebar();
      renderMain();
    };
  });
}

function renderAddressingTable(rows) {
  return `
    <div class="table-scroll">
      <table class="tt-table">
        <thead>
          <tr><th>Device</th><th>Interface</th><th>IPv4 Address</th><th>Subnet Mask</th><th>Default Gateway</th></tr>
        </thead>
        <tbody>
          ${rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderPracticalMarkup(p, includeSimulator = true) {
  return `
    <article class="report-article" id="report-${p.id}">
      <header class="exp-header">
        <div>
          <div class="exp-kicker">Computer Networks Lab • Practical ${p.number} of ${PRACTICALS.length} • ${escapeHtml(p.category)}</div>
          <h2>${escapeHtml(p.title)}</h2>
        </div>
      </header>

      <section class="card">
        <h3>Objectives</h3>
        <div class="objective-body">${p.objectives}</div>
      </section>

      <section class="card">
        <h3>Apparatus &amp; Software Required</h3>
        <p>${escapeHtml(p.apparatus)}</p>
      </section>

      <section class="card">
        <h3>Theory</h3>
        <div class="theory-body">${p.theory}</div>
      </section>

      ${
        p.procedure
          ? `<section class="card">
              <h3>Step-by-Step Packet Tracer Procedure</h3>
              <div class="theory-body">${p.procedure}</div>
            </section>`
          : ''
      }

      <section class="card">
        <h3>IP Addressing Table</h3>
        ${renderAddressingTable(p.addressingTable)}
      </section>

      ${
        includeSimulator
          ? `<section class="card sim-card">
              <h3>Interactive Network Simulator (Topology, Ping, Routing &amp; CLI)</h3>
              <div id="sim-mount-${p.id}"></div>
            </section>`
          : ''
      }

      <section class="card">
        <div class="card-title-row">
          <h3>Cisco IOS Configuration Commands</h3>
          <button class="btn copy-btn" data-copy-id="${p.id}">Copy CLI</button>
        </div>
        <pre><code>${escapeHtml(p.iosConfig)}</code></pre>
      </section>

      <section class="card">
        <h3>Verification &amp; CLI Output</h3>
        <pre><code>${escapeHtml(p.verificationOutput)}</code></pre>
      </section>

      <section class="card">
        <div class="card-title-row">
          <h3>Expected Output Preview (Packet Tracer Snapshot)</h3>
          <div class="img-actions">
            <a class="btn" href="${p.outputImage}" target="_blank" rel="noopener">Open Image</a>
            <button class="btn copy-img-btn" data-img-path="${p.outputImage}">Copy Image Link</button>
            <button class="btn primary dl-png-btn" data-img-path="${p.outputImage}" data-img-name="practical-${p.number}-output.png">Download PNG</button>
          </div>
        </div>
        <div class="output-img-wrap">
          <img src="${p.outputImage}" alt="Practical ${p.number} Packet Tracer Output Preview" class="output-preview-img" loading="lazy">
        </div>
        <div class="img-link-bar">
          <span>Online Image Link:</span>
          <a href="https://raw.githubusercontent.com/Master66999/Ait/main/${p.outputImage}" target="_blank" rel="noopener">https://raw.githubusercontent.com/Master66999/Ait/main/${p.outputImage}</a>
        </div>
      </section>

      <section class="card">
        <h3>Conclusion</h3>
        <p>${escapeHtml(p.conclusion)}</p>
      </section>
    </article>
  `;
}

function attachCopyHandlers() {
  mainEl.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.onclick = async () => {
      const p = PRACTICALS.find((item) => item.id === btn.dataset.copyId);
      if (!p) return;
      try {
        await navigator.clipboard.writeText(p.iosConfig);
        btn.textContent = 'Copied!';
        setTimeout(() => (btn.textContent = 'Copy CLI'), 1400);
      } catch {
        btn.textContent = 'Copy failed';
      }
    };
  });

  mainEl.querySelectorAll('.copy-img-btn').forEach((btn) => {
    btn.onclick = async () => {
      const fullUrl = new URL(btn.dataset.imgPath, window.location.href).href;
      try {
        await navigator.clipboard.writeText(fullUrl);
        btn.textContent = 'Link Copied!';
        setTimeout(() => (btn.textContent = 'Copy Image Link'), 1400);
      } catch {
        btn.textContent = 'Copy failed';
      }
    };
  });

  mainEl.querySelectorAll('.dl-png-btn').forEach((btn) => {
    btn.onclick = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 1120;
        canvas.height = img.naturalHeight || 440;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/png');
        a.download = btn.dataset.imgName;
        a.click();
      };
      img.src = btn.dataset.imgPath;
    };
  });
}

function renderMain() {
  if (allView) {
    mainEl.innerHTML =
      `<div class="exp-header"><div><div class="exp-kicker">Complete Lab Manual</div><h2>All 25 Computer Networks &amp; Cisco Packet Tracer Practicals</h2></div></div>` +
      PRACTICALS.map((p, idx) => renderPracticalMarkup(p, false) + (idx < PRACTICALS.length - 1 ? '<div class="report-divider"></div>' : '')).join('');
    attachCopyHandlers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const idx = PRACTICALS.findIndex((p) => p.id === currentId);
  const p = PRACTICALS[idx] || PRACTICALS[0];
  const prev = PRACTICALS[idx - 1];
  const next = PRACTICALS[idx + 1];

  mainEl.innerHTML =
    renderPracticalMarkup(p, true) +
    `<div class="nav-pager">
      ${prev ? `<button class="btn" id="pager-prev">← Practical ${prev.number}: ${prev.shortTitle}</button>` : '<span></span>'}
      ${next ? `<button class="btn primary" id="pager-next">Practical ${next.number}: ${next.shortTitle} →</button>` : '<span></span>'}
    </div>`;

  try {
    mountLabSimulator(p, document.getElementById(`sim-mount-${p.id}`));
  } catch (err) {
    const mountEl = document.getElementById(`sim-mount-${p.id}`);
    if (mountEl) mountEl.innerHTML = `<div class="badge warn">Simulator error: ${escapeHtml(String(err.message || err))}</div>`;
  }

  attachCopyHandlers();

  const prevBtn = document.getElementById('pager-prev');
  const nextBtn = document.getElementById('pager-next');
  if (prevBtn) prevBtn.onclick = () => { currentId = prev.id; renderSidebar(); renderMain(); };
  if (nextBtn) nextBtn.onclick = () => { currentId = next.id; renderSidebar(); renderMain(); };
  window.scrollTo({ top: 0 });
}

searchEl.oninput = renderSidebar;
catEl.onchange = renderSidebar;
allBtn.onclick = () => {
  allView = !allView;
  allBtn.textContent = allView ? 'Back to Interactive Mode' : 'All 25 Lab Reports';
  renderSidebar();
  renderMain();
};
printBtn.onclick = () => window.print();

renderSidebar();
renderMain();
})(globalThis);
