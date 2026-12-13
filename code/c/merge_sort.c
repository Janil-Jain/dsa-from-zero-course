#include <stdio.h>

void print_array(int arr[], int n) {
    printf("[");
    for (int i = 0; i < n; i++) {
        printf("%d", arr[i]);
        if (i < n - 1) printf(", ");
    }
    printf("]\n");
}

// [core:merge]
/* Merge the sorted halves arr[left..mid] and arr[mid+1..right]. */
void merge(int arr[], int temp[], int left, int mid, int right) {
    int i = left;        /* next unused element of the left half  */
    int j = mid + 1;     /* next unused element of the right half */
    int k = left;        /* next free position in temp            */
    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {          /* <= keeps equal values in order */
            temp[k] = arr[i];
            i++;
        } else {
            temp[k] = arr[j];
            j++;
        }
        k++;
    }
    while (i <= mid)   { temp[k] = arr[i]; i++; k++; }   /* leftovers */
    while (j <= right) { temp[k] = arr[j]; j++; k++; }
    for (k = left; k <= right; k++) {
        arr[k] = temp[k];                /* copy the merged run back */
    }
}
// [/core]

// [core:sort]
void merge_sort(int arr[], int temp[], int left, int right) {
    if (left >= right) return;           /* base case: 0 or 1 element */
    int mid = left + (right - left) / 2;
    merge_sort(arr, temp, left, mid);    /* sort the left half  */
    merge_sort(arr, temp, mid + 1, right);  /* sort the right half */
    merge(arr, temp, left, mid, right);  /* combine the two halves */
}
// [/core]

int main(void) {
    int arr[] = {38, 27, 43, 3, 9, 82, 10, 19};
    int temp[8];
    int n = 8;
    printf("Before: ");
    print_array(arr, n);
    merge_sort(arr, temp, 0, n - 1);
    printf("After:  ");
    print_array(arr, n);
    return 0;
}
