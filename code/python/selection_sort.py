# [core]
def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_index = i                  # assume the first unsorted is smallest
        for j in range(i + 1, n):
            if arr[j] < arr[min_index]:
                min_index = j          # found a smaller value
        if min_index != i:             # one swap per pass at most
            arr[i], arr[min_index] = arr[min_index], arr[i]
# [/core]


arr = [5, 2, 8, 1, 9, 3]
print("Before:", arr)
selection_sort(arr)
print("After: ", arr)
