# '#' is a wall, '.' is open, 'S' is the start, 'E' is the exit.
maze = [
    "S...#",
    ".##.#",
    "...##",
    ".####",
    "....E",
]
N = 5
on_path = [[False] * N for _ in range(N)]

# Directions are tried in a fixed order: right, down, left, up.
DIRECTIONS = [(0, 1), (1, 0), (0, -1), (-1, 0)]


# [core]
def solve(r, c):
    if r < 0 or c < 0 or r >= N or c >= N:      # outside the grid
        return False
    if maze[r][c] == "#" or on_path[r][c]:      # wall or already used
        return False

    on_path[r][c] = True                        # choose: step into this cell
    if maze[r][c] == "E":                       # reached the exit
        return True

    for dr, dc in DIRECTIONS:                   # explore each direction
        if solve(r + dr, c + dc):
            return True

    on_path[r][c] = False                       # un-choose: dead end, step back
    return False
# [/core]


if solve(0, 0):
    print("Path found (* marks the path):")
    for r in range(N):
        row = ""
        for c in range(N):
            row += "*" if on_path[r][c] else maze[r][c]
        print(row)
else:
    print("No path exists")
