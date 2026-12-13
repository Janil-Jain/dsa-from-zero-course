#include <stdio.h>

#define N 5

/* '#' is a wall, '.' is open, 'S' is the start, 'E' is the exit. */
char maze[N][N + 1] = {
    "S...#",
    ".##.#",
    "...##",
    ".####",
    "....E"
};
int on_path[N][N];   /* 1 while a cell is part of the current path */

/* Directions are tried in a fixed order: right, down, left, up. */
int dr[4] = {0, 1, 0, -1};
int dc[4] = {1, 0, -1, 0};

// [core]
int solve(int r, int c) {
    if (r < 0 || c < 0 || r >= N || c >= N) return 0;   /* outside the grid */
    if (maze[r][c] == '#' || on_path[r][c]) return 0;   /* wall or already used */

    on_path[r][c] = 1;                    /* choose: step into this cell */
    if (maze[r][c] == 'E') return 1;      /* reached the exit */

    for (int d = 0; d < 4; d++) {         /* explore each direction */
        if (solve(r + dr[d], c + dc[d])) return 1;
    }

    on_path[r][c] = 0;                    /* un-choose: dead end, step back */
    return 0;
}
// [/core]

int main(void) {
    if (solve(0, 0)) {
        printf("Path found (* marks the path):\n");
        for (int r = 0; r < N; r++) {
            for (int c = 0; c < N; c++) {
                if (on_path[r][c]) printf("*");
                else printf("%c", maze[r][c]);
            }
            printf("\n");
        }
    } else {
        printf("No path exists\n");
    }
    return 0;
}
