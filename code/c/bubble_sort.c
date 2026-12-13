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
void bubble_sort(int arr[], int n) {
    for (int pass = 0; pass < n - 1; pass++) {
        int swapped = 0;
        /* after each pass the largest remaining value is in place,
           so the inner loop can stop one position earlier */
        for (int j = 0; j < n - 1 - pass; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        if (!swapped) break;   /* no swaps: already sorted */
    }
}
// [/core]

int main(void) {
    int arr[] = {5, 2, 8, 1, 9, 3};
    int n = 6;
    printf("Before: ");
    print_array(arr, n);
    bubble_sort(arr, n);
    printf("After:  ");
    print_array(arr, n);
    return 0;
}
