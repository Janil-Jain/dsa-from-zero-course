#include <stdio.h>

/*
 * C has no built-in hash map. When every value is a small non-negative
 * integer, we can use the value itself as the index into an array.
 * This is called direct addressing. It only works because we ASSUME
 * every value lies between 0 and MAX_VALUE.
 */
#define MAX_VALUE 100

void print_array(int arr[], int n) {
    printf("[");
    for (int i = 0; i < n; i++) {
        printf("%d", arr[i]);
        if (i < n - 1) printf(", ");
    }
    printf("]");
}

int main(void) {
    int arr[] = {5, 2, 5, 3, 2, 5, 4, 3, 2, 2};
    int n = sizeof(arr) / sizeof(arr[0]);

    // [core:count]
    int freq[MAX_VALUE + 1] = {0};   /* freq[v] = how many times v appears */
    for (int i = 0; i < n; i++) {
        freq[arr[i]]++;
    }
    // [/core]

    for (int v = 0; v <= MAX_VALUE; v++) {
        if (freq[v] > 0) printf("%d appears %d time(s)\n", v, freq[v]);
    }

    int data[] = {3, 1, 4, 1, 5};
    int m = 5;
    // [core:duplicate]
    int seen[MAX_VALUE + 1] = {0};   /* seen[v] is 1 once v has appeared */
    int duplicate = -1;
    for (int i = 0; i < m; i++) {
        if (seen[data[i]]) {
            duplicate = data[i];
            break;
        }
        seen[data[i]] = 1;
    }
    // [/core]
    printf("First duplicate in ");
    print_array(data, m);
    printf(": %d\n", duplicate);
    return 0;
}
