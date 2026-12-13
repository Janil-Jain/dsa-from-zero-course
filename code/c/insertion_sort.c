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
void insertion_sort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];                  /* the element to insert */
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];           /* shift larger values right */
            j--;
        }
        arr[j + 1] = key;                  /* drop key into the gap */
    }
}
// [/core]

int main(void) {
    int arr[] = {5, 2, 8, 1, 9, 3};
    int n = 6;
    printf("Before: ");
    print_array(arr, n);
    insertion_sort(arr, n);
    printf("After:  ");
    print_array(arr, n);
    return 0;
}
