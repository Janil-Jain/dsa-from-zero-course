#include <iostream>
#include <string>
#include <vector>
using namespace std;

// '#' is a wall, '.' is open, 'S' is the start, 'E' is the exit.
vector<string> maze = {
    "S...#",
    ".##.#",
    "...##",
    ".####",
    "....E"
};
const int N = 5;
bool on_path[N][N] = {};   // true while a cell is part of the current path

// Directions are tried in a fixed order: right, down, left, up.
int dr[4] = {0, 1, 0, -1};
int dc[4] = {1, 0, -1, 0};

// [core]
bool solve(int r, int c) {
    if (r < 0 || c < 0 || r >= N || c >= N) return false;  // outside the grid
    if (maze[r][c] == '#' || on_path[r][c]) return false;  // wall or already used

    on_path[r][c] = true;                 // choose: step into this cell
    if (maze[r][c] == 'E') return true;   // reached the exit

    for (int d = 0; d < 4; d++) {         // explore each direction
        if (solve(r + dr[d], c + dc[d])) return true;
    }

    on_path[r][c] = false;                // un-choose: dead end, step back
    return false;
}
// [/core]

int main() {
    if (solve(0, 0)) {
        cout << "Path found (* marks the path):\n";
        for (int r = 0; r < N; r++) {
            for (int c = 0; c < N; c++) {
                cout << (on_path[r][c] ? '*' : maze[r][c]);
            }
            cout << "\n";
        }
    } else {
        cout << "No path exists\n";
    }
    return 0;
}
