arr = [5, 2, 5, 3, 2, 5, 4, 3, 2, 2]

# [core:count]
freq = {}                          # a dict is Python's hash map
for x in arr:
    if x in freq:
        freq[x] += 1
    else:
        freq[x] = 1                # first time we see x
# [/core]

for value in sorted(freq):
    print(f"{value} appears {freq[value]} time(s)")

data = [3, 1, 4, 1, 5]
# [core:duplicate]
seen = set()                       # a set stores keys only, no values
duplicate = -1
for x in data:
    if x in seen:                  # average O(1) membership test
        duplicate = x
        break
    seen.add(x)
# [/core]
print(f"First duplicate in {data}: {duplicate}")
