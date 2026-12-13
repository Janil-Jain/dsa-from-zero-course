# [core]
def two_sum(arr, target):
    seen = {}                          # value -> index where we saw it
    for i in range(len(arr)):
        need = target - arr[i]         # the complement we are looking for
        if need in seen:
            j = seen[need]
            print(f"Pair found: indices {j} and {i} "
                  f"({arr[j]} + {arr[i]} = {target})")
            return
        seen[arr[i]] = i               # remember this value and its index
    print(f"No pair adds up to {target}")
# [/core]


two_sum([2, 6, 5, 8, 11], 14)
