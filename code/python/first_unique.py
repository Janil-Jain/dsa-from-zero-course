# [core:brute]
# Basic approach: for every character, count it by scanning the whole
# string again. Two nested loops: O(n^2) time.
def first_unique_brute(s):
    for i in range(len(s)):
        count = 0
        for j in range(len(s)):
            if s[j] == s[i]:
                count += 1
        if count == 1:
            return i
    return -1
# [/core]


# [core:better]
# Improved approach: count every character once, then find the first
# character whose count is 1. Two separate passes: O(n) time.
def first_unique(s):
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    for i in range(len(s)):
        if count[s[i]] == 1:
            return i
    return -1
# [/core]


for s in ["swiss", "level", "aabb", "z"]:
    brute = first_unique_brute(s)
    fast = first_unique(s)
    if fast == -1:
        agrees = "yes" if brute == -1 else "no"
        print(f"{s} -> no unique character (brute force agrees: {agrees})")
    else:
        agrees = "yes" if brute == fast else "no"
        print(f"{s} -> '{s[fast]}' at index {fast} (brute force agrees: {agrees})")
