#include <stdio.h>

// [core]
/* arr must be sorted in increasing order. Returns index or -1. */
int binary_search(int arr[], int n, int target) {
    int low = 0;
    int high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;   /* avoids overflow of low + high */
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;                  /* target can only be on the right */
        } else {
            high = mid - 1;                 /* target can only be on the left */
        }
    }
    return -1;
}
// [/core]

int main(void) {
    int arr[] = {3, 8, 12, 17, 23, 31, 38, 45, 52};
    int n = 9;
    printf("binary_search(38) = %d\n", binary_search(arr, n, 38));
    printf("binary_search(20) = %d\n", binary_search(arr, n, 20));
    return 0;
}
