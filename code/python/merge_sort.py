# [core:merge]
# Merge two sorted lists into one new sorted list.
def merge(left, right):
    result = []
    i = 0                              # next unused element of left
    j = 0                              # next unused element of right
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:        # <= keeps equal values in order
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])            # leftovers (at most one is non-empty)
    result.extend(right[j:])
    return result
# [/core]


# [core:sort]
def merge_sort(arr):
    if len(arr) <= 1:                  # base case: 0 or 1 element
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])       # sort the left half
    right = merge_sort(arr[mid:])      # sort the right half
    return merge(left, right)          # combine the two halves
# [/core]


arr = [38, 27, 43, 3, 9, 82, 10, 19]
print("Before:", arr)
arr = merge_sort(arr)
print("After: ", arr)
