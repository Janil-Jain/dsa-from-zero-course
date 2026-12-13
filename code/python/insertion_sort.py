# [core]
def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]                   # the element to insert
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]        # shift larger values right
            j -= 1
        arr[j + 1] = key               # drop key into the gap
# [/core]


arr = [5, 2, 8, 1, 9, 3]
print("Before:", arr)
insertion_sort(arr)
print("After: ", arr)
