# [core:count]
def count_char(s, target):
    count = 0
    for i in range(len(s)):
        if s[i] == target:
            count += 1
    return count
# [/core]


# [core:palindrome]
def is_palindrome(s):
    left = 0
    right = len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True
# [/core]


# [core:compare]
# Negative if a comes first, 0 if equal, positive if b comes first.
# (Python already supports a < b; this shows how it works.)
def compare_strings(a, b):
    i = 0
    while i < len(a) and i < len(b):
        if a[i] != b[i]:
            return ord(a[i]) - ord(b[i])  # first mismatch decides
        i += 1
    return len(a) - len(b)                # the shorter one comes first
# [/core]


word = "LEVEL"
n = len(word)
print("Length:", n)
print("First character:", word[0])
print("Last character:", word[n - 1])
print("Count of 'E':", count_char(word, "E"))
print("Palindrome:", "yes" if is_palindrome(word) else "no")

result = compare_strings("CART", "CARE")
if result < 0:
    print("CART comes before CARE")
elif result > 0:
    print("CARE comes before CART")
else:
    print("The strings are equal")
