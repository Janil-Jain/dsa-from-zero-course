#include <stdio.h>

void print_array(int arr[], int n) {
    printf("[");
    for (int i = 0; i < n; i++) {
        printf("%d", arr[i]);
        if (i < n - 1) printf(", ");
    }
    printf("]\n");
}

// [core]
void selection_sort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min_index = i;                 /* assume the first unsorted is smallest */
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_index]) {
                min_index = j;             /* found a smaller value */
            }
        }
        if (min_index != i) {              /* one swap per pass at most */
            int temp = arr[i];
            arr[i] = arr[min_index];
            arr[min_index] = temp;
        }
    }
}
// [/core]

int main(void) {
    int arr[] = {5, 2, 8, 1, 9, 3};
    int n = 6;
    printf("Before: ");
    print_array(arr, n);
    selection_sort(arr, n);
    printf("After:  ");
    print_array(arr, n);
    return 0;
}
