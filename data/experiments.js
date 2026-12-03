// Structured content for all 10 AI Lab Experiments:
// Title, Exact Objectives, Theory, Full Python 3 Code aligned with Objectives, Verified Output, and Conclusion.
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
    code: `"""Experiment 1: Water Jug Problem using State Space Search (BFS & DFS)."""
from collections import deque
import math


def is_solvable(cap_a: int, cap_b: int, target: int) -> bool:
    """Check Bezout's identity solvability condition."""
    if target < 0 or target > max(cap_a, cap_b):
        return False
    return target % math.gcd(cap_a, cap_b) == 0


def get_transitions(state: tuple[int, int], cap_a: int, cap_b: int):
    """Generate all valid production-rule transitions from (a, b)."""
    a, b = state
    pour_ab = min(a, cap_b - b)
    pour_ba = min(b, cap_a - a)
    return [
        ("Fill Jug A", (cap_a, b)),
        ("Fill Jug B", (a, cap_b)),
        ("Empty Jug A", (0, b)),
        ("Empty Jug B", (a, 0)),
        (f"Pour A -> B ({pour_ab}L)", (a - pour_ab, b + pour_ab)),
        (f"Pour B -> A ({pour_ba}L)", (a + pour_ba, b - pour_ba)),
    ]


def solve_water_jug(cap_a: int, cap_b: int, target: int, method: str = "bfs"):
    """Solve the Water Jug problem using BFS (queue) or DFS (stack)."""
    if not is_solvable(cap_a, cap_b, target):
        return None, 0

    start = (0, 0)
    visited = {start}
    frontier = deque([(start, [("Initial State", start)])])
    explored = 0

    while frontier:
        state, path = frontier.popleft() if method == "bfs" else frontier.pop()
        explored += 1

        if state[0] == target or state[1] == target:
            return path, explored

        for action, next_state in get_transitions(state, cap_a, cap_b):
            if next_state not in visited:
                visited.add(next_state)
                frontier.append((next_state, path + [(action, next_state)]))

    return None, explored


def print_solution(cap_a: int, cap_b: int, target: int, method: str):
    path, explored = solve_water_jug(cap_a, cap_b, target, method)
    print(f"=== Water Jug ({cap_a}L, {cap_b}L) | Target: {target}L | Method: {method.upper()} ===")
    if not path:
        print("No solution exists.")
        return
    for step, (action, state) in enumerate(path):
        print(f"Step {step:2d}: {action:<20s} -> Jug A = {state[0]}L, Jug B = {state[1]}L")
    print(f"Total Steps: {len(path) - 1} | States Explored: {explored}\\n")


if __name__ == "__main__":
    print_solution(4, 3, 2, "bfs")
    print_solution(4, 3, 2, "dfs")`,
    sampleOutput: `=== Water Jug (4L, 3L) | Target: 2L | Method: BFS ===
Step  0: Initial State        -> Jug A = 0L, Jug B = 0L
Step  1: Fill Jug B           -> Jug A = 0L, Jug B = 3L
Step  2: Pour B -> A (3L)     -> Jug A = 3L, Jug B = 0L
Step  3: Fill Jug B           -> Jug A = 3L, Jug B = 3L
Step  4: Pour B -> A (1L)     -> Jug A = 4L, Jug B = 2L
Total Steps: 4 | States Explored: 10

=== Water Jug (4L, 3L) | Target: 2L | Method: DFS ===
Step  0: Initial State        -> Jug A = 0L, Jug B = 0L
Step  1: Fill Jug B           -> Jug A = 0L, Jug B = 3L
Step  2: Pour B -> A (3L)     -> Jug A = 3L, Jug B = 0L
Step  3: Fill Jug B           -> Jug A = 3L, Jug B = 3L
Step  4: Pour B -> A (1L)     -> Jug A = 4L, Jug B = 2L
Total Steps: 4 | States Explored: 5`,
    conclusion:
      'The Water Jug Problem was successfully modeled as a finite state-space graph and solved using BFS and DFS. BFS consistently produced the optimal minimum-step transition path while avoiding cycles through a visited state set.',
  },
  {
    id: 'exp2',
    number: 2,
    shortTitle: 'BFS & DFS Puzzles',
    title: 'Experiment 2: Breadth-First and Depth-First Search for Solving Puzzles (Maze & 8-Puzzle)',
    objective: `
      <ol>
        <li>To understand state-space representation for problem-solving.</li>
        <li>To implement uninformed search algorithms (BFS &amp; DFS) in Python.</li>
      </ol>
    `,
    theory: `
      <p><strong>Uninformed (Blind) Search</strong> strategies explore the search tree without domain-specific cost estimates beyond the problem definition.</p>
      <ul>
        <li><strong>State-Space Representation:</strong> Defined by <em>Initial State</em>, <em>Actions / Successor Function</em>, <em>Goal Test</em>, and <em>Path Cost</em>.</li>
        <li><strong>Breadth-First Search (BFS):</strong> Expands the shallowest unexpanded node first using a <strong>Queue (FIFO)</strong>. It is <em>complete</em> and <em>optimal</em> for uniform step costs, with time and space complexity <code>O(b^d)</code>.</li>
        <li><strong>Depth-First Search (DFS):</strong> Expands the deepest unexpanded node first using a <strong>Stack (LIFO)</strong>. It requires linear memory <code>O(b·m)</code>, is <em>not optimal</em>, and uses a visited set to prevent cycles.</li>
      </ul>
    `,
    code: `"""Experiment 2: State-Space Representation & Uninformed Search (BFS & DFS)."""
from collections import deque


class StateSpaceProblem:
    """Generic state-space formulation (initial_state, actions, goal_test)."""

    def __init__(self, initial_state, goal_state):
        self.initial_state = initial_state
        self.goal_state = goal_state

    def is_goal(self, state) -> bool:
        return state == self.goal_state


class MazeProblem(StateSpaceProblem):
    def __init__(self, grid, start, goal):
        super().__init__(start, goal)
        self.grid = grid
        self.rows = len(grid)
        self.cols = len(grid[0])

    def successors(self, state):
        r, c = state
        moves = [(-1, 0, "Up"), (0, 1, "Right"), (1, 0, "Down"), (0, -1, "Left")]
        result = []
        for dr, dc, action in moves:
            nr, nc = r + dr, c + dc
            if 0 <= nr < self.rows and 0 <= nc < self.cols and self.grid[nr][nc] == 0:
                result.append((action, (nr, nc)))
        return result


class EightPuzzleProblem(StateSpaceProblem):
    def successors(self, board):
        blank = board.index(0)
        r, c = divmod(blank, 3)
        moves = [(-1, 0, "Up"), (1, 0, "Down"), (0, -1, "Left"), (0, 1, "Right")]
        result = []
        for dr, dc, action in moves:
            nr, nc = r + dr, c + dc
            if 0 <= nr < 3 and 0 <= nc < 3:
                nxt = list(board)
                n_idx = nr * 3 + nc
                nxt[blank], nxt[n_idx] = nxt[n_idx], nxt[blank]
                result.append((action, tuple(nxt)))
        return result


def uninformed_search(problem: StateSpaceProblem, strategy: str = "bfs", max_nodes: int = 5000):
    """Solve any StateSpaceProblem using BFS (FIFO queue) or DFS (LIFO stack)."""
    start = problem.initial_state
    frontier = deque([(start, [("Start", start)])])
    visited = {start}
    explored = 0

    while frontier and explored < max_nodes:
        state, path = frontier.popleft() if strategy == "bfs" else frontier.pop()
        explored += 1
        if problem.is_goal(state):
            return path, explored

        for action, next_state in problem.successors(state):
            if next_state not in visited:
                visited.add(next_state)
                frontier.append((next_state, path + [(action, next_state)]))

    return None, explored


def render_maze(grid, path, start, goal):
    cells = {state for _, state in path}
    rows = []
    for r, row in enumerate(grid):
        line = []
        for c, val in enumerate(row):
            if (r, c) == start:
                line.append("S")
            elif (r, c) == goal:
                line.append("G")
            elif (r, c) in cells:
                line.append("*")
            else:
                line.append("#" if val == 1 else ".")
        rows.append(" ".join(line))
    return "\\n".join(rows)


if __name__ == "__main__":
    maze_grid = [
        [0, 0, 1, 0, 0],
        [1, 0, 1, 0, 1],
        [0, 0, 0, 0, 0],
        [0, 1, 1, 1, 0],
        [0, 0, 0, 0, 0],
    ]
    maze_prob = MazeProblem(maze_grid, (0, 0), (4, 4))
    print("=== Maze State-Space Search (BFS vs DFS) ===")
    for strat in ("bfs", "dfs"):
        path, exp = uninformed_search(maze_prob, strat)
        print(f"{strat.upper()} -> Steps: {len(path) - 1}, Nodes Explored: {exp}")
        print(render_maze(maze_grid, path, (0, 0), (4, 4)) + "\\n")

    print("=== 8-Puzzle State-Space Search (BFS) ===")
    puzzle_prob = EightPuzzleProblem((1, 2, 3, 4, 0, 5, 7, 8, 6), (1, 2, 3, 4, 5, 6, 7, 8, 0))
    p_path, p_exp = uninformed_search(puzzle_prob, "bfs")
    print(f"Moves: {len(p_path) - 1} | Nodes Explored: {p_exp}")
    for act, st in p_path:
        print(f"  {act:5s} -> {st}")`,
    sampleOutput: `=== Maze State-Space Search (BFS vs DFS) ===
BFS -> Steps: 8, Nodes Explored: 16
S * # . .
# * # . #
. * * * *
. # # # *
. . . . G

DFS -> Steps: 10, Nodes Explored: 11
S * # . .
# * # . #
* * . . .
* # # # .
* * * * G

=== 8-Puzzle State-Space Search (BFS) ===
Moves: 2 | Nodes Explored: 13
  Start -> (1, 2, 3, 4, 0, 5, 7, 8, 6)
  Right -> (1, 2, 3, 4, 5, 0, 7, 8, 6)
  Down  -> (1, 2, 3, 4, 5, 6, 7, 8, 0)`,
    conclusion:
      'State-space representation and uninformed search algorithms (BFS and DFS) were implemented cleanly in Python. BFS guaranteed optimal shortest paths on both Maze Navigation and 8-Puzzle, whereas DFS used depth-first backtracking with non-optimal paths.',
  },
  {
    id: 'exp3',
    number: 3,
    shortTitle: 'Heuristic Path-Finding',
    title: 'Experiment 3: Heuristic Path-Finding using Manhattan and Euclidean Distances (A* Search)',
    objective: `
      <ol>
        <li>To understand the concept of heuristic search in Artificial Intelligence.</li>
        <li>To study and implement the A* search algorithm.</li>
        <li>To apply heuristic functions like Manhattan and Euclidean distance for path estimation.</li>
        <li>To find the optimal path between a start node and a goal node in a grid.</li>
      </ol>
    `,
    theory: `
      <p><strong>A* Search</strong> is an informed best-first search algorithm that minimizes total estimated path cost <code>f(n) = g(n) + h(n)</code>:</p>
      <ul>
        <li><strong>Exact Cost <code>g(n)</code>:</strong> Cost accumulated from the start node to node <code>n</code>.</li>
        <li><strong>Manhattan Distance:</strong> <code>h(n) = |x₁ − x₂| + |y₁ − y₂|</code> (admissible for 4-way grid movement).</li>
        <li><strong>Euclidean Distance:</strong> <code>h(n) = √((x₁ − x₂)² + (y₁ − y₂)²)</code> (straight-line geometric estimate).</li>
        <li><strong>Optimality:</strong> Because neither heuristic overestimates true remaining grid distance, A* guarantees an optimal path between start and goal.</li>
      </ul>
    `,
    code: `"""Experiment 3: A* Heuristic Search using Manhattan and Euclidean Distances."""
import heapq
import math


def manhattan_distance(a: tuple[int, int], b: tuple[int, int]) -> float:
    return float(abs(a[0] - b[0]) + abs(a[1] - b[1]))


def euclidean_distance(a: tuple[int, int], b: tuple[int, int]) -> float:
    return math.hypot(a[0] - b[0], a[1] - b[1])


def astar_search(grid, start, goal, heuristic_fn):
    """Find optimal grid path using A* with evaluation f(n) = g(n) + h(n)."""
    rows, cols = len(grid), len(grid[0])
    h_start = heuristic_fn(start, goal)
    open_pq = [(h_start, h_start, 0, start, [start])]
    best_g = {start: 0}
    closed = set()
    expanded_trace = []
    directions = [(-1, 0), (0, 1), (1, 0), (0, -1)]

    while open_pq:
        f, _, g, current, path = heapq.heappop(open_pq)
        if current in closed:
            continue
        closed.add(current)
        expanded_trace.append((current, g, round(f - g, 2), round(f, 2)))

        if current == goal:
            return {"found": True, "path": path, "cost": g, "expanded": expanded_trace}

        for dr, dc in directions:
            nr, nc = current[0] + dr, current[1] + dc
            nxt = (nr, nc)
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and nxt not in closed:
                ng = g + 1
                if ng < best_g.get(nxt, float("inf")):
                    best_g[nxt] = ng
                    nh = heuristic_fn(nxt, goal)
                    heapq.heappush(open_pq, (ng + nh, nh, ng, nxt, path + [nxt]))

    return {"found": False, "path": [], "cost": float("inf"), "expanded": expanded_trace}


def format_grid_with_path(grid, path, start, goal):
    path_set = set(path)
    out = []
    for r, row in enumerate(grid):
        cells = []
        for c, val in enumerate(row):
            if (r, c) == start:
                cells.append("S")
            elif (r, c) == goal:
                cells.append("G")
            elif (r, c) in path_set:
                cells.append("*")
            else:
                cells.append("#" if val == 1 else ".")
        out.append(" ".join(cells))
    return "\\n".join(out)


if __name__ == "__main__":
    grid = [
        [0, 0, 0, 0, 0, 0],
        [0, 1, 1, 1, 0, 0],
        [0, 0, 0, 1, 0, 0],
        [0, 1, 0, 0, 0, 1],
        [0, 1, 1, 1, 0, 0],
        [0, 0, 0, 0, 0, 0],
    ]
    start, goal = (0, 0), (5, 5)
    heuristics = [("Manhattan", manhattan_distance), ("Euclidean", euclidean_distance)]

    for name, h_fn in heuristics:
        res = astar_search(grid, start, goal, h_fn)
        print(f"=== A* Search ({name} Distance) ===")
        print(f"Optimal Cost: {res['cost']} | Nodes Expanded: {len(res['expanded'])}")
        print(f"Optimal Path: {res['path']}")
        print(format_grid_with_path(grid, res["path"], start, goal) + "\\n")`,
    sampleOutput: `=== A* Search (Manhattan Distance) ===
Optimal Cost: 10 | Nodes Expanded: 14
Optimal Path: [(0, 0), (0, 1), (0, 2), (0, 3), (0, 4), (1, 4), (2, 4), (3, 4), (4, 4), (4, 5), (5, 5)]
S * * * * .
. # # # * .
. . . # * .
. # . . * #
. # # # * *
. . . . . G

=== A* Search (Euclidean Distance) ===
Optimal Cost: 10 | Nodes Expanded: 19
Optimal Path: [(0, 0), (1, 0), (2, 0), (2, 1), (2, 2), (3, 2), (3, 3), (3, 4), (4, 4), (4, 5), (5, 5)]
S . . . . .
* # # # . .
* * * # . .
. # * * * #
. # # # * *
. . . . . G`,
    conclusion:
      'A* search with both Manhattan and Euclidean heuristics successfully found the optimal path of cost 10 from Start to Goal on the grid. Manhattan distance proved tighter for 4-directional grid movement, expanding only 14 nodes compared to 19 for Euclidean.',
  },
  {
    id: 'exp4',
    number: 4,
    shortTitle: 'N-Queens, Sudoku & Map Coloring',
    title: 'Experiment 4: Solving CSPs (N-Queens, Map Coloring & Sudoku) using Backtracking with Forward Checking',
    objective: `
      <ol>
        <li>To understand the concept of Constraint Satisfaction Problems (CSPs).</li>
        <li>To implement Backtracking as a search strategy.</li>
        <li>To enhance efficiency using Forward Checking by pruning the search space.</li>
        <li>To solve real-world CSP problems like N-Queens, Sudoku, and Map Coloring.</li>
      </ol>
    `,
    theory: `
      <p>A <strong>Constraint Satisfaction Problem (CSP)</strong> consists of variables <code>X</code>, finite domains <code>D</code>, and constraints <code>C</code>.</p>
      <ul>
        <li><strong>Backtracking Search:</strong> Assigns one variable at a time and backtracks whenever a constraint violation occurs.</li>
        <li><strong>Forward Checking:</strong> Upon assigning variable <code>X_i = v</code>, immediately prunes inconsistent values from neighboring unassigned variables' domains <code>D_j</code>, detecting dead ends (domain wipeouts) early.</li>
        <li><strong>CSP Applications:</strong> Demonstrated across <strong>N-Queens</strong> (row/column/diagonal conflicts), <strong>Map Coloring</strong> (adjacent region inequality), and <strong>Sudoku</strong> (row, column, and box all-different constraints).</li>
      </ul>
    `,
    code: `"""Experiment 4: Constraint Satisfaction Problems (N-Queens, Map Coloring, Sudoku) with Forward Checking."""


# -------- 1. N-QUEENS (Standard Backtracking vs Forward Checking) --------
def solve_n_queens(n: int, forward_check: bool = True):
    board = [-1] * n
    domains = [set(range(n)) for _ in range(n)]
    stats = {"backtracks": 0, "checks": 0}

    def is_safe(row, col):
        for r in range(row):
            stats["checks"] += 1
            if board[r] == col or abs(board[r] - col) == abs(r - row):
                return False
        return True

    def backtrack(row, dom):
        if row == n:
            return True
        candidates = sorted(dom[row]) if forward_check else range(n)
        for col in candidates:
            if not forward_check and not is_safe(row, col):
                continue
            board[row] = col
            if forward_check:
                nxt_dom = [set(d) for d in dom]
                wipeout = False
                for r in range(row + 1, n):
                    stats["checks"] += 1
                    nxt_dom[r].discard(col)
                    nxt_dom[r].discard(col + (r - row))
                    nxt_dom[r].discard(col - (r - row))
                    if not nxt_dom[r]:
                        wipeout = True
                        break
                if not wipeout and backtrack(row + 1, nxt_dom):
                    return True
            else:
                if backtrack(row + 1, dom):
                    return True
            board[row] = -1
            stats["backtracks"] += 1
        return False

    solved = backtrack(0, domains)
    return solved, board, stats


# -------- 2. MAP COLORING CSP (Australia Regions with Forward Checking) --------
def solve_map_coloring(neighbors: dict, colors: list[str]):
    regions = list(neighbors.keys())
    domains = {r: list(colors) for r in regions}
    assignment = {}

    def backtrack(idx, dom):
        if idx == len(regions):
            return True
        reg = regions[idx]
        for color in dom[reg]:
            assignment[reg] = color
            nxt_dom = {k: list(v) for k, v in dom.items()}
            wipeout = False
            for nb in neighbors[reg]:
                if nb not in assignment and color in nxt_dom[nb]:
                    nxt_dom[nb].remove(color)
                    if not nxt_dom[nb]:
                        wipeout = True
                        break
            if not wipeout and backtrack(idx + 1, nxt_dom):
                return True
            del assignment[reg]
        return False

    return backtrack(0, domains), assignment


# -------- 3. SUDOKU CSP (4x4 Mini-Sudoku with Forward Checking) --------
def solve_sudoku_4x4(grid):
    empties = [(r, c) for r in range(4) for c in range(4) if grid[r][c] == 0]

    def valid_values(r, c):
        used = set(grid[r]) | {grid[i][c] for i in range(4)}
        br, bc = (r // 2) * 2, (c // 2) * 2
        used |= {grid[br + dr][bc + dc] for dr in range(2) for dc in range(2)}
        return [v for v in range(1, 5) if v not in used]

    def backtrack(idx):
        if idx == len(empties):
            return True
        r, c = empties[idx]
        for val in valid_values(r, c):
            grid[r][c] = val
            # Forward check: ensure remaining empty cells still have >= 1 legal value
            if all(valid_values(er, ec) for er, ec in empties[idx + 1:]):
                if backtrack(idx + 1):
                    return True
            grid[r][c] = 0
        return False

    return backtrack(0), grid


if __name__ == "__main__":
    _, b_std, st_std = solve_n_queens(8, forward_check=False)
    _, b_fc, st_fc = solve_n_queens(8, forward_check=True)
    print("=== 1. N-Queens (N=8) ===")
    print(f"Standard Backtracking : Backtracks={st_std['backtracks']}, Checks={st_std['checks']}")
    print(f"Forward Checking      : Backtracks={st_fc['backtracks']}, Checks={st_fc['checks']}, Sol={b_fc}\\n")

    australia = {
        "WA": ["NT", "SA"],
        "NT": ["WA", "SA", "Q"],
        "SA": ["WA", "NT", "Q", "NSW", "V"],
        "Q": ["NT", "SA", "NSW"],
        "NSW": ["Q", "SA", "V"],
        "V": ["SA", "NSW"],
        "T": [],
    }
    ok_map, map_sol = solve_map_coloring(australia, ["Red", "Green", "Blue"])
    print("=== 2. Australia Map Coloring (Forward Checking) ===")
    print(f"Solved={ok_map} -> {map_sol}\\n")

    sudoku = [[1, 0, 0, 4], [0, 0, 1, 0], [0, 3, 0, 0], [2, 0, 0, 3]]
    ok_sud, sud_sol = solve_sudoku_4x4(sudoku)
    print("=== 3. 4x4 Sudoku CSP (Forward Checking) ===")
    print(f"Solved={ok_sud}")
    for row in sud_sol:
        print(" ", row)`,
    sampleOutput: `=== 1. N-Queens (N=8) ===
Standard Backtracking : Backtracks=105, Checks=2438
Forward Checking      : Backtracks=80, Checks=253, Sol=[0, 4, 7, 5, 2, 6, 1, 3]

=== 2. Australia Map Coloring (Forward Checking) ===
Solved=True -> {'WA': 'Red', 'NT': 'Green', 'SA': 'Blue', 'Q': 'Red', 'NSW': 'Green', 'V': 'Red', 'T': 'Red'}

=== 3. 4x4 Sudoku CSP (Forward Checking) ===
Solved=True
  [1, 2, 3, 4]
  [3, 4, 1, 2]
  [4, 3, 2, 1]
  [2, 1, 4, 3]`,
    conclusion:
      'Constraint Satisfaction Problems—N-Queens, Map Coloring, and Sudoku—were solved using Backtracking with Forward Checking. Early domain pruning substantially reduced constraint checks and backtracks compared to naive backtracking.',
  },
  {
    id: 'exp5',
    number: 5,
    shortTitle: 'Tic-Tac-Toe (Minimax)',
    title: 'Experiment 5: Two-Player Adversarial Game (Tic-Tac-Toe) using Minimax Algorithm',
    objective: `
      <ol>
        <li>To understand the working of the Minimax algorithm in decision-making.</li>
        <li>To implement a zero-sum two-player game where one player maximizes and the other minimizes the outcome.</li>
        <li>To design a Python program for Tic-Tac-Toe where the computer plays optimally.</li>
        <li>To demonstrate the concept of adversarial search in Artificial Intelligence.</li>
      </ol>
    `,
    theory: `
      <p>The <strong>Minimax Algorithm</strong> models two-player, zero-sum adversarial search where <strong>MAX (O)</strong> seeks to maximize utility and <strong>MIN (X)</strong> seeks to minimize it.</p>
      <ul>
        <li><strong>Terminal Utility:</strong> <code>+10 − depth</code> (AI wins quickly), <code>depth − 10</code> (Opponent wins, delayed), and <code>0</code> (Draw).</li>
        <li><strong>Recursive Decision Rule:</strong> <code>V(s) = max V(s')</code> at MAX nodes and <code>min V(s')</code> at MIN nodes.</li>
        <li><strong>Optimal Play:</strong> Exhaustively evaluating the game tree guarantees the AI never loses from any valid board configuration.</li>
      </ul>
    `,
    code: `"""Experiment 5: Zero-Sum Two-Player Tic-Tac-Toe using Optimal Minimax Search."""

WIN_LINES = [
    (0, 1, 2), (3, 4, 5), (6, 7, 8),
    (0, 3, 6), (1, 4, 7), (2, 5, 8),
    (0, 4, 8), (2, 4, 6),
]


def check_winner(board: list[str]):
    for a, b, c in WIN_LINES:
        if board[a] != " " and board[a] == board[b] == board[c]:
            return board[a]
    return "DRAW" if " " not in board else None


def minimax(board: list[str], depth: int, is_maximizing: bool, stats: dict) -> int:
    stats["nodes"] += 1
    result = check_winner(board)
    if result == "O":
        return 10 - depth
    if result == "X":
        return depth - 10
    if result == "DRAW":
        return 0

    best = -999 if is_maximizing else 999
    symbol = "O" if is_maximizing else "X"
    for i in range(9):
        if board[i] == " ":
            board[i] = symbol
            val = minimax(board, depth + 1, not is_maximizing, stats)
            board[i] = " "
            best = max(best, val) if is_maximizing else min(best, val)
    return best


def best_move(board: list[str], player: str = "O"):
    is_max = (player == "O")
    best_val = -999 if is_max else 999
    chosen = -1
    scores = {}
    stats = {"nodes": 0}

    for i in range(9):
        if board[i] == " ":
            board[i] = player
            val = minimax(board, 0, not is_max, stats)
            board[i] = " "
            scores[i] = val
            if (is_max and val > best_val) or (not is_max and val < best_val):
                best_val = val
                chosen = i

    return chosen, best_val, scores, stats["nodes"]


def format_board(board: list[str]) -> str:
    rows = []
    for r in range(0, 9, 3):
        rows.append(" " + " | ".join(board[r:r + 3]))
        if r < 6:
            rows.append("---+---+---")
    return "\\n".join(rows)


if __name__ == "__main__":
    # Case 1: Optimal AI counter-move from mid-game
    mid_board = ["X", " ", " ", " ", "O", " ", " ", " ", "X"]
    move, score, all_scores, nodes = best_move(mid_board, "O")
    print("=== Mid-Game Minimax Evaluation (MAX='O', MIN='X') ===")
    print(format_board(mid_board))
    print(f"Candidate Move Scores: {all_scores}")
    print(f"AI Optimal Move -> Cell {move} (Score={score}, Nodes={nodes})\\n")

    # Case 2: Full Zero-Sum Adversarial Simulation (Optimal X vs Optimal O)
    sim_board = [" "] * 9
    turn = "X"
    print("=== Full Adversarial Optimal-vs-Optimal Match ===")
    step = 1
    while check_winner(sim_board) is None:
        m, sc, _, _ = best_move(sim_board, turn)
        sim_board[m] = turn
        print(f"Turn {step}: Player {turn} -> Cell {m} (Minimax Value={sc})")
        turn = "O" if turn == "X" else "X"
        step += 1
    print("\\nFinal Outcome:", check_winner(sim_board))
    print(format_board(sim_board))`,
    sampleOutput: `=== Mid-Game Minimax Evaluation (MAX='O', MIN='X') ===
 X |   |  
---+---+---
   | O |  
---+---+---
   |   | X
Candidate Move Scores: {1: 0, 2: -7, 3: 0, 5: 0, 6: -7, 7: 0}
AI Optimal Move -> Cell 1 (Score=0, Nodes=1052)

=== Full Adversarial Optimal-vs-Optimal Match ===
Turn 1: Player X -> Cell 0 (Minimax Value=0)
Turn 2: Player O -> Cell 4 (Minimax Value=0)
Turn 3: Player X -> Cell 1 (Minimax Value=0)
Turn 4: Player O -> Cell 2 (Minimax Value=0)
Turn 5: Player X -> Cell 6 (Minimax Value=0)
Turn 6: Player O -> Cell 3 (Minimax Value=0)
Turn 7: Player X -> Cell 5 (Minimax Value=0)
Turn 8: Player O -> Cell 7 (Minimax Value=0)
Turn 9: Player X -> Cell 8 (Minimax Value=0)

Final Outcome: DRAW
 X | X | O
---+---+---
 O | O | X
---+---+---
 X | O | X`,
    conclusion:
      'The Minimax algorithm modeled zero-sum adversarial search in Tic-Tac-Toe, evaluating candidate moves and guaranteeing optimal play (resulting in a DRAW when both sides play optimally).',
  },
  {
    id: 'exp6',
    number: 6,
    shortTitle: 'Truth Table & Resolution',
    title: 'Experiment 6: Knowledge Base Evaluation using Truth Table and Resolution Method',
    objective: `
      <ol>
        <li>To understand how facts and rules can be encoded in propositional or first-order logic.</li>
        <li>To evaluate queries using the truth table method for propositional logic.</li>
        <li>To apply the resolution method to infer knowledge or establish inconsistency.</li>
        <li>To implement Python programs that can automate these reasoning techniques.</li>
        <li>To demonstrate logical inference and reasoning in automated expert systems.</li>
      </ol>
    `,
    theory: `
      <p><strong>Propositional Logic</strong> encodes domain facts and rules into formal sentences checked semantically or syntactically.</p>
      <ul>
        <li><strong>Truth Table Method:</strong> Checks all <code>2^n</code> truth assignments; <code>KB ⊨ α</code> holds iff <code>α</code> is True in every model where <code>KB</code> is True.</li>
        <li><strong>Resolution Method:</strong> Converts <code>KB ∧ ¬α</code> into Conjunctive Normal Form (CNF) clauses and repeatedly resolves complementary literals until the empty clause <code>□</code> (contradiction) proves entailment or inconsistency.</li>
      </ul>
    `,
    code: `"""Experiment 6: Automated Logical Reasoning (Truth Table & Resolution Method)."""
from itertools import product


def evaluate_truth_table(kb_rules, query_fn, symbols):
    """Semantic entailment check across all 2^n models."""
    print("=== 1. Truth Table Entailment Check ===")
    header = " | ".join(f"{s:^10s}" for s in symbols) + " | KB | Query"
    print(header)
    print("-" * len(header))

    entails = True
    kb_models = 0
    for vals in product([False, True], repeat=len(symbols)):
        env = dict(zip(symbols, vals))
        kb_val = all(rule(env) for rule in kb_rules)
        q_val = query_fn(env)
        if kb_val:
            kb_models += 1
            if not q_val:
                entails = False
        row = " | ".join(f"{('T' if env[s] else 'F'):^10s}" for s in symbols)
        print(f"{row} | {('T' if kb_val else 'F'):^2s} |  {('T' if q_val else 'F'):^3s}")

    print(f"Models where KB=True: {kb_models} | KB |= Query: {entails}\\n")
    return entails


def negate_literal(lit: str) -> str:
    return lit[1:] if lit.startswith("~") else "~" + lit


def resolve_clauses(c1: frozenset, c2: frozenset):
    resolvents = []
    for lit in sorted(c1):
        comp = negate_literal(lit)
        if comp in c2:
            res = (c1 - {lit}) | (c2 - {comp})
            if not any(negate_literal(x) in res for x in res):
                resolvents.append((lit, frozenset(res)))
    return resolvents


def resolution_prove(cnf_clauses, title: str):
    """Derive empty clause [] to prove entailment or establish inconsistency."""
    print(f"=== {title} ===")
    clauses = [frozenset(c) for c in cnf_clauses]
    seen = set(clauses)
    print("CNF Clauses:", [sorted(c) for c in clauses])

    i = 0
    while i < len(clauses):
        for j in range(i):
            for pivot, resolvent in resolve_clauses(clauses[i], clauses[j]):
                if len(resolvent) == 0:
                    print(f"  Resolve {sorted(clauses[i])} & {sorted(clauses[j])} on {pivot} => [] (EMPTY CLAUSE)")
                    print("Conclusion: Contradiction / Empty Clause derived -> PROVED!\\n")
                    return True
                if resolvent not in seen:
                    seen.add(resolvent)
                    clauses.append(resolvent)
                    print(f"  Resolve {sorted(clauses[i])} & {sorted(clauses[j])} on {pivot} => {sorted(resolvent)}")
        i += 1

    print("Conclusion: No empty clause derived -> Consistent / Not Entailed.\\n")
    return False


if __name__ == "__main__":
    # Automated Weather-Safety Expert KB:
    # Rule 1: Rain -> WetRoad
    # Rule 2: WetRoad -> Slippery
    # Fact  : Rain
    # Query : Slippery
    symbols = ["Rain", "WetRoad", "Slippery"]
    kb = [
        lambda e: (not e["Rain"]) or e["WetRoad"],
        lambda e: (not e["WetRoad"]) or e["Slippery"],
        lambda e: e["Rain"],
    ]
    evaluate_truth_table(kb, lambda e: e["Slippery"], symbols)

    # Resolution Refutation: KB & ~Slippery -> {~Rain, WetRoad}, {~WetRoad, Slippery}, {Rain}, {~Slippery}
    resolution_prove(
        [{"~Rain", "WetRoad"}, {"~WetRoad", "Slippery"}, {"Rain"}, {"~Slippery"}],
        "2. Resolution Refutation (Prove KB |= Slippery)",
    )

    # Establishing Inconsistency in an Expert KB: {Alarm, Alarm -> Fire, ~Fire}
    resolution_prove(
        [{"Alarm"}, {"~Alarm", "Fire"}, {"~Fire"}],
        "3. Resolution Inconsistency Check (Contradictory Facts)",
    )`,
    sampleOutput: `=== 1. Truth Table Entailment Check ===
   Rain    |  WetRoad   |  Slippery  | KB | Query
-------------------------------------------------
    F      |     F      |     F      | F  |   F 
    F      |     F      |     T      | F  |   T 
    F      |     T      |     F      | F  |   F 
    F      |     T      |     T      | F  |   T 
    T      |     F      |     F      | F  |   F 
    T      |     F      |     T      | F  |   T 
    T      |     T      |     F      | F  |   F 
    T      |     T      |     T      | T  |   T 
Models where KB=True: 1 | KB |= Query: True

=== 2. Resolution Refutation (Prove KB |= Slippery) ===
CNF Clauses: [['WetRoad', '~Rain'], ['Slippery', '~WetRoad'], ['Rain'], ['~Slippery']]
  Resolve ['Slippery', '~WetRoad'] & ['WetRoad', '~Rain'] on ~WetRoad => ['Slippery', '~Rain']
  Resolve ['Rain'] & ['WetRoad', '~Rain'] on Rain => ['WetRoad']
  Resolve ['~Slippery'] & ['Slippery', '~WetRoad'] on ~Slippery => ['~WetRoad']
  Resolve ['Slippery', '~Rain'] & ['Rain'] on ~Rain => ['Slippery']
  Resolve ['Slippery', '~Rain'] & ['~Slippery'] on Slippery => ['~Rain']
  Resolve ['~WetRoad'] & ['WetRoad'] on ~WetRoad => [] (EMPTY CLAUSE)
Conclusion: Contradiction / Empty Clause derived -> PROVED!

=== 3. Resolution Inconsistency Check (Contradictory Facts) ===
CNF Clauses: [['Alarm'], ['Fire', '~Alarm'], ['~Fire']]
  Resolve ['Fire', '~Alarm'] & ['Alarm'] on ~Alarm => ['Fire']
  Resolve ['~Fire'] & ['Fire', '~Alarm'] on ~Fire => ['~Alarm']
  Resolve ['Fire'] & ['~Fire'] on Fire => [] (EMPTY CLAUSE)
Conclusion: Contradiction / Empty Clause derived -> PROVED!`,
    conclusion:
      'Propositional knowledge bases were automated using both Truth Table semantic checking and CNF Resolution refutation, successfully proving logical entailment and detecting contradictory knowledge bases.',
  },
  {
    id: 'exp7',
    number: 7,
    shortTitle: 'Certainty Factors',
    title: 'Experiment 7: Calculating Certainty Factors (MYCIN Model) for Reasoning Under Uncertainty',
    objective: `
      <ol>
        <li>To understand the concept of uncertainty in expert systems and AI reasoning.</li>
        <li>To learn how Certainty Factors (CF) are used to represent degrees of belief in uncertain knowledge.</li>
        <li>To implement the certainty factor model for combining evidence from multiple rules.</li>
        <li>To design a Python program that calculates combined certainty factors for rule-based inference.</li>
        <li>To demonstrate how expert systems handle uncertain or incomplete information.</li>
      </ol>
    `,
    theory: `
      <p>The <strong>MYCIN Certainty Factor (CF)</strong> model represents belief in hypothesis <code>H</code> on <code>[-1, +1]</code> when evidence is uncertain or incomplete.</p>
      <ul>
        <li><strong>Rule Attenuation:</strong> <code>CF(H, E) = CF_rule × max(0, CF(E))</code>. Unknown/missing evidence (<code>CF = 0</code>) yields zero contribution without breaking inference.</li>
        <li><strong>Combining Evidence:</strong>
          <ul>
            <li>Both <code>≥ 0</code>: <code>CF₁ + CF₂(1 − CF₁)</code></li>
            <li>Both <code>≤ 0</code>: <code>CF₁ + CF₂(1 + CF₁)</code></li>
            <li>Opposite signs: <code>(CF₁ + CF₂) / (1 − min(|CF₁|, |CF₂|))</code></li>
          </ul>
        </li>
      </ul>
    `,
    code: `"""Experiment 7: MYCIN Certainty Factor Model for Uncertain & Incomplete Information."""


def evaluate_evidence(evidences: list[float | None], op: str) -> float:
    """Handle incomplete information (None -> unknown CF=0.0) with AND/OR."""
    cleaned = [0.0 if e is None else e for e in evidences]
    return min(cleaned) if op == "AND" else max(cleaned)


def combine_cf(cf1: float, cf2: float) -> float:
    """Combine two independent Certainty Factors in [-1.0, +1.0]."""
    if cf1 >= 0.0 and cf2 >= 0.0:
        return cf1 + cf2 * (1.0 - cf1)
    if cf1 <= 0.0 and cf2 <= 0.0:
        return cf1 + cf2 * (1.0 + cf1)
    denom = 1.0 - min(abs(cf1), abs(cf2))
    return 0.0 if denom == 0.0 else (cf1 + cf2) / denom


def interpret_belief(cf: float) -> str:
    if cf >= 0.7:
        return "Strong Confirmation"
    if cf >= 0.2:
        return "Moderate / Suggestive Support"
    if cf > -0.2:
        return "Inconclusive / Uncertain"
    return "Disconfirmation"


def run_cf_inference(case_name: str, rules: list[dict]) -> float:
    print(f"=== {case_name} ===")
    combined = None
    for idx, rule in enumerate(rules, start=1):
        ev_cf = evaluate_evidence(rule["evidences"], rule["op"])
        eff_cf = rule["cf_rule"] * max(0.0, ev_cf)
        combined = eff_cf if combined is None else combine_cf(combined, eff_cf)
        print(
            f"  R{idx} [{rule['name']:<22s}] EvCF={ev_cf:+.2f}, RuleCF={rule['cf_rule']:+.2f} "
            f"-> EffCF={eff_cf:+.4f} | RunningCF={combined:+.4f}"
        )
    print(f"Final Hypothesis CF = {combined:+.4f} ({interpret_belief(combined)})\\n")
    return combined


if __name__ == "__main__":
    # Scenario A: Multiple rules with supporting & contradicting evidence
    run_cf_inference(
        "Scenario A: Complete Uncertain Observations",
        [
            {"name": "Fever AND Cough", "op": "AND", "evidences": [0.85, 0.75], "cf_rule": 0.80},
            {"name": "Fatigue OR Myalgia", "op": "OR", "evidences": [0.80, 0.60], "cf_rule": 0.70},
            {"name": "Negative Rapid Swab", "op": "AND", "evidences": [0.50], "cf_rule": -0.40},
        ],
    )

    # Scenario B: Incomplete Information (Missing Lab Result = None)
    run_cf_inference(
        "Scenario B: Incomplete Information (Missing Lab Test)",
        [
            {"name": "Fever AND Cough", "op": "AND", "evidences": [0.85, 0.75], "cf_rule": 0.80},
            {"name": "Missing X-Ray Result", "op": "AND", "evidences": [None], "cf_rule": 0.90},
            {"name": "Headache OR SoreThroat", "op": "OR", "evidences": [None, 0.65], "cf_rule": 0.50},
        ],
    )`,
    sampleOutput: `=== Scenario A: Complete Uncertain Observations ===
  R1 [Fever AND Cough       ] EvCF=+0.75, RuleCF=+0.80 -> EffCF=+0.6000 | RunningCF=+0.6000
  R2 [Fatigue OR Myalgia    ] EvCF=+0.80, RuleCF=+0.70 -> EffCF=+0.5600 | RunningCF=+0.8240
  R3 [Negative Rapid Swab   ] EvCF=+0.50, RuleCF=-0.40 -> EffCF=-0.2000 | RunningCF=+0.7800
Final Hypothesis CF = +0.7800 (Strong Confirmation)

=== Scenario B: Incomplete Information (Missing Lab Test) ===
  R1 [Fever AND Cough       ] EvCF=+0.75, RuleCF=+0.80 -> EffCF=+0.6000 | RunningCF=+0.6000
  R2 [Missing X-Ray Result  ] EvCF=+0.00, RuleCF=+0.90 -> EffCF=+0.0000 | RunningCF=+0.6000
  R3 [Headache OR SoreThroat] EvCF=+0.65, RuleCF=+0.50 -> EffCF=+0.3250 | RunningCF=+0.7300
Final Hypothesis CF = +0.7300 (Strong Confirmation)`,
    conclusion:
      'The Certainty Factor model successfully combined supporting and contradicting rules and gracefully handled incomplete information (missing test evidence), producing consistent belief estimates in [-1, +1].',
  },
  {
    id: 'exp8',
    number: 8,
    shortTitle: "Bayes' Theorem",
    title: "Experiment 8: Implementation of Bayes' Theorem for Posterior Probability Computation",
    objective: `
      <ol>
        <li>To understand Bayesian reasoning and probabilistic inference in AI.</li>
        <li>To apply Bayes Theorem for updating beliefs based on new evidence.</li>
        <li>To calculate posterior probability given prior probability and likelihood.</li>
        <li>To implement a Python program that uses Bayes Theorem for practical decision-making.</li>
        <li>To demonstrate how Bayesian inference is used in medical diagnosis, spam filtering, and other AI applications.</li>
      </ol>
    `,
    theory: `
      <p><strong>Bayes' Theorem</strong> updates the probability of hypothesis <code>H</code> given new evidence <code>E</code>:</p>
      <p><code>P(H | E) = [ P(E | H) · P(H) ] / [ P(E | H)P(H) + P(E | ¬H)P(¬H) ]</code></p>
      <ul>
        <li><strong>Prior <code>P(H)</code>:</strong> Base rate before observing evidence.</li>
        <li><strong>Likelihood <code>P(E | H)</code> &amp; False Positive <code>P(E | ¬H)</code>:</strong> How strongly evidence distinguishes <code>H</code> from <code>¬H</code>.</li>
        <li><strong>Applications:</strong> Powers <em>Medical Diagnosis</em> (sequential test confirmation) and <em>Naive Bayes Spam Filtering</em> (classifying emails from keyword likelihoods).</li>
      </ul>
    `,
    code: `"""Experiment 8: Bayesian Inference for Medical Diagnosis & Email Spam Filtering."""


def bayes_theorem(prior_h: float, p_e_given_h: float, p_e_given_not_h: float) -> tuple[float, float]:
    """Return (marginal P(E), posterior P(H|E))."""
    p_e = (p_e_given_h * prior_h) + (p_e_given_not_h * (1.0 - prior_h))
    posterior = 0.0 if p_e == 0.0 else (p_e_given_h * prior_h) / p_e
    return p_e, posterior


def medical_diagnosis_demo():
    print("=== Application 1: Medical Diagnosis (Sequential Test Updating) ===")
    prior = 0.01  # 1% disease prevalence
    tests = [
        ("Rapid Antigen (+)", 0.99, 0.05),
        ("Confirmatory PCR (+)", 0.98, 0.02),
    ]
    for name, sens, fpr in tests:
        p_e, post = bayes_theorem(prior, sens, fpr)
        decision = "TREAT / ISOLATE" if post >= 0.80 else "ORDER CONFIRMATORY TEST"
        print(
            f"  {name:<22s} | Prior={prior:.4f}, P(E)={p_e:.5f} -> "
            f"Posterior={post:.5f} ({post * 100:.2f}%) | Action: {decision}"
        )
        prior = post
    print()


def spam_filter_demo():
    print("=== Application 2: Bayesian Email Spam Filtering ===")
    p_spam = 0.30  # 30% of incoming emails are spam
    word_likelihoods = {
        "free": (0.80, 0.05),     # P(word|Spam), P(word|Ham)
        "winner": (0.70, 0.02),
        "invoice": (0.15, 0.40),
    }
    observed_words = ["free", "winner"]
    belief = p_spam
    for word in observed_words:
        p_w_spam, p_w_ham = word_likelihoods[word]
        _, belief = bayes_theorem(belief, p_w_spam, p_w_ham)
        print(f"  Observed keyword '{word}' -> Updated P(Spam | words) = {belief * 100:.2f}%")

    verdict = "SPAM (Quarantine)" if belief >= 0.90 else "HAM (Inbox)"
    print(f"Final Decision: {verdict} (Spam Probability = {belief * 100:.2f}%)")


if __name__ == "__main__":
    medical_diagnosis_demo()
    spam_filter_demo()`,
    sampleOutput: `=== Application 1: Medical Diagnosis (Sequential Test Updating) ===
  Rapid Antigen (+)      | Prior=0.0100, P(E)=0.05940 -> Posterior=0.16667 (16.67%) | Action: ORDER CONFIRMATORY TEST
  Confirmatory PCR (+)   | Prior=0.1667, P(E)=0.18000 -> Posterior=0.90741 (90.74%) | Action: TREAT / ISOLATE

=== Application 2: Bayesian Email Spam Filtering ===
  Observed keyword 'free' -> Updated P(Spam | words) = 87.27%
  Observed keyword 'winner' -> Updated P(Spam | words) = 99.59%
Final Decision: SPAM (Quarantine) (Spam Probability = 99.59%)`,
    conclusion:
      "Bayes' Theorem accurately computed posterior probabilities from priors and likelihoods across both Medical Diagnosis (16.67% → 90.74% across sequential tests) and Spam Filtering (30.00% → 99.59% across observed keywords), supporting practical threshold-based decisions.",
  },
  {
    id: 'exp9',
    number: 9,
    shortTitle: 'Rule-Based Expert System',
    title: 'Experiment 9: Design and Implementation of an IF–THEN Rule-Based Medical Expert System',
    objective: `
      <ol>
        <li>To understand the architecture and functioning of rule-based expert systems.</li>
        <li>To design and implement IF-THEN rules for knowledge representation.</li>
        <li>To develop an inference engine that processes rules and facts.</li>
        <li>To create a practical medical diagnosis expert system using rules.</li>
        <li>To demonstrate forward chaining methodology in expert systems.</li>
      </ol>
    `,
    theory: `
      <p>A <strong>Rule-Based Expert System</strong> comprises a <strong>Knowledge Base (IF–THEN rules)</strong>, <strong>Working Memory (facts)</strong>, and a <strong>Forward-Chaining Inference Engine</strong>.</p>
      <ul>
        <li><strong>Forward Chaining:</strong> Data-driven reasoning starting from observed symptoms, firing satisfied rules to assert intermediate facts into working memory across cycles until a final diagnosis and treatment advice are derived.</li>
        <li><strong>Explanation Facility:</strong> Tracks every fired rule and matched antecedent to justify conclusions transparently.</li>
      </ul>
    `,
    code: `"""Experiment 9: Multi-Cycle Forward-Chaining IF-THEN Medical Expert System."""


class ForwardChainingExpertSystem:
    """Architecture: Knowledge Base + Working Memory + Forward-Chaining Engine."""

    def __init__(self):
        self.knowledge_base = [
            {
                "id": "R1",
                "if": {"fever", "cough"},
                "then": "respiratory_syndrome",
                "desc": "IF fever AND cough THEN respiratory_syndrome",
            },
            {
                "id": "R2",
                "if": {"respiratory_syndrome", "loss_of_taste"},
                "then": "diagnosis:COVID-19",
                "desc": "IF respiratory_syndrome AND loss_of_taste THEN diagnosis:COVID-19",
            },
            {
                "id": "R3",
                "if": {"respiratory_syndrome", "fatigue"},
                "then": "diagnosis:Influenza",
                "desc": "IF respiratory_syndrome AND fatigue THEN diagnosis:Influenza",
            },
            {
                "id": "R4",
                "if": {"sore_throat", "runny_nose"},
                "then": "diagnosis:Common_Cold",
                "desc": "IF sore_throat AND runny_nose THEN diagnosis:Common_Cold",
            },
            {
                "id": "R5",
                "if": {"diagnosis:COVID-19"},
                "then": "advice:Isolate, take PCR test & monitor SpO2",
                "desc": "IF diagnosis:COVID-19 THEN advice:Isolate & PCR test",
            },
            {
                "id": "R6",
                "if": {"diagnosis:Influenza"},
                "then": "advice:Rest, fluids & antiviral consultation",
                "desc": "IF diagnosis:Influenza THEN advice:Rest & fluids",
            },
        ]

    def forward_chain(self, initial_facts: list[str]):
        working_memory = set(initial_facts)
        fired_rules = set()
        trace = []
        cycle = 1

        while True:
            cycle_facts = set(working_memory)
            fired_this_cycle = False
            for rule in self.knowledge_base:
                rid = rule["id"]
                if rid not in fired_rules and rule["if"].issubset(cycle_facts):
                    fired_rules.add(rid)
                    if rule["then"] not in working_memory:
                        working_memory.add(rule["then"])
                        trace.append(f"Cycle {cycle} | Fired [{rid}]: {rule['desc']} => Asserted '{rule['then']}'")
                        fired_this_cycle = True
            if not fired_this_cycle:
                break
            cycle += 1

        diagnoses = sorted(f.split(":", 1)[1] for f in working_memory if f.startswith("diagnosis:"))
        advice = sorted(f.split(":", 1)[1] for f in working_memory if f.startswith("advice:"))
        return working_memory, trace, diagnoses, advice


if __name__ == "__main__":
    expert_sys = ForwardChainingExpertSystem()
    symptoms = ["fever", "cough", "loss_of_taste"]
    print("Initial Patient Symptoms:", symptoms)

    wm, log, diagnoses, advice = expert_sys.forward_chain(symptoms)
    print("\\n=== Forward Chaining Execution Trace ===")
    for entry in log:
        print(" ", entry)

    print("\\nFinal Working Memory:", sorted(wm))
    print("Inferred Diagnosis  :", diagnoses)
    print("Recommended Advice  :", advice)`,
    sampleOutput: `Initial Patient Symptoms: ['fever', 'cough', 'loss_of_taste']

=== Forward Chaining Execution Trace ===
  Cycle 1 | Fired [R1]: IF fever AND cough THEN respiratory_syndrome => Asserted 'respiratory_syndrome'
  Cycle 2 | Fired [R2]: IF respiratory_syndrome AND loss_of_taste THEN diagnosis:COVID-19 => Asserted 'diagnosis:COVID-19'
  Cycle 3 | Fired [R5]: IF diagnosis:COVID-19 THEN advice:Isolate & PCR test => Asserted 'advice:Isolate, take PCR test & monitor SpO2'

Final Working Memory: ['advice:Isolate, take PCR test & monitor SpO2', 'cough', 'diagnosis:COVID-19', 'fever', 'loss_of_taste', 'respiratory_syndrome']
Inferred Diagnosis  : ['COVID-19']
Recommended Advice  : ['Isolate, take PCR test & monitor SpO2']`,
    conclusion:
      'A complete IF–THEN rule-based Medical Expert System was constructed with separated Knowledge Base, Working Memory, and a multi-cycle Forward-Chaining Inference Engine capable of chaining intermediate assertions to final diagnoses and clinical advice.',
  },
  {
    id: 'exp10',
    number: 10,
    shortTitle: 'Fuzzy Logic Controller',
    title: 'Experiment 10: Simulation of a Fuzzy Logic Controller (Temperature & Humidity Fan Speed)',
    objective: `
      <ol>
        <li>To understand fuzzy logic and fuzzy sets as an approach to handle uncertainty and imprecision.</li>
        <li>To learn how membership functions represent fuzzy concepts (e.g., "cold," "warm," "hot").</li>
        <li>To design and implement fuzzy inference systems (FIS) for decision-making.</li>
        <li>To create a practical fuzzy controller for automated systems like temperature control or fan speed regulation.</li>
        <li>To demonstrate how fuzzy logic enables intuitive reasoning similar to human thought.</li>
      </ol>
    `,
    theory: `
      <p>A <strong>Fuzzy Inference System (FIS)</strong> models human-like linguistic reasoning over continuous sensor values instead of rigid binary thresholds:</p>
      <ul>
        <li><strong>Fuzzification:</strong> Triangular and trapezoidal membership functions assign degrees in <code>[0, 1]</code> to linguistic terms (<code>Cold, Warm, Hot</code> and <code>Low, Medium, High</code>).</li>
        <li><strong>Fuzzy Rule Evaluation &amp; Aggregation:</strong> Evaluates human-readable rules using <code>min</code> (AND) and aggregates output sets via <code>max</code>.</li>
        <li><strong>Defuzzification (Centroid):</strong> Converts the aggregated fuzzy curve back into a crisp fan speed percentage <code>z* = Σ(z·μ(z)) / Σμ(z)</code>.</li>
      </ul>
    `,
    code: `"""Experiment 10: Mamdani Fuzzy Inference System (FIS) for Fan Speed Regulation."""


def triangular_mf(x: float, a: float, b: float, c: float) -> float:
    if x <= a or x >= c:
        return 0.0
    if x == b:
        return 1.0
    return (x - a) / (b - a) if x < b else (c - x) / (c - b)


def trapezoidal_mf(x: float, a: float, b: float, c: float, d: float) -> float:
    if x <= a or x >= d:
        return 0.0
    if b <= x <= c:
        return 1.0
    return (x - a) / (b - a) if x < b else (d - x) / (d - c)


def fuzzify(temp: float, humidity: float):
    temp_sets = {
        "Cold": trapezoidal_mf(temp, -10, 0, 15, 22),
        "Warm": triangular_mf(temp, 18, 27, 36),
        "Hot": trapezoidal_mf(temp, 30, 38, 50, 60),
    }
    hum_sets = {
        "Low": trapezoidal_mf(humidity, -10, 0, 25, 45),
        "Medium": triangular_mf(humidity, 30, 55, 80),
        "High": trapezoidal_mf(humidity, 65, 85, 100, 110),
    }
    return temp_sets, hum_sets


def fuzzy_fan_controller(temp: float, humidity: float):
    t, h = fuzzify(temp, humidity)
    rules = [
        ("Cold", "Low", "Slow"), ("Cold", "Medium", "Slow"), ("Cold", "High", "Moderate"),
        ("Warm", "Low", "Slow"), ("Warm", "Medium", "Moderate"), ("Warm", "High", "Fast"),
        ("Hot", "Low", "Moderate"), ("Hot", "Medium", "Fast"), ("Hot", "High", "Fast"),
    ]

    out = {"Slow": 0.0, "Moderate": 0.0, "Fast": 0.0}
    active = []
    for t_lbl, h_lbl, fan_lbl in rules:
        w = min(t[t_lbl], h[h_lbl])
        if w > 0.0:
            out[fan_lbl] = max(out[fan_lbl], w)
            active.append((f"{t_lbl}+{h_lbl}->{fan_lbl}", round(w, 3)))

    num = den = 0.0
    for z in range(101):
        mu = max(
            min(out["Slow"], trapezoidal_mf(z, -10, 0, 25, 45)),
            min(out["Moderate"], triangular_mf(z, 25, 50, 75)),
            min(out["Fast"], trapezoidal_mf(z, 55, 75, 100, 110)),
        )
        num += z * mu
        den += mu

    crisp_speed = round(num / den, 2) if den else 0.0
    return t, h, active, crisp_speed


if __name__ == "__main__":
    scenarios = [
        ("Cool Morning", 16, 35),
        ("Pleasant Room", 26, 55),
        ("Warm & Humid", 34, 70),
        ("Very Hot Afternoon", 42, 85),
    ]
    print("=== Fuzzy Fan Speed Controller Simulation ===")
    for label, temp, hum in scenarios:
        t_mf, h_mf, active, speed = fuzzy_fan_controller(temp, hum)
        t_fmt = {k: round(v, 2) for k, v in t_mf.items()}
        print(f"[{label:<18s}] Temp={temp}C {t_fmt}, Hum={hum}% -> Rules={active} -> Fan Speed = {speed:5.2f}%")`,
    sampleOutput: `=== Fuzzy Fan Speed Controller Simulation ===
[Cool Morning      ] Temp=16C {'Cold': 0.86, 'Warm': 0.0, 'Hot': 0.0}, Hum=35% -> Rules=[('Cold+Low->Slow', 0.5), ('Cold+Medium->Slow', 0.2)] -> Fan Speed = 19.85%
[Pleasant Room     ] Temp=26C {'Cold': 0.0, 'Warm': 0.89, 'Hot': 0.0}, Hum=55% -> Rules=[('Warm+Medium->Moderate', 0.889)] -> Fan Speed = 50.00%
[Warm & Humid      ] Temp=34C {'Cold': 0.0, 'Warm': 0.22, 'Hot': 0.5}, Hum=70% -> Rules=[('Warm+Medium->Moderate', 0.222), ('Warm+High->Fast', 0.222), ('Hot+Medium->Fast', 0.4), ('Hot+High->Fast', 0.25)] -> Fan Speed = 69.17%
[Very Hot Afternoon] Temp=42C {'Cold': 0.0, 'Warm': 0.0, 'Hot': 1.0}, Hum=85% -> Rules=[('Hot+High->Fast', 1.0)] -> Fan Speed = 82.28%`,
    conclusion:
      'The Mamdani Fuzzy Inference System represented linguistic concepts ("Cold", "Warm", "Hot") smoothly through membership functions and regulated fan speed proportionally from 19.85% to 82.28% across scenarios, demonstrating intuitive human-like control.',
  },
];

root.AILab = Object.assign(root.AILab || {}, { EXPERIMENTS });
})(globalThis);
