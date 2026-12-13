#include <stdio.h>

#define CAPACITY 8   /* a C array has a fixed size chosen in advance */

void print_array(int arr[], int size) {
    printf("[");
    for (int i = 0; i < size; i++) {
        printf("%d", arr[i]);
        if (i < size - 1) printf(", ");
    }
    printf("]\n");
}

// [core:insert]
/* Insert value at position index. Returns the new size. */
int insert_at(int arr[], int size, int index, int value) {
    for (int i = size; i > index; i--) {
        arr[i] = arr[i - 1];          /* shift right, starting from the end */
    }
    arr[index] = value;
    return size + 1;
}
// [/core]

// [core:delete]
/* Delete the element at position index. Returns the new size. */
int delete_at(int arr[], int size, int index) {
    for (int i = index; i < size - 1; i++) {
        arr[i] = arr[i + 1];          /* shift left to close the gap */
    }
    return size - 1;
}
// [/core]

int main(void) {
    int arr[CAPACITY] = {7, 3, 9, 1, 5};
    int size = 5;                     /* how many slots are in use */

    printf("Element at index 2: %d\n", arr[2]);      /* access: O(1) */

    arr[3] = 6;                                      /* update: O(1) */
    printf("After arr[3] = 6: ");
    print_array(arr, size);

    // [core:traverse]
    int sum = 0;                                     /* traversal: O(n) */
    for (int i = 0; i < size; i++) {
        sum += arr[i];
    }
    // [/core]
    printf("Sum of elements: %d\n", sum);

    if (size < CAPACITY) {
        size = insert_at(arr, size, 1, 4);
    }
    printf("After inserting 4 at index 1: ");
    print_array(arr, size);

    size = delete_at(arr, size, 3);
    printf("After deleting index 3: ");
    print_array(arr, size);
    return 0;
}
