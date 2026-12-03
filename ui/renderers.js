(function (root) {
const {
  solveWaterJug,
  solveMazeSearch,
  solveEightPuzzle,
  solveHeuristicPath,
  solveNQueens,
  checkTicTacToeWinner,
  getBestMinimaxMove,
  evaluatePropositionalLogic,
  evaluateCertaintyRules,
  computeBayes,
  MEDICAL_RULES,
  runMedicalExpertSystem,
  evaluateFuzzyController,
} = root.AILab;

function mountInteractiveDemo(expId, container) {
  switch (expId) {
    case 'exp1': return renderWaterJug(container);
    case 'exp2': return renderBfsDfs(container);
    case 'exp3': return renderHeuristicPath(container);
    case 'exp4': return renderNQueens(container);
    case 'exp5': return renderTicTacToe(container);
    case 'exp6': return renderLogic(container);
    case 'exp7': return renderCertainty(container);
    case 'exp8': return renderBayes(container);
    case 'exp9': return renderExpertSystem(container);
    case 'exp10': return renderFuzzy(container);
    default: container.innerHTML = '';
  }
}

// 1. Water Jug Simulator
function renderWaterJug(el) {
  el.innerHTML = `
    <div class="sim-controls">
      <label>Jug A (L) <input id="wj-a" type="number" min="1" max="20" value="4"></label>
      <label>Jug B (L) <input id="wj-b" type="number" min="1" max="20" value="3"></label>
      <label>Target (L) <input id="wj-t" type="number" min="0" max="20" value="2"></label>
      <label>Method
        <select id="wj-m">
          <option value="bfs">BFS (Shortest)</option>
          <option value="dfs">DFS</option>
        </select>
      </label>
      <button class="btn primary" id="wj-run">Solve</button>
    </div>
    <div class="sim-split">
      <div class="jugs-stage" id="wj-stage"></div>
      <div class="sim-log" id="wj-log"></div>
    </div>
  `;
  const run = () => {
    const capA = +el.querySelector('#wj-a').value || 4;
    const capB = +el.querySelector('#wj-b').value || 3;
    const target = +el.querySelector('#wj-t').value;
    const method = el.querySelector('#wj-m').value;
    const res = solveWaterJug(capA, capB, target, method);
    const stage = el.querySelector('#wj-stage');
    const log = el.querySelector('#wj-log');

    if (!res.found) {
      stage.innerHTML = `<div class="badge warn">${res.message}</div>`;
      log.textContent = res.message;
      return;
    }

    const last = res.path[res.path.length - 1];
    const renderJugs = (stepIdx) => {
      const s = res.path[stepIdx];
      const pctA = Math.round((s.a / capA) * 100);
      const pctB = Math.round((s.b / capB) * 100);
      stage.innerHTML = `
        <div class="jug-row">
          <div class="jug-box">
            <div class="jug-vessel"><div class="jug-water" style="height:${pctA}%"></div></div>
            <div class="jug-label">Jug A: <strong>${s.a} / ${capA}L</strong></div>
          </div>
          <div class="jug-box">
            <div class="jug-vessel"><div class="jug-water alt" style="height:${pctB}%"></div></div>
            <div class="jug-label">Jug B: <strong>${s.b} / ${capB}L</strong></div>
          </div>
        </div>
        <div class="step-slider-wrap">
          <span class="badge ok">Step ${stepIdx}/${res.path.length - 1}: ${s.action}</span>
          <input id="wj-step" type="range" min="0" max="${res.path.length - 1}" value="${stepIdx}">
        </div>
      `;
      stage.querySelector('#wj-step').oninput = (e) => renderJugs(+e.target.value);
    };
    renderJugs(res.path.length - 1);

    log.textContent =
      res.path.map((p, i) => `Step ${i}: ${p.action.padEnd(20, ' ')} -> (${p.a}, ${p.b})`).join('\n') +
      `\n\n${res.message} (States explored: ${res.explored}, Final: (${last.a}, ${last.b}))`;
  };
  el.querySelector('#wj-run').onclick = run;
  run();
}

// 2. BFS & DFS Maze + 8-Puzzle
function renderBfsDfs(el) {
  let grid = [
    [0, 0, 1, 0, 0, 0],
    [1, 0, 1, 0, 1, 0],
    [0, 0, 0, 0, 1, 0],
    [0, 1, 1, 0, 0, 0],
    [0, 0, 0, 1, 1, 0],
    [1, 1, 0, 0, 0, 0],
  ];
  let mode = 'maze';

  el.innerHTML = `
    <div class="sim-controls">
      <label>Puzzle
        <select id="bd-puzzle">
          <option value="maze">Maze Navigation (Click cells to toggle walls)</option>
          <option value="8puzzle">8-Puzzle Solver</option>
        </select>
      </label>
      <label>Algorithm
        <select id="bd-method">
          <option value="bfs">BFS (Queue)</option>
          <option value="dfs">DFS (Stack)</option>
        </select>
      </label>
      <button class="btn primary" id="bd-run">Run Search</button>
      <button class="btn" id="bd-reset">Reset</button>
    </div>
    <div class="sim-split">
      <div id="bd-visual"></div>
      <div class="sim-log" id="bd-log"></div>
    </div>
  `;

  const vis = el.querySelector('#bd-visual');
  const log = el.querySelector('#bd-log');

  const run = () => {
    mode = el.querySelector('#bd-puzzle').value;
    const method = el.querySelector('#bd-method').value;

    if (mode === 'maze') {
      const start = [0, 0];
      const goal = [5, 5];
      const res = solveMazeSearch(grid, start, goal, method);
      const pathSet = new Set(res.path.map(([r, c]) => `${r},${c}`));
      const expSet = new Set(res.exploredOrder.map(([r, c]) => `${r},${c}`));

      vis.innerHTML = `<div class="grid-board" style="grid-template-columns:repeat(6, 38px)">
        ${grid.map((row, r) => row.map((cell, c) => {
          const k = `${r},${c}`;
          let cls = 'grid-cell';
          let txt = '';
          if (r === 0 && c === 0) { cls += ' start'; txt = 'S'; }
          else if (r === 5 && c === 5) { cls += ' goal'; txt = 'G'; }
          else if (cell === 1) cls += ' wall';
          else if (pathSet.has(k)) cls += ' path';
          else if (expSet.has(k)) cls += ' explored';
          return `<button class="${cls}" data-r="${r}" data-c="${c}">${txt}</button>`;
        }).join('')).join('')}
      </div>`;

      vis.querySelectorAll('.grid-cell').forEach((btn) => {
        btn.onclick = () => {
          const r = +btn.dataset.r, c = +btn.dataset.c;
          if ((r === 0 && c === 0) || (r === 5 && c === 5)) return;
          grid[r][c] = grid[r][c] ? 0 : 1;
          run();
        };
      });

      log.textContent = res.found
        ? `${method.toUpperCase()} Found Path!\nPath Length: ${res.path.length - 1} steps\nNodes Explored: ${res.exploredOrder.length}\nPath: ${res.path.map(([r, c]) => `(${r},${c})`).join(' -> ')}`
        : `${method.toUpperCase()}: No path found! Nodes Explored: ${res.exploredOrder.length}`;
    } else {
      const startBoard = [1, 2, 3, 4, 0, 5, 7, 8, 6];
      const res = solveEightPuzzle(startBoard, method, 6000);
      if (res.found) {
        const renderStep = (idx) => {
          const st = res.steps[idx];
          vis.innerHTML = `
            <div class="puzzle-board">
              ${st.board.map((v) => `<div class="puzzle-tile ${v === 0 ? 'empty' : ''}">${v || ''}</div>`).join('')}
            </div>
            <div class="step-slider-wrap">
              <span class="badge ok">Step ${idx}/${res.steps.length - 1}: ${st.move}</span>
              <input id="p8-step" type="range" min="0" max="${res.steps.length - 1}" value="${idx}">
            </div>`;
          vis.querySelector('#p8-step').oninput = (e) => renderStep(+e.target.value);
        };
        renderStep(res.steps.length - 1);
        log.textContent = `${method.toUpperCase()} Solved 8-Puzzle!\nMoves: ${res.steps.length - 1}\nStates Explored: ${res.explored}\nSequence: ${res.steps.slice(1).map((s) => s.move).join(' -> ')}`;
      } else {
        vis.innerHTML = `<div class="badge warn">${res.message}</div>`;
        log.textContent = `DFS hit node cap (${res.explored} states) without reaching goal. Try BFS for shortest-path 8-Puzzle solution!`;
      }
    }
  };

  el.querySelector('#bd-run').onclick = run;
  el.querySelector('#bd-puzzle').onchange = run;
  el.querySelector('#bd-method').onchange = run;
  el.querySelector('#bd-reset').onclick = () => {
    grid = [
      [0, 0, 1, 0, 0, 0],
      [1, 0, 1, 0, 1, 0],
      [0, 0, 0, 0, 1, 0],
      [0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0],
      [1, 1, 0, 0, 0, 0],
    ];
    run();
  };
  run();
}

// 3. Heuristic Path-Finding
function renderHeuristicPath(el) {
  let grid = [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 1, 0, 1, 0],
    [0, 1, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0],
  ];
  el.innerHTML = `
    <div class="sim-controls">
      <label>Algorithm
        <select id="hp-algo">
          <option value="astar">A* Search f=g+h</option>
          <option value="greedy">Greedy Best-First f=h</option>
        </select>
      </label>
      <label>Heuristic
        <select id="hp-heur">
          <option value="manhattan">Manhattan (|dx|+|dy|)</option>
          <option value="euclidean">Euclidean (√dx²+dy²)</option>
        </select>
      </label>
      <button class="btn primary" id="hp-run">Find Optimal Path</button>
      <button class="btn" id="hp-clear">Clear Walls</button>
    </div>
    <div class="sim-split">
      <div id="hp-board"></div>
      <div class="sim-log" id="hp-log"></div>
    </div>
  `;
  const run = () => {
    const algo = el.querySelector('#hp-algo').value;
    const heur = el.querySelector('#hp-heur').value;
    const res = solveHeuristicPath(grid, [0, 0], [5, 6], heur, algo);
    const pathSet = new Set(res.path.map(([r, c]) => `${r},${c}`));
    const expMap = new Map(res.exploredOrder.map((e) => [`${e.pos[0]},${e.pos[1]}`, e]));

    const boardEl = el.querySelector('#hp-board');
    boardEl.innerHTML = `<div class="grid-board" style="grid-template-columns:repeat(7, 40px)">
      ${grid.map((row, r) => row.map((cell, c) => {
        const k = `${r},${c}`;
        let cls = 'grid-cell';
        let txt = '';
        if (r === 0 && c === 0) { cls += ' start'; txt = 'S'; }
        else if (r === 5 && c === 6) { cls += ' goal'; txt = 'G'; }
        else if (cell === 1) cls += ' wall';
        else if (pathSet.has(k)) { cls += ' path'; txt = expMap.get(k)?.f ?? ''; }
        else if (expMap.has(k)) { cls += ' explored'; txt = expMap.get(k)?.f ?? ''; }
        return `<button class="${cls}" data-r="${r}" data-c="${c}" title="Click to toggle wall">${txt}</button>`;
      }).join('')).join('')}
    </div>`;

    boardEl.querySelectorAll('.grid-cell').forEach((btn) => {
      btn.onclick = () => {
        const r = +btn.dataset.r, c = +btn.dataset.c;
        if ((r === 0 && c === 0) || (r === 5 && c === 6)) return;
        grid[r][c] = grid[r][c] ? 0 : 1;
        run();
      };
    });

    el.querySelector('#hp-log').textContent = res.found
      ? `Algorithm: ${algo.toUpperCase()} | Heuristic: ${heur}\nOptimal Path Cost: ${res.cost}\nNodes Expanded: ${res.exploredOrder.length}\nPath: ${res.path.map(([r, c]) => `(${r},${c})`).join(' -> ')}`
      : `No path reachable! Nodes Expanded: ${res.exploredOrder.length}`;
  };

  el.querySelector('#hp-run').onclick = run;
  el.querySelector('#hp-algo').onchange = run;
  el.querySelector('#hp-heur').onchange = run;
  el.querySelector('#hp-clear').onclick = () => {
    grid = grid.map((r) => r.map(() => 0));
    run();
  };
  run();
}

// 4. N-Queens Backtracking + Forward Checking
function renderNQueens(el) {
  el.innerHTML = `
    <div class="sim-controls">
      <label>Board Size (N) <input id="nq-n" type="number" min="4" max="10" value="8"></label>
      <label class="checkbox-label"><input id="nq-fc" type="checkbox" checked> Enable Forward Checking</label>
      <button class="btn primary" id="nq-run">Solve N-Queens</button>
    </div>
    <div class="sim-split">
      <div id="nq-board"></div>
      <div class="sim-log" id="nq-log"></div>
    </div>
  `;
  const run = () => {
    const n = Math.max(4, Math.min(10, +el.querySelector('#nq-n').value || 8));
    const fc = el.querySelector('#nq-fc').checked;
    const res = solveNQueens(n, fc);
    const plain = solveNQueens(n, false);

    el.querySelector('#nq-board').innerHTML = `
      <div class="chess-board" style="grid-template-columns:repeat(${n}, ${n > 8 ? 32 : 38}px)">
        ${Array.from({ length: n }, (_, r) =>
          Array.from({ length: n }, (_, c) => {
            const dark = (r + c) % 2 === 1;
            const hasQ = res.board[r] === c;
            return `<div class="chess-cell ${dark ? 'dark' : 'light'} ${hasQ ? 'queen' : ''}">${hasQ ? '♛' : ''}</div>`;
          }).join('')
        ).join('')}
      </div>
    `;

    el.querySelector('#nq-log').textContent =
      `N = ${n} | Mode: ${fc ? 'Backtracking + Forward Checking' : 'Standard Backtracking'}\n` +
      `Solved: ${res.solved}\nQueen Positions (row->col): [${res.board.join(', ')}]\n` +
      `Backtracks: ${res.backtracks} (vs Standard BT: ${plain.backtracks})\n` +
      `Constraint Checks: ${res.checks} (vs Standard BT: ${plain.checks})\n\n` +
      `Trace (first steps):\n${res.trace.slice(0, 14).join('\n')}`;
  };
  el.querySelector('#nq-run').onclick = run;
  el.querySelector('#nq-fc').onchange = run;
  run();
}

// 5. Tic-Tac-Toe Minimax
function renderTicTacToe(el) {
  let board = Array(9).fill(null);
  let lastInfo = 'Your turn! You are X, Minimax AI is O.';

  el.innerHTML = `
    <div class="sim-controls">
      <button class="btn primary" id="ttt-reset">New Game</button>
      <button class="btn" id="ttt-ai-first">Let AI Start (O)</button>
      <span class="badge ok" id="ttt-status">Your turn (X)</span>
    </div>
    <div class="sim-split">
      <div class="ttt-board" id="ttt-board"></div>
      <div class="sim-log" id="ttt-log"></div>
    </div>
  `;

  const render = () => {
    const win = checkTicTacToeWinner(board);
    const winSet = new Set(win?.line || []);
    const status = el.querySelector('#ttt-status');
    if (win) {
      status.textContent = win.winner === 'DRAW' ? 'Game Draw!' : `${win.winner} Wins!`;
    } else {
      status.textContent = 'Your turn (X)';
    }

    el.querySelector('#ttt-board').innerHTML = board.map((cell, i) => `
      <button class="ttt-cell ${winSet.has(i) ? 'win' : ''} ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''}" data-i="${i}">
        ${cell || ''}
      </button>
    `).join('');

    el.querySelector('#ttt-log').textContent = lastInfo;

    el.querySelectorAll('.ttt-cell').forEach((btn) => {
      btn.onclick = () => {
        const idx = +btn.dataset.i;
        if (board[idx] || checkTicTacToeWinner(board)) return;
        board[idx] = 'X';
        if (!checkTicTacToeWinner(board)) {
          const ai = getBestMinimaxMove(board, 'O', 'X');
          if (ai.bestMove !== -1) board[ai.bestMove] = 'O';
          lastInfo =
            `AI chose cell #${ai.bestMove} (Minimax Score: ${ai.bestScore})\n` +
            `Game Tree Nodes Evaluated: ${ai.nodesEvaluated}\n` +
            `Candidate Move Scores:\n` +
            Object.entries(ai.moveScores).map(([c, s]) => `  Cell ${c}: score ${s}`).join('\n');
        } else {
          lastInfo = 'Game finished! Minimax AI played optimally.';
        }
        render();
      };
    });
  };

  el.querySelector('#ttt-reset').onclick = () => {
    board = Array(9).fill(null);
    lastInfo = 'New game started. Click any square to place X.';
    render();
  };
  el.querySelector('#ttt-ai-first').onclick = () => {
    board = Array(9).fill(null);
    const ai = getBestMinimaxMove(board, 'O', 'X');
    board[ai.bestMove] = 'O';
    lastInfo = `AI opened at cell #${ai.bestMove} (Score: ${ai.bestScore}, Nodes: ${ai.nodesEvaluated})`;
    render();
  };
  render();
}

// 6. Propositional Logic: Truth Table & Resolution
function renderLogic(el) {
  el.innerHTML = `
    <div class="sim-controls">
      <label>Preset
        <select id="lg-preset">
          <option value="mp">Chain Rule: A->B, B->C, A |= C</option>
          <option value="or">Disjunctive Syllogism: A|B, ~A |= B</option>
          <option value="fail">Non-Entailment: A->B, B |= A</option>
        </select>
      </label>
      <button class="btn primary" id="lg-run">Evaluate KB & Resolve</button>
    </div>
    <div class="logic-inputs">
      <div>
        <label>Knowledge Base (one sentence per line, use !/~, &, |, ->, <->)</label>
        <textarea id="lg-kb" rows="3">A -> B
B -> C
A</textarea>
      </div>
      <div>
        <label>Query (α)</label>
        <input id="lg-q" type="text" value="C">
      </div>
    </div>
    <div class="sim-split" style="margin-top:12px">
      <div id="lg-table" class="table-scroll"></div>
      <div class="sim-log" id="lg-log"></div>
    </div>
  `;

  const presets = {
    mp: { kb: 'A -> B\nB -> C\nA', q: 'C' },
    or: { kb: 'A | B\n~A', q: 'B' },
    fail: { kb: 'A -> B\nB', q: 'A' },
  };
  el.querySelector('#lg-preset').onchange = (e) => {
    const p = presets[e.target.value];
    el.querySelector('#lg-kb').value = p.kb;
    el.querySelector('#lg-q').value = p.q;
    run();
  };

  const run = () => {
    try {
      const kbLines = el.querySelector('#lg-kb').value.split('\n');
      const query = el.querySelector('#lg-q').value;
      const res = evaluatePropositionalLogic(kbLines, query);

      el.querySelector('#lg-table').innerHTML = `
        <table class="tt-table">
          <thead>
            <tr>${res.vars.map((v) => `<th>${v}</th>`).join('')}<th>KB</th><th>Query</th></tr>
          </thead>
          <tbody>
            ${res.rows.map((r) => `
              <tr class="${r.kbVal ? 'kb-true' : ''}">
                ${res.vars.map((v) => `<td>${r.env[v] ? 'T' : 'F'}</td>`).join('')}
                <td><strong>${r.kbVal ? 'T' : 'F'}</strong></td>
                <td><strong>${r.qVal ? 'T' : 'F'}</strong></td>
              </tr>`).join('')}
          </tbody>
        </table>
      `;

      el.querySelector('#lg-log').textContent =
        `Truth Table Entailment (KB |= ${query}): ${res.entails ? 'TRUE (Entailed)' : 'FALSE (Counterexample exists)'}\n` +
        `Models where KB is True: ${res.kbModels}\n\n` +
        `--- Resolution Refutation (KB ∧ ¬Query) ---\n` +
        `CNF Clauses:\n  ${res.initialClauses.map((c) => `{${c.join(', ')}}`).join('\n  ')}\n\n` +
        `Resolution Steps:\n  ${res.resolutionSteps.length ? res.resolutionSteps.join('\n  ') : 'No contradiction derived.'}\n\n` +
        `Result: ${res.provedByResolution ? 'PROVED (Empty Clause □ derived)' : 'NOT ENTAILED'}`;
    } catch (err) {
      el.querySelector('#lg-log').textContent = `Parse Error: ${err.message}`;
    }
  };
  el.querySelector('#lg-run').onclick = run;
  run();
}

// 7. Certainty Factors
function renderCertainty(el) {
  el.innerHTML = `
    <div class="sim-controls">
      <label>Rule 1 CF <input id="cf-r1" type="number" step="0.05" min="-1" max="1" value="0.8"></label>
      <label>Evid 1 CF <input id="cf-e1" type="number" step="0.05" min="0" max="1" value="0.75"></label>
      <label>Rule 2 CF <input id="cf-r2" type="number" step="0.05" min="-1" max="1" value="0.7"></label>
      <label>Evid 2 CF <input id="cf-e2" type="number" step="0.05" min="0" max="1" value="0.8"></label>
      <label>Rule 3 CF <input id="cf-r3" type="number" step="0.05" min="-1" max="1" value="-0.4"></label>
      <label>Evid 3 CF <input id="cf-e3" type="number" step="0.05" min="0" max="1" value="0.5"></label>
      <button class="btn primary" id="cf-run">Calculate CF</button>
    </div>
    <div class="sim-log" id="cf-log"></div>
  `;
  const run = () => {
    const rules = [
      { name: 'Rule 1 (Primary Symptom)', cfRule: +el.querySelector('#cf-r1').value, cfEvidence: +el.querySelector('#cf-e1').value },
      { name: 'Rule 2 (Secondary Symptom)', cfRule: +el.querySelector('#cf-r2').value, cfEvidence: +el.querySelector('#cf-e2').value },
      { name: 'Rule 3 (Counter-Indicator)', cfRule: +el.querySelector('#cf-r3').value, cfEvidence: +el.querySelector('#cf-e3').value },
    ];
    const res = evaluateCertaintyRules(rules);
    el.querySelector('#cf-log').textContent =
      res.steps.map((s) => `${s.rule}\n  Effective CF = ${s.effective} -> Running Combined CF = ${s.combined}`).join('\n\n') +
      `\n\nFinal Hypothesis Certainty Factor: ${res.finalCF} (${res.finalCF > 0.5 ? 'Strong Support' : res.finalCF > 0 ? 'Weak Support' : 'Disbelief'})`;
  };
  el.querySelector('#cf-run').onclick = run;
  el.querySelectorAll('input').forEach((inp) => (inp.oninput = run));
  run();
}

// 8. Bayes' Theorem
function renderBayes(el) {
  el.innerHTML = `
    <div class="sim-controls">
      <label>Prior P(H) <input id="by-p" type="number" step="0.01" min="0.001" max="0.999" value="0.01"></label>
      <label>Likelihood P(E|H) <input id="by-tp" type="number" step="0.01" min="0" max="1" value="0.99"></label>
      <label>False Pos P(E|¬H) <input id="by-fp" type="number" step="0.01" min="0" max="1" value="0.05"></label>
      <button class="btn primary" id="by-run">Compute Posterior</button>
    </div>
    <div class="sim-split">
      <div id="by-bars"></div>
      <div class="sim-log" id="by-log"></div>
    </div>
  `;
  const run = () => {
    const p = +el.querySelector('#by-p').value;
    const tp = +el.querySelector('#by-tp').value;
    const fp = +el.querySelector('#by-fp').value;
    const res = computeBayes(p, tp, fp);
    const pct = (res.posterior * 100).toFixed(2);
    el.querySelector('#by-bars').innerHTML = `
      <div class="metric-card">
        <div class="metric-label">Posterior P(H | E)</div>
        <div class="metric-val">${pct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
      <div class="metric-card">
        <div class="metric-label">Prior P(H) vs Marginal P(E)</div>
        <div class="metric-sub">Prior: ${(res.priorH * 100).toFixed(2)}% | Evidence P(E): ${(res.evidenceProb * 100).toFixed(2)}%</div>
      </div>
    `;
    el.querySelector('#by-log').textContent =
      `P(H)       = ${res.priorH.toFixed(4)}\n` +
      `P(¬H)      = ${res.priorNotH.toFixed(4)}\n` +
      `P(E | H)   = ${tp.toFixed(4)}\n` +
      `P(E | ¬H)  = ${fp.toFixed(4)}\n` +
      `P(E)       = ${res.evidenceProb.toFixed(5)}\n` +
      `P(H | E)   = ${res.posterior.toFixed(5)} (${pct}%)\n` +
      `P(¬H | E)  = ${res.posteriorNotH.toFixed(5)}`;
  };
  el.querySelector('#by-run').onclick = run;
  el.querySelectorAll('input').forEach((inp) => (inp.oninput = run));
  run();
}

// 9. Rule-Based Medical Expert System
function renderExpertSystem(el) {
  const symptoms = [
    ['fever', 'Fever'],
    ['cough', 'Cough'],
    ['fatigue', 'Fatigue'],
    ['sore_throat', 'Sore Throat'],
    ['runny_nose', 'Runny Nose'],
    ['headache', 'Headache'],
    ['loss_of_taste', 'Loss of Taste/Smell'],
    ['rash', 'Skin Rash'],
    ['body_ache', 'Body Ache'],
    ['shortness_of_breath', 'Shortness of Breath'],
  ];
  const selected = new Set(['fever', 'cough', 'loss_of_taste']);

  el.innerHTML = `
    <div class="symptom-grid" id="es-syms">
      ${symptoms.map(([id, label]) => `
        <label class="sym-chip ${selected.has(id) ? 'active' : ''}">
          <input type="checkbox" value="${id}" ${selected.has(id) ? 'checked' : ''}> ${label}
        </label>
      `).join('')}
    </div>
    <div class="sim-log" id="es-log" style="margin-top:12px"></div>
  `;

  const run = () => {
    const res = runMedicalExpertSystem([...selected]);
    const log = el.querySelector('#es-log');
    if (res.firedRules.length === 0) {
      log.textContent = `Working Memory Facts: [${res.facts.join(', ') || 'none'}]\nNo diagnostic rules matched (select at least 2 symptoms).`;
      return;
    }
    log.textContent =
      `Working Memory: [${res.facts.join(', ')}]\n` +
      `Primary Inference: ${res.primaryDiagnosis.conclusion} (${res.primaryDiagnosis.confidence}% match, Severity: ${res.primaryDiagnosis.severity})\n` +
      `Recommendation: ${res.primaryDiagnosis.advice}\n\n` +
      `--- Fired Rules Trace (${MEDICAL_RULES.length} rules evaluated) ---\n` +
      res.firedRules.map((r) => `[${r.id}] ${r.matchType} (${r.confidence}%) -> ${r.conclusion}\n     Matched: [${r.matched.join(', ')}]`).join('\n');
  };

  el.querySelectorAll('#es-syms input').forEach((cb) => {
    cb.onchange = () => {
      if (cb.checked) selected.add(cb.value);
      else selected.delete(cb.value);
      cb.parentElement.classList.toggle('active', cb.checked);
      run();
    };
  });
  run();
}

// 10. Fuzzy Logic Controller
function renderFuzzy(el) {
  el.innerHTML = `
    <div class="sim-controls">
      <label style="flex:1">Temperature: <strong id="fz-t-val">34°C</strong>
        <input id="fz-t" type="range" min="0" max="50" value="34">
      </label>
      <label style="flex:1">Humidity: <strong id="fz-h-val">70%</strong>
        <input id="fz-h" type="range" min="0" max="100" value="70">
      </label>
    </div>
    <div class="sim-split">
      <div id="fz-chart"></div>
      <div class="sim-log" id="fz-log"></div>
    </div>
  `;

  const run = () => {
    const temp = +el.querySelector('#fz-t').value;
    const hum = +el.querySelector('#fz-h').value;
    el.querySelector('#fz-t-val').textContent = `${temp}°C`;
    el.querySelector('#fz-h-val').textContent = `${hum}%`;

    const res = evaluateFuzzyController(temp, hum);
    const pts = res.curve.map((p) => `${p.z * 3},${100 - p.agg * 80}`).join(' ');
    const areaPts = `0,100 ${pts} 300,100`;
    const cx = res.fanSpeed * 3;

    el.querySelector('#fz-chart').innerHTML = `
      <div class="metric-card">
        <div class="metric-label">Crisp Fan Speed (Centroid Defuzzification)</div>
        <div class="metric-val">${res.fanSpeed}%</div>
      </div>
      <svg viewBox="0 0 300 115" class="fuzzy-svg">
        <polygon points="${areaPts}" fill="rgba(16, 185, 129, 0.32)" stroke="#10b981" stroke-width="2"/>
        <line x1="${cx}" y1="10" x2="${cx}" y2="105" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4"/>
        <text x="${Math.min(245, Math.max(5, cx + 4))}" y="18" fill="#f59e0b" font-size="10">z*=${res.fanSpeed}%</text>
        <line x1="0" y1="100" x2="300" y2="100" stroke="#273a32" stroke-width="1"/>
        <text x="2" y="113" fill="#94b3a6" font-size="9">0% (Slow)</text>
        <text x="125" y="113" fill="#94b3a6" font-size="9">50% (Mod)</text>
        <text x="255" y="113" fill="#94b3a6" font-size="9">100% (Fast)</text>
      </svg>
    `;

    el.querySelector('#fz-log').textContent =
      `Fuzzification:\n` +
      `  Temp (${temp}°C): Cold=${res.tempMF.Cold.toFixed(2)}, Warm=${res.tempMF.Warm.toFixed(2)}, Hot=${res.tempMF.Hot.toFixed(2)}\n` +
      `  Hum  (${hum}%):  Low=${res.humMF.Low.toFixed(2)}, Medium=${res.humMF.Medium.toFixed(2)}, High=${res.humMF.High.toFixed(2)}\n\n` +
      `Active Fuzzy Rules:\n` +
      res.rules.map((r) => `  [${r.strength.toFixed(2)}] ${r.name}`).join('\n') +
      `\n\nOutput Aggregation: Slow=${res.outStrengths.Slow.toFixed(2)}, Mod=${res.outStrengths.Moderate.toFixed(2)}, Fast=${res.outStrengths.Fast.toFixed(2)}\n` +
      `Defuzzified Fan Speed = ${res.fanSpeed}%`;
  };

  el.querySelector('#fz-t').oninput = run;
  el.querySelector('#fz-h').oninput = run;
  run();
}

root.AILab = Object.assign(root.AILab || {}, { mountInteractiveDemo });
})(globalThis);

