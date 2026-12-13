# [core]
def bubble_sort(arr):
    n = len(arr)
    for p in range(n - 1):
        swapped = False
        # after each pass the largest remaining value is in place,
        # so the inner loop can stop one position earlier
        for j in range(n - 1 - p):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]   # swap
                swapped = True
        if not swapped:
            break                      # no swaps: already sorted
# [/core]


arr = [5, 2, 8, 1, 9, 3]
print("Before:", arr)
bubble_sort(arr)
print("After: ", arr)
