// Structured content for all 10 AI Lab Experiments:
// Title, Objective, Theory, Code (Python 3), Sample Output, and Conclusion.
(function (root) {

const EXPERIMENTS = [
  {
    id: 'exp1',
    number: 1,
    shortTitle: 'Water Jug Problem',
    title: 'Experiment 1: Implementation of Water Jug Problem using State Space Search',
    objective:
      'To model the classic Water Jug Problem as a state-space search problem and find a valid sequence of actions (fill, empty, pour) to measure a target volume using Breadth-First Search (BFS) and Depth-First Search (DFS).',
    theory: `
      <p>The <strong>Water Jug Problem</strong> is a classic state-space search problem in Artificial Intelligence. Given two jugs of capacities <code>A</code> and <code>B</code> liters with no measuring markings, the objective is to measure an exact target quantity <code>T</code> liters in either jug.</p>
      <ul>
        <li><strong>State Representation:</strong> An ordered pair <code>(x, y)</code> where <code>x ∈ [0, A]</code> is water in Jug A and <code>y ∈ [0, B]</code> is water in Jug B.</li>
        <li><strong>Initial State:</strong> <code>(0, 0)</code>; <strong>Goal State:</strong> <code>(T, y)</code> or <code>(x, T)</code>.</li>
        <li><strong>Production Rules (Operators):</strong> Fill Jug A, Fill Jug B, Empty Jug A, Empty Jug B, Pour A → B until B is full or A is empty, and Pour B → A.</li>
        <li><strong>Solvability Condition (Bézout's Identity):</strong> A solution exists if and only if <code>T ≤ max(A, B)</code> and <code>T % gcd(A, B) == 0</code>.</li>
        <li><strong>Search Strategy:</strong> BFS explores level-by-level using a FIFO queue and guarantees the <em>shortest sequence of steps</em>, whereas DFS uses a LIFO stack and finds a feasible path with lower memory overhead.</li>
      </ul>
    `,
    code: `from collections import deque

def water_jug_bfs(cap_a, cap_b, target):
    visited = set([(0, 0)])
    queue = deque([((0, 0), [("Initial State", (0, 0))])])

    while queue:
        (a, b), path = queue.popleft()
        if a == target or b == target:
            return path

        pour_ab = min(a, cap_b - b)
        pour_ba = min(b, cap_a - a)
        transitions = [
            ("Fill Jug A", (cap_a, b)),
            ("Fill Jug B", (a, cap_b)),
            ("Empty Jug A", (0, b)),
            ("Empty Jug B", (a, 0)),
            ("Pour A -> B", (a - pour_ab, b + pour_ab)),
            ("Pour B -> A", (a + pour_ba, b - pour_ba)),
        ]

        for action, nxt in transitions:
            if nxt not in visited:
                visited.add(nxt)
                queue.append((nxt, path + [(action, nxt)]))
    return None

if __name__ == "__main__":
    solution = water_jug_bfs(4, 3, 2)
    for step, (action, state) in enumerate(solution):
        print(f"Step {step}: {action:14s} -> State {state}")`,
    sampleOutput: `Step 0: Initial State  -> State (0, 0)
Step 1: Fill Jug B     -> State (0, 3)
Step 2: Pour B -> A    -> State (3, 0)
Step 3: Fill Jug B     -> State (3, 3)
Step 4: Pour B -> A    -> State (4, 2)`,
    conclusion:
      'The Water Jug Problem was successfully modeled as a finite state-space graph and solved using BFS/DFS. BFS consistently produced the optimal minimum-step transition path while avoiding cycles through a visited state set.',
  },
  {
    id: 'exp2',
    number: 2,
    shortTitle: 'BFS & DFS Puzzles',
    title: 'Experiment 2: Breadth-First and Depth-First Search for Solving Puzzles (Maze & 8-Puzzle)',
    objective:
      'To implement uninformed search strategies—Breadth-First Search (BFS) and Depth-First Search (DFS)—to solve grid maze navigation and the 8-Puzzle problem, and compare their completeness, optimality, and exploration behavior.',
    theory: `
      <p><strong>Uninformed (Blind) Search</strong> strategies explore the search tree without domain-specific cost estimates beyond the problem definition.</p>
      <ul>
        <li><strong>Breadth-First Search (BFS):</strong> Expands the shallowest unexpanded node first using a <strong>Queue (FIFO)</strong>. It is <em>complete</em> and <em>optimal</em> for uniform step costs, with time and space complexity <code>O(b^d)</code>.</li>
        <li><strong>Depth-First Search (DFS):</strong> Expands the deepest unexpanded node first using a <strong>Stack (LIFO)</strong> or recursion. It requires linear memory <code>O(b·m)</code>, is <em>not optimal</em>, and needs cycle detection on graphs.</li>
        <li><strong>Applications:</strong> In <em>Maze Navigation</em>, BFS always finds the shortest grid path, while DFS follows corridors deeply before backtracking. In the <em>8-Puzzle</em>, states represent 3×3 tile permutations with up to 4 blank-tile moves.</li>
      </ul>
    `,
    code: `from collections import deque

def search_maze(grid, start, goal, method="bfs"):
    rows, cols = len(grid), len(grid[0])
    frontier = deque([(start, [start])])
    visited = {start}
    dirs = [(-1, 0), (0, 1), (1, 0), (0, -1)]

    while frontier:
        curr, path = frontier.popleft() if method == "bfs" else frontier.pop()
        if curr == goal:
            return path, len(visited)

        for dr, dc in dirs:
            nr, nc = curr[0] + dr, curr[1] + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:
                if (nr, nc) not in visited:
                    visited.add((nr, nc))
                    frontier.append(((nr, nc), path + [(nr, nc)]))
    return None, len(visited)

maze = [
    [0, 0, 1, 0, 0],
    [1, 0, 1, 0, 1],
    [0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0],
]
for m in ("bfs", "dfs"):
    path, visited_cnt = search_maze(maze, (0, 0), (4, 4), m)
    print(f"{m.upper()}: Path length = {len(path)-1}, Explored = {visited_cnt}, Path = {path}")`,
    sampleOutput: `BFS: Path length = 8, Explored = 17, Path = [(0, 0), (0, 1), (1, 1), (2, 1), (2, 2), (2, 3), (2, 4), (3, 4), (4, 4)]
DFS: Path length = 10, Explored = 12, Path = [(0, 0), (0, 1), (1, 1), (2, 1), (2, 0), (3, 0), (4, 0), (4, 1), (4, 2), (4, 3), (4, 4)]`,
    conclusion:
      'BFS and DFS were implemented and tested on puzzle and maze domains. BFS guaranteed the shortest path at the cost of higher frontier memory, whereas DFS explored deeply with fewer nodes in favorable branches but produced suboptimal paths.',
  },
  {
    id: 'exp3',
    number: 3,
    shortTitle: 'Heuristic Path-Finding',
    title: 'Experiment 3: Heuristic Path-Finding using Manhattan and Euclidean Distances (A* & Greedy)',
    objective:
      'To implement informed heuristic path-finding using A* and Greedy Best-First Search with Manhattan and Euclidean heuristic functions, and analyze optimal path cost and node expansion efficiency.',
    theory: `
      <p><strong>Informed Search</strong> uses a heuristic function <code>h(n)</code> estimating the remaining cost from node <code>n</code> to the goal to guide expansion toward promising states.</p>
      <ul>
        <li><strong>Evaluation Functions:</strong>
          <br>Greedy Best-First Search: <code>f(n) = h(n)</code> (fast, not guaranteed optimal).
          <br>A* Search: <code>f(n) = g(n) + h(n)</code>, where <code>g(n)</code> is exact path cost from start.</li>
        <li><strong>Manhattan Distance (L₁):</strong> <code>h(n) = |x₁ − x₂| + |y₁ − y₂|</code> — admissible and consistent for 4-directional grid movement.</li>
        <li><strong>Euclidean Distance (L₂):</strong> <code>h(n) = √((x₁ − x₂)² + (y₁ − y₂)²)</code> — admissible straight-line distance.</li>
        <li><strong>Admissibility:</strong> When <code>h(n) ≤ h*(n)</code> never overestimates true cost, A* is guaranteed to return an optimal path.</li>
      </ul>
    `,
    code: `import heapq, math

def heuristic(a, b, kind="manhattan"):
    dx, dy = abs(a[0] - b[0]), abs(a[1] - b[1])
    return dx + dy if kind == "manhattan" else math.hypot(dx, dy)

def astar(grid, start, goal, h_type="manhattan"):
    rows, cols = len(grid), len(grid[0])
    pq = [(heuristic(start, goal, h_type), 0, start, [start])]
    best_g = {start: 0}
    explored = 0

    while pq:
        f, g, curr, path = heapq.heappop(pq)
        explored += 1
        if curr == goal:
            return path, g, explored

        for dr, dc in [(-1,0), (0,1), (1,0), (0,-1)]:
            nr, nc = curr[0] + dr, curr[1] + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:
                ng = g + 1
                if ng < best_g.get((nr, nc), float("inf")):
                    best_g[(nr, nc)] = ng
                    nf = ng + heuristic((nr, nc), goal, h_type)
                    heapq.heappush(pq, (nf, ng, (nr, nc), path + [(nr, nc)]))
    return None, float("inf"), explored

grid = [[0,0,0,0,0],[0,1,1,1,0],[0,0,0,1,0],[0,1,0,0,0],[0,0,0,0,0]]
for h in ("manhattan", "euclidean"):
    p, cost, exp = astar(grid, (0, 0), (4, 4), h)
    print(f"A* ({h}): Cost={cost}, Nodes Explored={exp}")`,
    sampleOutput: `A* (manhattan): Cost=8, Nodes Explored=20
A* (euclidean): Cost=8, Nodes Explored=20`,
    conclusion:
      'Informed search with admissible heuristics significantly reduced node expansions compared to blind search. A* with Manhattan distance yielded the optimal cost path with fewer expanded nodes on 4-connected grids.',
  },
  {
    id: 'exp4',
    number: 4,
    shortTitle: 'N-Queens (Forward Checking)',
    title: 'Experiment 4: Solving N-Queens Problem using Backtracking with Forward Checking',
    objective:
      'To formulate the N-Queens problem as a Constraint Satisfaction Problem (CSP) and solve it using Backtracking augmented with Forward Checking to prune inconsistent domains early.',
    theory: `
      <p>A <strong>Constraint Satisfaction Problem (CSP)</strong> is defined by variables <code>X</code>, domains <code>D</code>, and constraints <code>C</code>. In <strong>N-Queens</strong>, we place <code>N</code> queens on an <code>N×N</code> chessboard such that no two queens share a row, column, or diagonal.</p>
      <ul>
        <li><strong>Formulation:</strong> Variable <code>Q_i</code> denotes the column of the queen in row <code>i</code>, with domain <code>{0, 1, ..., N−1}</code>.</li>
        <li><strong>Constraints:</strong> For all <code>i ≠ j</code>: <code>Q_i ≠ Q_j</code> and <code>|Q_i − Q_j| ≠ |i − j|</code>.</li>
        <li><strong>Forward Checking:</strong> Whenever <code>Q_i = c</code> is assigned, Forward Checking immediately removes attacked columns and diagonals from the domains of all unassigned future rows <code>j &gt; i</code>. If any future domain becomes empty (domain wipeout), the algorithm backtracks immediately without exploring futile subtrees.</li>
      </ul>
    `,
    code: `def solve_n_queens_fc(n):
    board = [-1] * n
    domains = [set(range(n)) for _ in range(n)]
    backtracks = 0

    def backtrack(row, dom):
        nonlocal backtracks
        if row == n:
            return True
        for col in sorted(dom[row]):
            board[row] = col
            new_dom = [set(d) for d in dom]
            wipeout = False
            for r in range(row + 1, n):
                new_dom[r].discard(col)
                new_dom[r].discard(col + (r - row))
                new_dom[r].discard(col - (r - row))
                if not new_dom[r]:
                    wipeout = True
                    break
            if not wipeout and backtrack(row + 1, new_dom):
                return True
            board[row] = -1
            backtracks += 1
        return False

    solved = backtrack(0, domains)
    return solved, board, backtracks

solved, board, bt = solve_n_queens_fc(8)
print(f"Solved: {solved}, Backtracks: {bt}, Queen Columns: {board}")`,
    sampleOutput: `Solved: True, Backtracks: 80, Queen Columns: [0, 4, 7, 5, 2, 6, 1, 3]`,
    conclusion:
      'Backtracking with Forward Checking effectively pruned invalid future assignments upon conflict detection, drastically lowering backtracks and constraint checks compared to naive chronological backtracking.',
  },
  {
    id: 'exp5',
    number: 5,
    shortTitle: 'Tic-Tac-Toe (Minimax)',
    title: 'Experiment 5: Two-Player Adversarial Game (Tic-Tac-Toe) using Minimax Algorithm',
    objective:
      'To design and implement an optimal adversarial agent for Tic-Tac-Toe using the Minimax decision algorithm.',
    theory: `
      <p>The <strong>Minimax Algorithm</strong> is a recursive adversarial search technique for deterministic, zero-sum, perfect-information two-player games.</p>
      <ul>
        <li><strong>MAX Player (AI):</strong> Aims to maximize the utility value of terminal states.</li>
        <li><strong>MIN Player (Opponent):</strong> Aims to minimize MAX's utility value.</li>
        <li><strong>Utility Function:</strong> <code>+10 − depth</code> for an AI win (preferring faster wins), <code>depth − 10</code> for a human win (delaying losses), and <code>0</code> for a draw.</li>
        <li><strong>Minimax Value:</strong> <code>minimax(s) = max(minimax(result(s, a)))</code> for MAX turns and <code>min(...)</code> for MIN turns. Because Tic-Tac-Toe has a small state space (≤ 9! states), Minimax plays <em>optimally</em> and never loses.</li>
      </ul>
    `,
    code: `def check_winner(b):
    wins = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]
    for a, c, d in wins:
        if b[a] and b[a] == b[c] == b[d]:
            return b[a]
    return "DRAW" if all(b) else None

def minimax(board, depth, is_max):
    w = check_winner(board)
    if w == "O": return 10 - depth
    if w == "X": return depth - 10
    if w == "DRAW": return 0

    best = -999 if is_max else 999
    for i in range(9):
        if board[i] is None:
            board[i] = "O" if is_max else "X"
            score = minimax(board, depth + 1, not is_max)
            board[i] = None
            best = max(best, score) if is_max else min(best, score)
    return best

def best_move(board):
    best_val, move = -999, -1
    for i in range(9):
        if board[i] is None:
            board[i] = "O"
            val = minimax(board, 0, False)
            board[i] = None
            if val > best_val:
                best_val, move = val, i
    return move, best_val

sample = ["X", None, None, None, "O", None, None, None, "X"]
print("Optimal AI Move (index, score):", best_move(sample))`,
    sampleOutput: `Optimal AI Move (index, score): (1, 0)`,
    conclusion:
      'The Minimax algorithm successfully evaluated the full game tree for Tic-Tac-Toe and selected optimal counter-moves, ensuring the AI agent never loses against any opponent strategy.',
  },
  {
    id: 'exp6',
    number: 6,
    shortTitle: 'Truth Table & Resolution',
    title: 'Experiment 6: Knowledge Base Evaluation using Truth Table and Resolution Method',
    objective:
      'To encode propositional logic sentences into a Knowledge Base (KB) and verify logical entailment (KB ⊨ α) using both the Model-Checking Truth Table method and Proof by Resolution Refutation.',
    theory: `
      <p><strong>Propositional Logic</strong> represents domain facts with Boolean symbols connected by <code>¬, ∧, ∨, →, ↔</code>.</p>
      <ul>
        <li><strong>Truth Table Entailment (Semantic):</strong> <code>KB ⊨ α</code> holds if and only if in every truth assignment (model) where <code>KB</code> is True, the query <code>α</code> is also True. Complexity is <code>O(2^n)</code> for <code>n</code> symbols.</li>
        <li><strong>Resolution Method (Syntactic Refutation):</strong>
          <ol>
            <li>Convert all sentences in <code>KB ∧ ¬α</code> into Conjunctive Normal Form (CNF) clauses.</li>
            <li>Repeatedly apply the resolution rule: from <code>(A ∨ L)</code> and <code>(B ∨ ¬L)</code>, infer resolvent <code>(A ∨ B)</code>.</li>
            <li>If the empty clause <code>□</code> (contradiction) is derived, then <code>KB ⊨ α</code> is proved.</li>
          </ol>
        </li>
      </ul>
    `,
    code: `from itertools import product

def truth_table_entails(kb_fn, query_fn, symbols):
    entails = True
    for vals in product([False, True], repeat=len(symbols)):
        env = dict(zip(symbols, vals))
        if kb_fn(env) and not query_fn(env):
            entails = False
    return entails

def resolve(c1, c2):
    resolvents = []
    for lit in c1:
        comp = lit[1:] if lit.startswith("~") else "~" + lit
        if comp in c2:
            res = (c1 - {lit}) | (c2 - {comp})
            resolvents.append(frozenset(res))
    return resolvents

# Example: KB = {A -> B, B -> C, A}, Query = C
# CNF of KB & ~C: {~A, B}, {~B, C}, {A}, {~C}
kb = lambda e: ((not e["A"] or e["B"]) and (not e["B"] or e["C"]) and e["A"])
print("Truth Table (KB |= C):", truth_table_entails(kb, lambda e: e["C"], ["A", "B", "C"]))

clauses = [frozenset({"~A", "B"}), frozenset({"~B", "C"}), frozenset({"A"}), frozenset({"~C"})]
seen = set(clauses)
proved = False
i = 0
while i < len(clauses) and not proved:
    for j in range(i):
        for r in resolve(clauses[i], clauses[j]):
            if not r: proved = True
            if r not in seen:
                seen.add(r); clauses.append(r)
    i += 1
print("Resolution Derived Empty Clause:", proved)`,
    sampleOutput: `Truth Table (KB |= C): True
Resolution Derived Empty Clause: True`,
    conclusion:
      'Both semantic model checking (Truth Table) and syntactic refutation (CNF Resolution) were implemented. Both methods consistently agreed on entailment, with Resolution avoiding exhaustive exponential row enumeration on structured clauses.',
  },
  {
    id: 'exp7',
    number: 7,
    shortTitle: 'Certainty Factors',
    title: 'Experiment 7: Calculating Certainty Factors (MYCIN Model) for Reasoning Under Uncertainty',
    objective:
      'To implement the MYCIN Certainty Factor (CF) calculus for propagating and combining uncertain evidence across multiple rules.',
    theory: `
      <p>The <strong>Certainty Factor (CF)</strong> model, introduced in the MYCIN expert system, quantifies belief in a hypothesis <code>H</code> given evidence <code>E</code> on the scale <code>[-1, +1]</code> (where <code>+1</code> = definitely true, <code>0</code> = unknown, <code>-1</code> = definitely false).</p>
      <ul>
        <li><strong>Rule Attenuation (Uncertain Evidence):</strong> <code>CF(H, E) = CF_rule × max(0, CF(E))</code>.</li>
        <li><strong>Combining Two Independent Rules Supporting H:</strong>
          <ul>
            <li>If both <code>CF₁, CF₂ ≥ 0</code>: <code>CF_comb = CF₁ + CF₂(1 − CF₁)</code></li>
            <li>If both <code>CF₁, CF₂ ≤ 0</code>: <code>CF_comb = CF₁ + CF₂(1 + CF₁)</code></li>
            <li>If opposite signs: <code>CF_comb = (CF₁ + CF₂) / (1 − min(|CF₁|, |CF₂|))</code></li>
          </ul>
        </li>
      </ul>
    `,
    code: `def combine_cf(cf1, cf2):
    if cf1 >= 0 and cf2 >= 0:
        return cf1 + cf2 * (1 - cf1)
    if cf1 <= 0 and cf2 <= 0:
        return cf1 + cf2 * (1 + cf1)
    denom = 1 - min(abs(cf1), abs(cf2))
    return 0.0 if denom == 0 else (cf1 + cf2) / denom

# Example: Two symptoms supporting Diagnosis H
r1 = 0.8 * max(0, 0.75)   # Rule 1: CF_rule=0.8, CF_ev=0.75 -> 0.60
r2 = 0.7 * max(0, 0.80)   # Rule 2: CF_rule=0.7, CF_ev=0.80 -> 0.56
r3 = -0.4 * max(0, 0.50)  # Counter-evidence -> -0.20

c12 = combine_cf(r1, r2)
final_cf = combine_cf(c12, r3)
print(f"CF1={r1:.4f}, CF2={r2:.4f} -> Combined(1,2)={c12:.4f}")
print(f"After Counter-Rule CF3={r3:.4f} -> Final CF={final_cf:.4f}")`,
    sampleOutput: `CF1=0.6000, CF2=0.5600 -> Combined(1,2)=0.8240
After Counter-Rule CF3=-0.2000 -> Final CF=0.7800`,
    conclusion:
      'The MYCIN Certainty Factor engine accurately attenuated rule strengths with uncertain evidence and aggregated supporting and contradicting rules into a bounded confidence score in [-1, +1].',
  },
  {
    id: 'exp8',
    number: 8,
    shortTitle: "Bayes' Theorem",
    title: "Experiment 8: Implementation of Bayes' Theorem for Posterior Probability Computation",
    objective:
      "To implement Bayes' Theorem to compute posterior probabilities P(H|E) from prior beliefs P(H) and observed evidence likelihoods P(E|H) and P(E|¬H).",
    theory: `
      <p><strong>Bayes' Theorem</strong> provides a mathematically sound framework for updating the probability of a hypothesis <code>H</code> when new evidence <code>E</code> is observed:</p>
      <p><code>P(H | E) = [ P(E | H) · P(H) ] / P(E)</code></p>
      <ul>
        <li><strong>Prior Probability <code>P(H)</code>:</strong> Initial degree of belief in <code>H</code> before seeing <code>E</code>.</li>
        <li><strong>Likelihood <code>P(E | H)</code>:</strong> Probability of observing evidence <code>E</code> assuming <code>H</code> is true (sensitivity / true positive rate).</li>
        <li><strong>False Positive Rate <code>P(E | ¬H)</code>:</strong> Probability of seeing <code>E</code> when <code>H</code> is false.</li>
        <li><strong>Marginal Evidence <code>P(E)</code>:</strong> Computed via Law of Total Probability: <code>P(E) = P(E|H)P(H) + P(E|¬H)P(¬H)</code>.</li>
      </ul>
    `,
    code: `def bayes_posterior(prior_h, p_e_given_h, p_e_given_not_h):
    p_not_h = 1.0 - prior_h
    p_e = p_e_given_h * prior_h + p_e_given_not_h * p_not_h
    posterior = (p_e_given_h * prior_h) / p_e
    return p_e, posterior

# Medical Test Example: 1% disease prevalence, 99% sensitivity, 5% false positive
p_e, post = bayes_posterior(0.01, 0.99, 0.05)
print(f"Marginal P(E) = {p_e:.5f}")
print(f"Posterior P(Disease | Positive Test) = {post:.5f} ({post*100:.2f}%)")`,
    sampleOutput: `Marginal P(E) = 0.05940
Posterior P(Disease | Positive Test) = 0.16667 (16.67%)`,
    conclusion:
      "Bayes' Theorem demonstrated how base rates (priors) strongly influence posterior beliefs. Even with a 99% accurate test, a rare 1% prior yielded a 16.67% posterior probability due to false positives.",
  },
  {
    id: 'exp9',
    number: 9,
    shortTitle: 'Rule-Based Expert System',
    title: 'Experiment 9: Design and Implementation of an IF–THEN Rule-Based Medical Expert System',
    objective:
      'To build a forward-chaining IF–THEN rule-based Expert System for medical diagnosis with an inference engine, knowledge base, and working memory.',
    theory: `
      <p>A <strong>Rule-Based Expert System</strong> emulates human specialist decision-making by separating domain knowledge from inference logic.</p>
      <ul>
        <li><strong>Knowledge Base (KB):</strong> Stores domain heuristics as <code>IF &lt;antecedent conditions&gt; THEN &lt;conclusion&gt;</code> production rules.</li>
        <li><strong>Working Memory:</strong> Holds observed user facts (e.g., patient symptoms).</li>
        <li><strong>Inference Engine (Forward Chaining):</strong> Matches facts in working memory against rule antecedents, fires satisfied rules, ranks partial/exact matches, and provides transparent explanation traces (<em>why</em> a diagnosis was inferred).</li>
      </ul>
    `,
    code: `RULES = [
    {"id": "R1", "if": {"fever", "cough", "fatigue"}, "then": "Influenza (Flu)"},
    {"id": "R2", "if": {"fever", "cough", "loss_of_taste"}, "then": "COVID-19 Suspected"},
    {"id": "R3", "if": {"sore_throat", "runny_nose"}, "then": "Common Cold"},
    {"id": "R4", "if": {"fever", "sore_throat", "headache"}, "then": "Strep Pharyngitis"},
]

def diagnose(symptoms):
    facts = set(symptoms)
    fired = []
    for r in RULES:
        if r["if"].issubset(facts):
            fired.append((r["id"], r["then"], sorted(r["if"])))
    return fired

patient_symptoms = ["fever", "cough", "loss_of_taste", "fatigue"]
for rid, diag, matched in diagnose(patient_symptoms):
    print(f"[{rid}] Matched {matched} => Diagnosis: {diag}")`,
    sampleOutput: `[R1] Matched ['cough', 'fatigue', 'fever'] => Diagnosis: Influenza (Flu)
[R2] Matched ['cough', 'fever', 'loss_of_taste'] => Diagnosis: COVID-19 Suspected`,
    conclusion:
      'The IF–THEN rule-based Expert System successfully inferred diagnoses from patient symptoms using forward chaining, delivering modular rules and explainable reasoning paths.',
  },
  {
    id: 'exp10',
    number: 10,
    shortTitle: 'Fuzzy Logic Controller',
    title: 'Experiment 10: Simulation of a Fuzzy Logic Controller (Temperature & Humidity Fan Speed)',
    objective:
      'To simulate a Mamdani Fuzzy Logic Controller that maps crisp Temperature and Humidity inputs through fuzzification, fuzzy rule evaluation, aggregation, and centroid defuzzification into crisp Fan Speed.',
    theory: `
      <p>A <strong>Fuzzy Logic Controller (FLC)</strong> handles imprecise linguistic concepts (like <em>Warm</em> or <em>Fast</em>) using degrees of membership in <code>[0, 1]</code>.</p>
      <ul>
        <li><strong>1. Fuzzification:</strong> Maps crisp inputs (Temperature <code>°C</code>, Humidity <code>%</code>) onto Triangular/Trapezoidal membership functions (<code>Cold, Warm, Hot</code> and <code>Low, Medium, High</code>).</li>
        <li><strong>2. Rule Evaluation:</strong> Applies Mamdani fuzzy rules using <code>AND = min(μ₁, μ₂)</code> to determine firing strengths.</li>
        <li><strong>3. Aggregation:</strong> Combines clipped output fuzzy sets (<code>Slow, Moderate, Fast</code>) via <code>max</code> operator.</li>
        <li><strong>4. Defuzzification (Centroid / Center of Gravity):</strong> Computes the crisp output Fan Speed:<br><code>z* = Σ(z · μ_agg(z)) / Σ μ_agg(z)</code>.</li>
      </ul>
    `,
    code: `def tri(x, a, b, c):
    if x <= a or x >= c: return 0.0
    return (x - a) / (b - a) if x < b else (c - x) / (c - b)

def trap(x, a, b, c, d):
    if x <= a or x >= d: return 0.0
    if b <= x <= c: return 1.0
    return (x - a) / (b - a) if x < b else (d - x) / (d - c)

def fuzzy_fan_speed(temp, hum):
    t = {"Cold": trap(temp, -10, 0, 15, 22), "Warm": tri(temp, 18, 27, 36), "Hot": trap(temp, 30, 38, 50, 60)}
    h = {"Low": trap(hum, -10, 0, 25, 45), "Med": tri(hum, 30, 55, 80), "High": trap(hum, 65, 85, 100, 110)}
    slow = max(min(t["Cold"], h["Low"]), min(t["Cold"], h["Med"]), min(t["Warm"], h["Low"]))
    mod  = max(min(t["Cold"], h["High"]), min(t["Warm"], h["Med"]), min(t["Hot"], h["Low"]))
    fast = max(min(t["Warm"], h["High"]), min(t["Hot"], h["Med"]), min(t["Hot"], h["High"]))

    num = den = 0.0
    for z in range(101):
        mu = max(min(slow, trap(z, -10, 0, 25, 45)), min(mod, tri(z, 25, 50, 75)), min(fast, trap(z, 55, 75, 100, 110)))
        num += z * mu; den += mu
    return round(num / den, 2) if den else 0.0

print("Temp=34°C, Humidity=70% -> Fan Speed =", fuzzy_fan_speed(34, 70), "%")`,
    sampleOutput: `Temp=34°C, Humidity=70% -> Fan Speed = 69.17 %`,
    conclusion:
      'The Mamdani Fuzzy Logic Controller smoothly translated continuous sensor readings into proportional fan speeds without abrupt threshold jumps, demonstrating effective nonlinear control under linguistic rules.',
  },
];

root.AILab = Object.assign(root.AILab || {}, { EXPERIMENTS });
})(globalThis);

