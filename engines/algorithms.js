// Pure algorithm implementations for all 10 AI Lab Experiments.
// Usable in browser classic scripts (file:// and http://) and Node.js tests.
(function (root) {

// 1. Water Jug Problem (BFS / DFS State Space Search)
function solveWaterJug(capA = 4, capB = 3, target = 2, method = 'bfs') {
  if (target > Math.max(capA, capB) || target < 0) {
    return { found: false, path: [], explored: 0, message: 'Target impossible for given capacities.' };
  }
  const start = [0, 0];
  const key = (a, b) => `${a},${b}`;
  const visited = new Set([key(0, 0)]);
  const queue = [{ state: start, path: [{ a: 0, b: 0, action: 'Initial State' }] }];
  let explored = 0;

  while (queue.length > 0) {
    const current = method === 'bfs' ? queue.shift() : queue.pop();
    const [a, b] = current.state;
    explored++;

    if (a === target || b === target) {
      return { found: true, path: current.path, explored, message: `Goal (${target}L) reached in ${current.path.length - 1} steps.` };
    }

    const pourAB = Math.min(a, capB - b);
    const pourBA = Math.min(b, capA - a);
    const nextStates = [
      { next: [capA, b], action: `Fill Jug A (${capA}L)` },
      { next: [a, capB], action: `Fill Jug B (${capB}L)` },
      { next: [0, b], action: 'Empty Jug A' },
      { next: [a, 0], action: 'Empty Jug B' },
      { next: [a - pourAB, b + pourAB], action: `Pour A -> B (${pourAB}L)` },
      { next: [a + pourBA, b - pourBA], action: `Pour B -> A (${pourBA}L)` },
    ];

    for (const { next, action } of nextStates) {
      const k = key(next[0], next[1]);
      if (!visited.has(k)) {
        visited.add(k);
        queue.push({
          state: next,
          path: [...current.path, { a: next[0], b: next[1], action }],
        });
      }
    }
  }
  return { found: false, path: [], explored, message: 'No solution exists for these capacities.' };
}

// 2. BFS & DFS Maze & 8-Puzzle Solver
function solveMazeSearch(grid, start, goal, method = 'bfs') {
  const rows = grid.length;
  const cols = grid[0].length;
  const key = (r, c) => `${r},${c}`;
  const visited = new Set([key(start[0], start[1])]);
  const frontier = [{ pos: start, path: [start] }];
  const exploredOrder = [];
  const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];

  while (frontier.length > 0) {
    const curr = method === 'bfs' ? frontier.shift() : frontier.pop();
    const [r, c] = curr.pos;
    exploredOrder.push([r, c]);

    if (r === goal[0] && c === goal[1]) {
      return { found: true, path: curr.path, exploredOrder };
    }

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 0) {
        const k = key(nr, nc);
        if (!visited.has(k)) {
          visited.add(k);
          frontier.push({ pos: [nr, nc], path: [...curr.path, [nr, nc]] });
        }
      }
    }
  }
  return { found: false, path: [], exploredOrder };
}

function solveEightPuzzle(initialBoard, method = 'bfs', maxNodes = 8000) {
  const goalStr = '1,2,3,4,5,6,7,8,0';
  const startStr = initialBoard.join(',');
  if (startStr === goalStr) return { found: true, steps: [{ board: initialBoard, move: 'Goal' }], explored: 1 };

  const visited = new Set([startStr]);
  const frontier = [{ board: initialBoard, steps: [{ board: initialBoard, move: 'Start' }] }];
  let explored = 0;

  while (frontier.length > 0 && explored < maxNodes) {
    const curr = method === 'bfs' ? frontier.shift() : frontier.pop();
    explored++;
    const idx = curr.board.indexOf(0);
    const r = Math.floor(idx / 3);
    const c = idx % 3;
    const moves = [
      { dr: -1, dc: 0, name: 'Up' },
      { dr: 1, dc: 0, name: 'Down' },
      { dr: 0, dc: -1, name: 'Left' },
      { dr: 0, dc: 1, name: 'Right' },
    ];

    for (const { dr, dc, name } of moves) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) {
        const nIdx = nr * 3 + nc;
        const nextBoard = [...curr.board];
        [nextBoard[idx], nextBoard[nIdx]] = [nextBoard[nIdx], nextBoard[idx]];
        const s = nextBoard.join(',');
        if (!visited.has(s)) {
          const nextSteps = [...curr.steps, { board: nextBoard, move: name }];
          if (s === goalStr) return { found: true, steps: nextSteps, explored };
          visited.add(s);
          frontier.push({ board: nextBoard, steps: nextSteps });
        }
      }
    }
  }
  return { found: false, steps: [], explored, message: `Stopped after ${explored} states.` };
}

// 3. Heuristic Path-Finding (A* and Greedy Best-First with Manhattan or Euclidean)
function solveHeuristicPath(grid, start, goal, heuristicType = 'manhattan', algorithm = 'astar') {
  const rows = grid.length;
  const cols = grid[0].length;
  const h = (r, c) => {
    const dr = Math.abs(r - goal[0]);
    const dc = Math.abs(c - goal[1]);
    return heuristicType === 'manhattan' ? dr + dc : Math.hypot(dr, dc);
  };
  const key = (r, c) => `${r},${c}`;
  const open = [{ pos: start, g: 0, h: h(start[0], start[1]), f: h(start[0], start[1]), path: [start] }];
  const bestG = new Map([[key(start[0], start[1]), 0]]);
  const closed = new Set();
  const exploredOrder = [];
  const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];

  while (open.length > 0) {
    open.sort((a, b) => a.f - b.f || a.h - b.h);
    const curr = open.shift();
    const [r, c] = curr.pos;
    const ck = key(r, c);
    if (closed.has(ck)) continue;
    closed.add(ck);
    exploredOrder.push({ pos: [r, c], g: curr.g, h: Number(curr.h.toFixed(2)), f: Number(curr.f.toFixed(2)) });

    if (r === goal[0] && c === goal[1]) {
      return { found: true, path: curr.path, cost: curr.g, exploredOrder };
    }

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 0) {
        const nk = key(nr, nc);
        if (closed.has(nk)) continue;
        const ng = curr.g + 1;
        if (!bestG.has(nk) || ng < bestG.get(nk)) {
          bestG.set(nk, ng);
          const nh = h(nr, nc);
          const nf = algorithm === 'astar' ? ng + nh : nh;
          open.push({ pos: [nr, nc], g: ng, h: nh, f: nf, path: [...curr.path, [nr, nc]] });
        }
      }
    }
  }
  return { found: false, path: [], cost: Infinity, exploredOrder };
}

// 4. N-Queens with Backtracking & Forward Checking
function solveNQueens(n = 4, useForwardChecking = true) {
  const board = Array(n).fill(-1);
  let backtracks = 0;
  let checks = 0;
  const trace = [];

  // domains[row] = Set of valid columns
  const initDomains = () => Array.from({ length: n }, () => new Set(Array.from({ length: n }, (_, i) => i)));

  function isSafe(row, col) {
    for (let r = 0; r < row; r++) {
      checks++;
      if (board[r] === col || Math.abs(board[r] - col) === Math.abs(r - row)) return false;
    }
    return true;
  }

  function backtrack(row, domains) {
    if (row === n) return true;
    const candidates = useForwardChecking ? [...domains[row]] : Array.from({ length: n }, (_, i) => i);

    for (const col of candidates) {
      if (!useForwardChecking && !isSafe(row, col)) continue;
      board[row] = col;
      trace.push(`Place Q at (${row}, ${col})`);

      if (useForwardChecking) {
        const nextDomains = domains.map((d) => new Set(d));
        let wipeout = false;
        for (let r = row + 1; r < n; r++) {
          checks++;
          nextDomains[r].delete(col);
          nextDomains[r].delete(col + (r - row));
          nextDomains[r].delete(col - (r - row));
          if (nextDomains[r].size === 0) {
            wipeout = true;
            trace.push(`Forward check wipeout at row ${r} after (${row}, ${col})`);
            break;
          }
        }
        if (!wipeout && backtrack(row + 1, nextDomains)) return true;
      } else {
        if (backtrack(row + 1, domains)) return true;
      }

      board[row] = -1;
      backtracks++;
      trace.push(`Backtrack from (${row}, ${col})`);
    }
    return false;
  }

  const solved = backtrack(0, initDomains());
  return { solved, board: [...board], backtracks, checks, trace: trace.slice(0, 60) };
}

// 5. Tic-Tac-Toe Minimax
function checkTicTacToeWinner(b) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (const [a, c, d] of lines) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return { winner: b[a], line: [a, c, d] };
  }
  if (b.every((cell) => cell !== null)) return { winner: 'DRAW', line: [] };
  return null;
}

function getBestMinimaxMove(board, aiPlayer = 'O', humanPlayer = 'X') {
  let nodesEvaluated = 0;

  function minimax(b, depth, isMax) {
    nodesEvaluated++;
    const res = checkTicTacToeWinner(b);
    if (res) {
      if (res.winner === aiPlayer) return 10 - depth;
      if (res.winner === humanPlayer) return depth - 10;
      return 0;
    }

    if (isMax) {
      let best = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (!b[i]) {
          b[i] = aiPlayer;
          best = Math.max(best, minimax(b, depth + 1, false));
          b[i] = null;
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < 9; i++) {
        if (!b[i]) {
          b[i] = humanPlayer;
          best = Math.min(best, minimax(b, depth + 1, true));
          b[i] = null;
        }
      }
      return best;
    }
  }

  let bestScore = -Infinity;
  let bestMove = -1;
  const moveScores = {};
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = aiPlayer;
      const score = minimax(board, 0, false);
      board[i] = null;
      moveScores[i] = score;
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }
  return { bestMove, bestScore, moveScores, nodesEvaluated };
}

// 6. Propositional Logic: Truth Table & Resolution Method
function tokenizeLogic(expr) {
  return expr
    .replace(/<->/g, '↔')
    .replace(/->/g, '→')
    .replace(/&&|&|\^/g, '∧')
    .replace(/\|\||\||v/g, '∨')
    .replace(/!|~/g, '¬')
    .match(/[A-Za-z][A-Za-z0-9_]*|[()¬∧∨→↔]/g) || [];
}

function parseLogic(expr) {
  const tokens = tokenizeLogic(expr);
  let idx = 0;
  const peek = () => tokens[idx];
  const consume = () => tokens[idx++];

  function parseIff() {
    let left = parseImp();
    while (peek() === '↔') {
      consume();
      left = { op: '↔', left, right: parseImp() };
    }
    return left;
  }
  function parseImp() {
    let left = parseOr();
    if (peek() === '→') {
      consume();
      return { op: '→', left, right: parseImp() };
    }
    return left;
  }
  function parseOr() {
    let left = parseAnd();
    while (peek() === '∨') {
      consume();
      left = { op: '∨', left, right: parseAnd() };
    }
    return left;
  }
  function parseAnd() {
    let left = parseNot();
    while (peek() === '∧') {
      consume();
      left = { op: '∧', left, right: parseNot() };
    }
    return left;
  }
  function parseNot() {
    if (peek() === '¬') {
      consume();
      return { op: '¬', child: parseNot() };
    }
    if (peek() === '(') {
      consume();
      const inner = parseIff();
      if (peek() === ')') consume();
      return inner;
    }
    const sym = consume();
    if (!sym) throw new Error(`Unexpected end of expression: "${expr}"`);
    return { op: 'VAR', name: sym };
  }
  const ast = parseIff();
  if (idx < tokens.length) throw new Error(`Unexpected token "${tokens[idx]}" in "${expr}"`);
  return ast;
}

function evalAst(node, env) {
  switch (node.op) {
    case 'VAR': return Boolean(env[node.name]);
    case '¬': return !evalAst(node.child, env);
    case '∧': return evalAst(node.left, env) && evalAst(node.right, env);
    case '∨': return evalAst(node.left, env) || evalAst(node.right, env);
    case '→': return !evalAst(node.left, env) || evalAst(node.right, env);
    case '↔': return evalAst(node.left, env) === evalAst(node.right, env);
    default: return false;
  }
}

function collectVars(node, set) {
  if (node.op === 'VAR') set.add(node.name);
  else if (node.op === '¬') collectVars(node.child, set);
  else { collectVars(node.left, set); collectVars(node.right, set); }
}

function toCnfClauses(ast) {
  // Eliminate <-> and ->
  function elimImp(n) {
    if (n.op === 'VAR') return n;
    if (n.op === '¬') return { op: '¬', child: elimImp(n.child) };
    const l = elimImp(n.left);
    const r = elimImp(n.right);
    if (n.op === '→') return { op: '∨', left: { op: '¬', child: l }, right: r };
    if (n.op === '↔') {
      return {
        op: '∧',
        left: { op: '∨', left: { op: '¬', child: l }, right: r },
        right: { op: '∨', left: { op: '¬', child: r }, right: l },
      };
    }
    return { op: n.op, left: l, right: r };
  }
  // Push negation inward (NNF)
  function nnf(n) {
    if (n.op === 'VAR') return n;
    if (n.op === '¬') {
      const c = n.child;
      if (c.op === 'VAR') return n;
      if (c.op === '¬') return nnf(c.child);
      if (c.op === '∧') return { op: '∨', left: nnf({ op: '¬', child: c.left }), right: nnf({ op: '¬', child: c.right }) };
      if (c.op === '∨') return { op: '∧', left: nnf({ op: '¬', child: c.left }), right: nnf({ op: '¬', child: c.right }) };
    }
    return { op: n.op, left: nnf(n.left), right: nnf(n.right) };
  }
  // Distribute OR over AND
  function distribute(n) {
    if (n.op === 'VAR' || n.op === '¬') return n;
    const l = distribute(n.left);
    const r = distribute(n.right);
    if (n.op === '∧') return { op: '∧', left: l, right: r };
    if (n.op === '∨') {
      if (l.op === '∧') return { op: '∧', left: distribute({ op: '∨', left: l.left, right: r }), right: distribute({ op: '∨', left: l.right, right: r }) };
      if (r.op === '∧') return { op: '∧', left: distribute({ op: '∨', left: l, right: r.left }), right: distribute({ op: '∨', left: l, right: r.right }) };
      return { op: '∨', left: l, right: r };
    }
    return n;
  }
  function extractClauses(n, out = []) {
    if (n.op === '∧') { extractClauses(n.left, out); extractClauses(n.right, out); }
    else {
      const lits = new Set();
      const collectLits = (x) => {
        if (x.op === '∨') { collectLits(x.left); collectLits(x.right); }
        else if (x.op === '¬') lits.add(`~${x.child.name}`);
        else lits.add(x.name);
      };
      collectLits(n);
      // Drop tautology clauses (containing P and ~P)
      const isTaut = [...lits].some((lit) => !lit.startsWith('~') && lits.has(`~${lit}`));
      if (!isTaut) out.push([...lits].sort());
    }
    return out;
  }
  return extractClauses(distribute(nnf(elimImp(ast))));
}

function evaluatePropositionalLogic(kbLines, queryLine) {
  const kbAsts = kbLines.filter((s) => s.trim()).map(parseLogic);
  const queryAst = parseLogic(queryLine);
  const varSet = new Set();
  kbAsts.forEach((a) => collectVars(a, varSet));
  collectVars(queryAst, varSet);
  const vars = [...varSet].sort();

  // Truth table
  const rows = [];
  let entails = true;
  let kbModels = 0;
  const total = 1 << vars.length;
  for (let mask = 0; mask < total; mask++) {
    const env = {};
    vars.forEach((v, i) => { env[v] = Boolean((mask >> (vars.length - 1 - i)) & 1); });
    const kbVal = kbAsts.every((a) => evalAst(a, env));
    const qVal = evalAst(queryAst, env);
    if (kbVal) {
      kbModels++;
      if (!qVal) entails = false;
    }
    rows.push({ env, kbVal, qVal });
  }

  // Resolution on KB & ~Query
  const negatedQuery = { op: '¬', child: queryAst };
  const initialClauses = [];
  kbAsts.forEach((a) => initialClauses.push(...toCnfClauses(a)));
  initialClauses.push(...toCnfClauses(negatedQuery));

  const clauseKey = (c) => c.join(' ∨ ') || '□ (Empty Clause)';
  const seen = new Set(initialClauses.map(clauseKey));
  const clauses = initialClauses.map((c) => ({ lits: c, source: 'Initial (KB ∧ ¬Query)' }));
  const resolutionSteps = [];
  let provedByResolution = false;

  outer: for (let i = 0; i < clauses.length && clauses.length < 150; i++) {
    for (let j = 0; j < i; j++) {
      const c1 = clauses[i].lits;
      const c2 = clauses[j].lits;
      for (const lit of c1) {
        const comp = lit.startsWith('~') ? lit.slice(1) : `~${lit}`;
        if (c2.includes(comp)) {
          const resolvent = [...new Set([...c1.filter((x) => x !== lit), ...c2.filter((x) => x !== comp)])].sort();
          const isTaut = resolvent.some((x) => !x.startsWith('~') && resolvent.includes(`~${x}`));
          if (isTaut) continue;
          const rk = clauseKey(resolvent);
          if (resolvent.length === 0) {
            resolutionSteps.push(`Resolve {${c1.join(', ')}} & {${c2.join(', ')}} on ${lit} => □ (Empty Clause)`);
            provedByResolution = true;
            break outer;
          }
          if (!seen.has(rk)) {
            seen.add(rk);
            clauses.push({ lits: resolvent, source: `Resolved ${i} & ${j}` });
            resolutionSteps.push(`Resolve {${c1.join(', ')}} & {${c2.join(', ')}} on ${lit} => {${resolvent.join(', ')}}`);
          }
        }
      }
    }
  }

  return { vars, rows, entails, kbModels, initialClauses, resolutionSteps, provedByResolution };
}

// 7. Certainty Factors (MYCIN Model)
function combineCertaintyFactors(cf1, cf2) {
  if (cf1 >= 0 && cf2 >= 0) return cf1 + cf2 * (1 - cf1);
  if (cf1 <= 0 && cf2 <= 0) return cf1 + cf2 * (1 + cf1);
  const denom = 1 - Math.min(Math.abs(cf1), Math.abs(cf2));
  return denom === 0 ? 0 : (cf1 + cf2) / denom;
}

function evaluateCertaintyRules(rules) {
  // Each rule: { name, cfEvidence, cfRule }
  const steps = [];
  let combined = null;
  for (const r of rules) {
    const effective = r.cfRule * Math.max(0, r.cfEvidence);
    if (combined === null) {
      combined = effective;
      steps.push({ rule: r.name, effective: Number(effective.toFixed(4)), combined: Number(combined.toFixed(4)) });
    } else {
      combined = combineCertaintyFactors(combined, effective);
      steps.push({ rule: r.name, effective: Number(effective.toFixed(4)), combined: Number(combined.toFixed(4)) });
    }
  }
  return { finalCF: Number((combined ?? 0).toFixed(4)), steps };
}

// 8. Bayes' Theorem
function computeBayes(priorH, likelihoodEGivenH, likelihoodEGivenNotH) {
  const priorNotH = 1 - priorH;
  const evidenceProb = likelihoodEGivenH * priorH + likelihoodEGivenNotH * priorNotH;
  const posterior = evidenceProb === 0 ? 0 : (likelihoodEGivenH * priorH) / evidenceProb;
  return {
    priorH,
    priorNotH,
    evidenceProb,
    posterior,
    posteriorNotH: 1 - posterior,
  };
}

// 9. IF-THEN Rule-Based Expert System (Medical Diagnosis)
const MEDICAL_RULES = [
  { id: 'R1', conditions: ['fever', 'cough', 'fatigue'], conclusion: 'Influenza (Flu)', advice: 'Rest, hydration, antiviral evaluation if severe.', severity: 'Moderate' },
  { id: 'R2', conditions: ['fever', 'cough', 'loss_of_taste'], conclusion: 'COVID-19 Suspected', advice: 'Isolate, take rapid antigen/PCR test, monitor SpO2.', severity: 'High' },
  { id: 'R3', conditions: ['sore_throat', 'runny_nose'], conclusion: 'Common Cold', advice: 'Warm fluids, saline gargles, symptomatic OTC care.', severity: 'Low' },
  { id: 'R4', conditions: ['fever', 'sore_throat', 'headache'], conclusion: 'Strep / Bacterial Pharyngitis', advice: 'Consult physician for throat swab & antibiotics.', severity: 'Moderate' },
  { id: 'R5', conditions: ['fever', 'rash', 'body_ache'], conclusion: 'Viral Exanthem / Dengue Screening', advice: 'Seek clinical evaluation and platelet check.', severity: 'High' },
  { id: 'R6', conditions: ['shortness_of_breath', 'fever', 'cough'], conclusion: 'Lower Respiratory Infection', advice: 'Urgent medical examination & chest assessment.', severity: 'Critical' },
  { id: 'R7', conditions: ['headache', 'fatigue'], conclusion: 'Tension / Dehydration Fatigue', advice: 'Hydrate, rest eyes, monitor if persistent.', severity: 'Low' },
];

function runMedicalExpertSystem(selectedSymptoms) {
  const factSet = new Set(selectedSymptoms);
  const firedRules = [];
  for (const rule of MEDICAL_RULES) {
    const matched = rule.conditions.filter((c) => factSet.has(c));
    const coverage = matched.length / rule.conditions.length;
    if (matched.length === rule.conditions.length) {
      firedRules.push({ ...rule, matchType: 'Exact Match', confidence: 100, matched });
    } else if (coverage >= 0.5 && matched.length > 0) {
      firedRules.push({ ...rule, matchType: 'Partial Match', confidence: Math.round(coverage * 100), matched });
    }
  }
  firedRules.sort((a, b) => b.confidence - a.confidence);
  return {
    facts: [...factSet],
    firedRules,
    primaryDiagnosis: firedRules.find((r) => r.confidence === 100) || firedRules[0] || null,
  };
}

// 10. Fuzzy Logic Controller (Temperature & Humidity -> Fan Speed)
function triMF(x, a, b, c) {
  if (x <= a || x >= c) return 0;
  if (x === b) return 1;
  return x < b ? (x - a) / (b - a) : (c - x) / (c - b);
}

function trapMF(x, a, b, c, d) {
  if (x <= a || x >= d) return 0;
  if (x >= b && x <= c) return 1;
  return x < b ? (x - a) / (b - a) : (d - x) / (d - c);
}

function evaluateFuzzyController(temp = 30, humidity = 60) {
  const tempMF = {
    Cold: trapMF(temp, -10, 0, 15, 22),
    Warm: triMF(temp, 18, 27, 36),
    Hot: trapMF(temp, 30, 38, 50, 60),
  };
  const humMF = {
    Low: trapMF(humidity, -10, 0, 25, 45),
    Medium: triMF(humidity, 30, 55, 80),
    High: trapMF(humidity, 65, 85, 100, 110),
  };

  // Fuzzy rules (Mamdani min-inference)
  const rules = [
    { name: 'IF Temp is Cold AND Hum is Low THEN Fan is Slow', out: 'Slow', strength: Math.min(tempMF.Cold, humMF.Low) },
    { name: 'IF Temp is Cold AND Hum is Medium THEN Fan is Slow', out: 'Slow', strength: Math.min(tempMF.Cold, humMF.Medium) },
    { name: 'IF Temp is Cold AND Hum is High THEN Fan is Moderate', out: 'Moderate', strength: Math.min(tempMF.Cold, humMF.High) },
    { name: 'IF Temp is Warm AND Hum is Low THEN Fan is Slow', out: 'Slow', strength: Math.min(tempMF.Warm, humMF.Low) },
    { name: 'IF Temp is Warm AND Hum is Medium THEN Fan is Moderate', out: 'Moderate', strength: Math.min(tempMF.Warm, humMF.Medium) },
    { name: 'IF Temp is Warm AND Hum is High THEN Fan is Fast', out: 'Fast', strength: Math.min(tempMF.Warm, humMF.High) },
    { name: 'IF Temp is Hot AND Hum is Low THEN Fan is Moderate', out: 'Moderate', strength: Math.min(tempMF.Hot, humMF.Low) },
    { name: 'IF Temp is Hot AND Hum is Medium THEN Fan is Fast', out: 'Fast', strength: Math.min(tempMF.Hot, humMF.Medium) },
    { name: 'IF Temp is Hot AND Hum is High THEN Fan is Fast', out: 'Fast', strength: Math.min(tempMF.Hot, humMF.High) },
  ];

  const outStrengths = {
    Slow: Math.max(...rules.filter((r) => r.out === 'Slow').map((r) => r.strength)),
    Moderate: Math.max(...rules.filter((r) => r.out === 'Moderate').map((r) => r.strength)),
    Fast: Math.max(...rules.filter((r) => r.out === 'Fast').map((r) => r.strength)),
  };

  // Centroid defuzzification over 0..100
  let num = 0;
  let den = 0;
  const curve = [];
  for (let z = 0; z <= 100; z += 1) {
    const muSlow = Math.min(outStrengths.Slow, trapMF(z, -10, 0, 25, 45));
    const muMod = Math.min(outStrengths.Moderate, triMF(z, 25, 50, 75));
    const muFast = Math.min(outStrengths.Fast, trapMF(z, 55, 75, 100, 110));
    const agg = Math.max(muSlow, muMod, muFast);
    curve.push({ z, agg });
    num += z * agg;
    den += agg;
  }

  const fanSpeed = den === 0 ? 0 : Number((num / den).toFixed(2));
  return {
    tempMF,
    humMF,
    rules: rules.filter((r) => r.strength > 0),
    outStrengths,
    fanSpeed,
    curve,
  };
}

root.AILab = Object.assign(root.AILab || {}, {
  solveWaterJug,
  solveMazeSearch,
  solveEightPuzzle,
  solveHeuristicPath,
  solveNQueens,
  checkTicTacToeWinner,
  getBestMinimaxMove,
  evaluatePropositionalLogic,
  combineCertaintyFactors,
  evaluateCertaintyRules,
  computeBayes,
  MEDICAL_RULES,
  runMedicalExpertSystem,
  evaluateFuzzyController,
});
})(globalThis);

