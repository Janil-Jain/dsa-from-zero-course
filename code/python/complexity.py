# [core:loop]
# O(n): the loop body runs n times
def sum_loop(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total
# [/core]


# [core:formula]
# O(1): the same few operations, whatever n is
def sum_formula(n):
    return n * (n + 1) // 2
# [/core]


# [core:pairs]
# O(n^2): every pair (i, j) with i < j is visited once
def count_pairs(n):
    pairs = 0
    for i in range(n):
        for j in range(i + 1, n):
            pairs += 1
    return pairs
# [/core]


n = 1000
print(f"sum_loop({n}) = {sum_loop(n)}")
print(f"sum_formula({n}) = {sum_formula(n)}")
print(f"count_pairs({n}) = {count_pairs(n)}")
