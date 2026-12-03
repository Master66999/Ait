import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import '../engines/algorithms.js';
import '../data/experiments.js';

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
  runMedicalExpertSystem,
  evaluateFuzzyController,
  EXPERIMENTS,
} = globalThis.AILab;

// Verify all 10 experiments metadata
assert.equal(EXPERIMENTS.length, 10);
for (const exp of EXPERIMENTS) {
  assert.ok(exp.title && exp.objective && exp.theory && exp.code && exp.sampleOutput && exp.conclusion);
}

// 1. Water Jug
const wj = solveWaterJug(4, 3, 2, 'bfs');
assert.equal(wj.found, true);
assert.equal(wj.path.length - 1, 4);

// 2. BFS & DFS Maze + 8-Puzzle
const maze = [
  [0, 0, 1, 0, 0],
  [1, 0, 1, 0, 1],
  [0, 0, 0, 0, 0],
  [0, 1, 1, 1, 0],
  [0, 0, 0, 0, 0],
];
const bfsMaze = solveMazeSearch(maze, [0, 0], [4, 4], 'bfs');
const dfsMaze = solveMazeSearch(maze, [0, 0], [4, 4], 'dfs');
assert.equal(bfsMaze.found, true);
assert.equal(bfsMaze.path.length - 1, 8);
assert.equal(dfsMaze.found, true);

const p8 = solveEightPuzzle([1, 2, 3, 4, 0, 5, 7, 8, 6], 'bfs');
assert.equal(p8.found, true);
assert.equal(p8.steps.length - 1, 2);

// 3. Heuristic Path-Finding
const astarMan = solveHeuristicPath(maze, [0, 0], [4, 4], 'manhattan', 'astar');
const astarEuc = solveHeuristicPath(maze, [0, 0], [4, 4], 'euclidean', 'astar');
assert.equal(astarMan.found, true);
assert.equal(astarMan.cost, 8);
assert.equal(astarEuc.cost, 8);

// 4. N-Queens Forward Checking
const nq = solveNQueens(8, true);
assert.equal(nq.solved, true);
assert.equal(nq.board.length, 8);
assert.equal(new Set(nq.board).size, 8);

// 5. Tic-Tac-Toe Minimax
const tttBoard = ['X', null, null, null, 'O', null, null, null, 'X'];
const ai = getBestMinimaxMove(tttBoard, 'O', 'X');
assert.ok(ai.bestMove >= 0 && ai.bestMove < 9);
assert.equal(ai.bestScore, 0);
assert.equal(checkTicTacToeWinner(['X', 'X', 'X', null, null, null, null, null, null]).winner, 'X');

// 6. Propositional Logic Truth Table & Resolution
const logicTrue = evaluatePropositionalLogic(['A -> B', 'B -> C', 'A'], 'C');
assert.equal(logicTrue.entails, true);
assert.equal(logicTrue.provedByResolution, true);

const logicFalse = evaluatePropositionalLogic(['A -> B', 'B'], 'A');
assert.equal(logicFalse.entails, false);
assert.equal(logicFalse.provedByResolution, false);

// 7. Certainty Factors
const cf = evaluateCertaintyRules([
  { name: 'R1', cfRule: 0.8, cfEvidence: 0.75 },
  { name: 'R2', cfRule: 0.7, cfEvidence: 0.80 },
  { name: 'R3', cfRule: -0.4, cfEvidence: 0.50 },
]);
assert.equal(cf.finalCF, 0.78);

// 8. Bayes' Theorem
const bayes = computeBayes(0.01, 0.99, 0.05);
assert.ok(Math.abs(bayes.posterior - 0.1666667) < 1e-4);

// 9. Rule-Based Expert System
const es = runMedicalExpertSystem(['fever', 'cough', 'loss_of_taste']);
assert.equal(es.primaryDiagnosis.conclusion, 'COVID-19 Suspected');

// 10. Fuzzy Logic Controller
const fz = evaluateFuzzyController(34, 70);
assert.ok(fz.fanSpeed > 60 && fz.fanSpeed < 85);

console.log('ALL 10 AI LAB ENGINES VERIFIED! Fuzzy(34, 70) =', fz.fanSpeed);

// Verify all 10 Python code snippets execute cleanly in Python 3 and match sampleOutput
for (const exp of EXPERIMENTS) {
  const pyOut = execFileSync('python', ['-X', 'utf8', '-c', exp.code], { encoding: 'utf8' })
    .replace(/\r\n/g, '\n')
    .trim();
  const expectedOut = exp.sampleOutput.replace(/\r\n/g, '\n').trim();
  assert.equal(pyOut, expectedOut, `${exp.id} Python output mismatch`);
}
console.log('ALL 10 PYTHON SNIPPETS MATCHED DOCUMENTED SAMPLE OUTPUTS!');


