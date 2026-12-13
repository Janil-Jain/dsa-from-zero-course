#include <stdio.h>

// [core]
/* Returns the index of target, or -1 if it is not in the array. */
int linear_search(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}
// [/core]

int main(void) {
    int arr[] = {3, 8, 12, 17, 23, 31, 38, 45, 52};
    int n = 9;
    printf("linear_search(38) = %d\n", linear_search(arr, n, 38));
    printf("linear_search(20) = %d\n", linear_search(arr, n, 20));
    return 0;
}
