#include <stdio.h>

/*
 * A very small hash map from value -> index, written by hand because
 * C has no built-in one. It uses "linear probing": if a slot is taken
 * by a different key (a collision), try the next slot.
 * Assumption: fewer than TABLE_SIZE elements are stored.
 */
#define TABLE_SIZE 101

int keys[TABLE_SIZE];
int vals[TABLE_SIZE];
int used[TABLE_SIZE];   /* globals start as 0, so every slot starts empty */

int hash_of(int key) {
    int h = key % TABLE_SIZE;
    if (h < 0) h += TABLE_SIZE;       /* keep negative keys in range */
    return h;
}

void put(int key, int value) {
    int h = hash_of(key);
    while (used[h] && keys[h] != key) {
        h = (h + 1) % TABLE_SIZE;     /* collision: try the next slot */
    }
    keys[h] = key;
    vals[h] = value;
    used[h] = 1;
}

/* Returns the stored index for key, or -1 if key is not present. */
int get(int key) {
    int h = hash_of(key);
    while (used[h]) {
        if (keys[h] == key) return vals[h];
        h = (h + 1) % TABLE_SIZE;
    }
    return -1;
}

// [core]
void two_sum(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        int need = target - arr[i];       /* the complement we are looking for */
        int j = get(need);
        if (j != -1) {
            printf("Pair found: indices %d and %d (%d + %d = %d)\n",
                   j, i, arr[j], arr[i], target);
            return;
        }
        put(arr[i], i);                   /* remember this value and its index */
    }
    printf("No pair adds up to %d\n", target);
}
// [/core]

int main(void) {
    int arr[] = {2, 6, 5, 8, 11};
    two_sum(arr, 5, 14);
    return 0;
}
