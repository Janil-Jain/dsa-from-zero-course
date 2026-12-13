# [core]
# arr must be sorted in increasing order. Returns index or -1.
def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2        # Python integers do not overflow
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1              # target can only be on the right
        else:
            high = mid - 1             # target can only be on the left
    return -1
# [/core]


arr = [3, 8, 12, 17, 23, 31, 38, 45, 52]
print("binary_search(38) =", binary_search(arr, 38))
print("binary_search(20) =", binary_search(arr, 20))
