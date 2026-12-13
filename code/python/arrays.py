# A Python list is a resizable array of references to objects.


# [core:insert]
# Written by hand to show the shifting. arr.insert(index, value)
# does the same work for you, so it is also O(n).
def insert_at(arr, index, value):
    arr.append(None)                      # make room at the end
    for i in range(len(arr) - 1, index, -1):
        arr[i] = arr[i - 1]               # shift right, starting from the end
    arr[index] = value
# [/core]


# [core:delete]
def delete_at(arr, index):
    for i in range(index, len(arr) - 1):
        arr[i] = arr[i + 1]               # shift left to close the gap
    arr.pop()                             # drop the now-duplicate last slot
# [/core]


arr = [7, 3, 9, 1, 5]

print("Element at index 2:", arr[2])      # access: O(1)

arr[3] = 6                                # update: O(1)
print("After arr[3] = 6:", arr)

# [core:traverse]
total = 0                                 # traversal: O(n)
for i in range(len(arr)):
    total += arr[i]
# [/core]
print("Sum of elements:", total)

insert_at(arr, 1, 4)
print("After inserting 4 at index 1:", arr)

delete_at(arr, 3)
print("After deleting index 3:", arr)
