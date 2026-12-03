(function (root) {
  const { EXPERIMENTS, mountInteractiveDemo } = root.AILab;

  const navEl = document.getElementById('exp-nav');
  const mainEl = document.getElementById('main-content');
  const searchEl = document.getElementById('exp-search');
  const allBtn = document.getElementById('btn-all-view');
  const printBtn = document.getElementById('btn-print');

  let currentId = EXPERIMENTS[0].id;
  let allView = false;

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderSidebar(filterText = '') {
    const q = filterText.trim().toLowerCase();
    const filtered = EXPERIMENTS.filter(
      (e) =>
        e.shortTitle.toLowerCase().includes(q) ||
        e.title.toLowerCase().includes(q) ||
        e.objective.toLowerCase().includes(q)
    );

    navEl.innerHTML = filtered
      .map(
        (exp) => `
      <button class="nav-item ${!allView && exp.id === currentId ? 'active' : ''}" data-id="${exp.id}">
        <span class="nav-num">${exp.number}</span>
        <span>${exp.shortTitle}</span>
      </button>
    `
      )
      .join('');

    navEl.querySelectorAll('.nav-item').forEach((btn) => {
      btn.onclick = () => {
        allView = false;
        currentId = btn.dataset.id;
        renderSidebar(searchEl.value);
        renderMain();
      };
    });
  }

  function renderExperimentMarkup(exp, includeSimulator = true) {
    return `
    <article class="report-article" id="report-${exp.id}">
      <header class="exp-header">
        <div>
          <div class="exp-kicker">AI Lab Experiment ${exp.number} of ${EXPERIMENTS.length}</div>
          <h2>${exp.title}</h2>
        </div>
      </header>

      <section class="card">
        <h3>Objective</h3>
        <div class="objective-body">${exp.objective}</div>
      </section>

      <section class="card">
        <h3>Theory</h3>
        <div class="theory-body">${exp.theory}</div>
      </section>

      ${includeSimulator
        ? `<section class="card sim-card">
              <h3>Interactive Live Simulator</h3>
              <div id="sim-mount-${exp.id}"></div>
            </section>`
        : ''
      }

      <section class="card">
        <div class="card-title-row">
          <h3>Code (Python 3)</h3>
          <button class="btn copy-btn" data-copy-id="${exp.id}">Copy Code</button>
        </div>
        <pre><code>${escapeHtml(exp.code)}</code></pre>
      </section>

      <section class="card">
        <h3>Output</h3>
        <pre><code>${escapeHtml(exp.sampleOutput)}</code></pre>
      </section>

      <section class="card">
        <h3>Conclusion</h3>
        <p>${exp.conclusion}</p>
      </section>
    </article>
  `;
  }

  function attachCopyHandlers() {
    mainEl.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.onclick = async () => {
        const exp = EXPERIMENTS.find((e) => e.id === btn.dataset.copyId);
        if (!exp) return;
        try {
          await navigator.clipboard.writeText(exp.code);
          btn.textContent = 'Copied!';
          setTimeout(() => (btn.textContent = 'Copy Code'), 1400);
        } catch {
          btn.textContent = 'Copy failed';
        }
      };
    });
  }

  function renderMain() {
    if (allView) {
      mainEl.innerHTML =
        `<div class="exp-header"><div><div class="exp-kicker">Complete Lab Manual</div><h2>All 10 Artificial Intelligence Lab Experiments</h2></div></div>` +
        EXPERIMENTS.map((exp, idx) => renderExperimentMarkup(exp, false) + (idx < EXPERIMENTS.length - 1 ? '<div class="report-divider"></div>' : '')).join('');
      attachCopyHandlers();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const idx = EXPERIMENTS.findIndex((e) => e.id === currentId);
    const exp = EXPERIMENTS[idx] || EXPERIMENTS[0];
    const prev = EXPERIMENTS[idx - 1];
    const next = EXPERIMENTS[idx + 1];

    mainEl.innerHTML =
      renderExperimentMarkup(exp, true) +
      `<div class="nav-pager">
      ${prev ? `<button class="btn" id="pager-prev">← Exp ${prev.number}: ${prev.shortTitle}</button>` : '<span></span>'}
      ${next ? `<button class="btn primary" id="pager-next">Exp ${next.number}: ${next.shortTitle} →</button>` : '<span></span>'}
    </div>`;

    try {
      mountInteractiveDemo(exp.id, document.getElementById(`sim-mount-${exp.id}`));
    } catch (err) {
      const mountEl = document.getElementById(`sim-mount-${exp.id}`);
      if (mountEl) mountEl.innerHTML = `<div class="badge warn">Simulator error: ${escapeHtml(String(err.message || err))}</div>`;
    }
    attachCopyHandlers();

    const prevBtn = document.getElementById('pager-prev');
    const nextBtn = document.getElementById('pager-next');
    if (prevBtn) prevBtn.onclick = () => { currentId = prev.id; renderSidebar(searchEl.value); renderMain(); };
    if (nextBtn) nextBtn.onclick = () => { currentId = next.id; renderSidebar(searchEl.value); renderMain(); };
    window.scrollTo({ top: 0 });
  }

  searchEl.oninput = () => renderSidebar(searchEl.value);
  allBtn.onclick = () => {
    allView = !allView;
    allBtn.textContent = allView ? 'Back to Interactive Mode' : 'All 10 Lab Reports';
    renderSidebar(searchEl.value);
    renderMain();
  };
  printBtn.onclick = () => window.print();

  renderSidebar();
  renderMain();
})(globalThis);

