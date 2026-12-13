# [core]
# Returns the index of target, or -1 if it is not in the list.
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1
# [/core]


arr = [3, 8, 12, 17, 23, 31, 38, 45, 52]
print("linear_search(38) =", linear_search(arr, 38))
print("linear_search(20) =", linear_search(arr, 20))
