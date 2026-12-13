# Instructor guide

*DSA: From Zero to Understanding* · Student Run Course, IIT Gandhinagar · Instructor: Janil Jain

This guide is generated from the lecture decks (`tools/build_guide.py`). The same text appears in each
slide's speaker notes in `slides/lecture-NN.pptx`. Edit the decks' source in `tools/slides/decks-a.js` and
`tools/slides/decks-b.js`, rebuild, and regenerate this file; do not edit it by hand.

## How to use it

- Each lecture has a slide-by-slide table with a suggested time. The planned total is at most 60 minutes;
  whatever is left is buffer for questions and for slides that take longer than expected.
- **Explain** says what to get across, **Ask** gives a question for the class, **Watch for** names a common
  misconception, and **Answer** gives the solution when a slide poses a problem.
- Slides marked *appendix* are optional (extra code in other languages). They are not part of the 60 minutes.
- The three implementation slides per lecture are timed short on purpose: spend most of that time on the
  language the class uses most; the others are there for reference.
- Practice solutions are at the end of each lecture's section. Students see only the questions.
- The website's Visual Lab animates every algorithm in the course. It is useful for live demos and for
  students revising afterwards.

## Timing overview

| Lecture | Title | Core slides | Planned minutes | Buffer |
|---|---|---|---|---|
| 1 | Introduction to DSA and Complexity Analysis | 18 | 58 | 2 |
| 2 | Arrays and Strings | 18 | 57 | 3 |
| 3 | Hashing and Frequency Counting | 18 | 51 | 9 |
| 4 | Searching Algorithms | 18 | 53 | 7 |
| 5 | Sorting Algorithms: Fundamentals | 17 | 51 | 9 |
| 6 | Merge Sort and Divide and Conquer | 18 | 53 | 7 |
| 7 | Recursion and Backtracking | 18 | 54 | 6 |
| 8 | Linked Lists | 16 | 49 | 11 |
| 9 | Stacks and Queues | 17 | 48 | 12 |
| 10 | Trees, Traversals and Problem-Solving | 18 | 51 | 9 |

## Lecture 1: Introduction to DSA and Complexity Analysis

Planned time: 58 minutes of 60. File: `slides/lecture-01.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Introduction to DSA and Complexity Analysis | 1 (→1) | **Explain:** Introduce yourself and the course: ten one-hour lectures, intuition first, then pseudocode, then C, C++ and Python. Mention the website's Visual Lab for revision. |
| 2 | By the end of this hour you can | 2 (→3) | **Explain:** Read the four goals. Tell students that by the end they should be able to look at a loop and say how its work grows. |
| 3 | Data structures and algorithms | 5 (→8) | **Explain:** Define both terms with the examples. Stress that a data structure is chosen for the operations you need, not for itself.<br>**Ask:** Where have you used a data structure without calling it that? (A list of contacts, a queue at the mess, folders on your laptop.) |
| 4 | Why the choice matters | 4 (→12) | **Explain:** Make the numbers concrete: at a million checks per second A takes a second, B takes microseconds. The gap grows as data grows.<br>**Ask:** Why does B need sorted data? (Discarding half only works if we know which side the number is on.) |
| 5 | How we approach a problem | 3 (→15) | **Explain:** This is the shape of every lecture and of the problem-solving method in Lecture 10.<br>**Watch for:** Students who want the clever solution immediately. Insist on a correct simple version first. |
| 6 | Counting steps | 5 (→20) | **Explain:** Go row by row. For the halving loop, write 16, 8, 4, 2, 1 on the board: 4 halvings for 16. log₂ n is 'how many times can I halve n'. Contrast nested (multiply) with consecutive (add) loops.<br>**Ask:** How many times does the halving loop run for n = 1024? (10.)<br>**Watch for:** Students who think two loops always mean n². |
| 7 | Big-O keeps only how the cost grows | 5 (→25) | **Explain:** The table shows why lower terms stop mattering. Constants are dropped because they depend on the machine and language, not on the algorithm.<br>**Ask:** What is the Big-O of 100n + 5000? (O(n).) Of n²/2? (O(n²).)<br>**Watch for:** Treating Big-O as an exact step count. |
| 8 | Five growth rates you will meet | 5 (→30) | **Explain:** Walk through the curves from flattest to steepest and attach an example to each; every example is a later lecture. The website's Visual Lab has an interactive version with a slider for n.<br>**Ask:** Which curve would you want for a problem with a million inputs? |
| 9 | What the difference looks like | 4 (→34) | **Explain:** This is the slide that convinces people. With n = 10, everything is fast. With a million, O(n²) is hours.<br>**Ask:** An OA problem says n ≤ 10⁵. Is an O(n²) solution likely to pass? (10¹⁰ steps: no.)<br>**Watch for:** The 10⁸ figure is a rough guide only; say so. |
| 10 | Two correct solutions, different costs | 4 (→38) | **Explain:** Derive the formula quickly (pair 1 with n, 2 with n−1: n/2 pairs each summing to n+1). The point is not the trick but the comparison.<br>**Ask:** Is the loop version wrong? (No. Correct, just slower.) |
| 11 | Space complexity | 3 (→41) | **Explain:** Same counting idea, applied to memory. Mention that the input is usually not counted.<br>**Ask:** What extra space does SUM-LOOP use? (O(1).) |
| 12 | Implementation · C | 2 (→43) | **Explain:** long long avoids overflow for large n. The cast makes n * (n + 1) happen in 64 bits. |
| 13 | Implementation · C++ | 1 (→44) | **Explain:** Identical logic to C. Only the input/output differs (cout instead of printf). |
| 14 | Implementation · Python | 1 (→45) | **Explain:** range(1, n + 1) stops before n + 1. // is integer division. |
| 15 | Common mistakes | 3 (→48) | **Explain:** Read each mistake and ask students to explain why it is wrong before revealing the middle column. |
| 16 | Worked problem: find the complexity | 5 (→53) | **Explain:** Cover the right-hand answers and let students work each one for a minute. The first one is the classic trap: the inner loop is not n every time, but the total is still quadratic.<br>**Ask:** Why is the first one still O(n²) even though the inner loop is shorter at the start? |
| 17 | Practice | 3 (→56) | **Explain:** Give students two minutes to write answers, then discuss.<br>**Answer:** (a) O(n³). (b) O(log n): i grows by a factor of 3, about log₃ n iterations; the base does not matter. (c) O(n): n + 100 steps. |
| 18 | Key takeaways | 2 (→58) | **Explain:** Recap and point to the Visual Lab's complexity graph for revision. |

### Practice questions and solutions

**a. for i in 0..n-1: for j in 0..n-1: for k in 0..n-1: count += 1**

Three nested loops of n each: n³ steps, O(n³). Space O(1).

**b. i = 1; while i < n: i = i * 3**

i takes the values 1, 3, 9, 27, ..., so the loop runs about log₃ n times: O(log n). The base of the logarithm does not matter in Big-O.

**c. for i in 0..n-1: print(i);  then  for j in 0..99: print(j)**

n + 100 steps. The second loop is a constant 100, so the total is O(n).

## Lecture 2: Arrays and Strings

Planned time: 57 minutes of 60. File: `slides/lecture-02.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Arrays and Strings | 1 (→1) | **Explain:** Recap Lecture 1 in one sentence: we count how work grows with n. Today we count the cost of array operations. |
| 2 | By the end of this hour you can | 2 (→3) | **Explain:** Read the goals. |
| 3 | What an array is | 4 (→7) | **Explain:** Draw the boxes on the board too. Emphasise 0-based indexing early.<br>**Ask:** If an array has 5 elements, what is the last valid index? (4.) |
| 4 | Indexing: why arr[i] is instant | 4 (→11) | **Explain:** The formula is why indexing starts at 0: the first element is at base + 0.<br>**Watch for:** Students reading arr[5] on a 5-element array. |
| 5 | Traversal: visiting every element | 4 (→15) | **Explain:** Show that the loop variable runs 0..n−1. Mention that max, min and count are the same pattern.<br>**Ask:** Change the loop to find the maximum instead. What starts the running maximum? (A[0].) |
| 6 | Searching an unsorted array | 3 (→18) | **Explain:** This is linear search; Lecture 4 formalises it. |
| 7 | Insertion: making room | 5 (→23) | **Explain:** Ask why we cannot shift from the front: copying 3 into index 2 would destroy 9 before it moves.<br>**Ask:** How many shifts to insert at index 0 of a 1,000-element array? (1,000.) |
| 8 | Deletion: closing the gap | 4 (→27) | **Explain:** Point out the stale value in the last slot: the size variable is what defines the array's contents. |
| 9 | C arrays, C++ vectors and Python lists | 4 (→31) | **Explain:** This answers the common question 'is a Python list an array?'. Close enough for this course: indexed, contiguous references, O(1) access. |
| 10 | Strings are arrays of characters | 4 (→35) | **Explain:** Show the null terminator only for C students; others can ignore it.<br>**Watch for:** Calling strlen inside a loop condition, which makes a simple loop O(n²). |
| 11 | Two pointers: is it a palindrome? | 5 (→40) | **Explain:** Two pointers is a pattern, not just a palindrome trick: reversing an array uses exactly the same loop with a swap.<br>**Ask:** What changes to reverse an array in place? (Swap s[left] and s[right] instead of comparing.) |
| 12 | Implementation · C | 2 (→42) | **Explain:** The caller must check there is room (size < CAPACITY) before inserting into a C array. |
| 13 | Implementation · C++ | 1 (→43) | **Explain:** vector& passes the vector by reference so the function changes the caller's vector. |
| 14 | Implementation · Python | 1 (→44) | **Explain:** append(None) makes room; list.insert does the same shifting internally. |
| 15 | Common mistakes | 3 (→47) | **Explain:** Off-by-one errors are the most common bug in array code. Encourage testing with n = 1. |
| 16 | Worked problem: reverse an array in place | 5 (→52) | **Explain:** Solve it together: start from the palindrome loop and change one line. |
| 17 | Practice | 3 (→55) | **Explain:** Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide.<br>**Answer:** (a) max ← A[0], compare with each later element: O(n). (b) Traverse and test membership in 'aeiou': O(n). (c) Save A[0], shift everything left by one, put the saved value at the end: O(n) time, O(1) space. |
| 18 | Key takeaways | 2 (→57) | **Explain:** Ask students to state each takeaway in their own words before you read it. Check the goals from slide 2 are met and preview the next lecture. Point to the Visual Lab and the code reference for revision. |

### Practice questions and solutions

**a. Find the largest element of an array in one pass.**

max ← A[0]; for i ← 1 to n − 1: if A[i] > max then max ← A[i]. O(n) time, O(1) space. Starting max at A[0] (not 0) handles arrays of negative numbers.

**b. Count the vowels in a string.**

Traverse once; for each character check if it is one of a, e, i, o, u (and uppercase if needed). O(n) time, O(1) space.

**c. Rotate an array left by one position: [1, 2, 3, 4] becomes [2, 3, 4, 1].**

first ← A[0]; for i ← 0 to n − 2: A[i] ← A[i + 1]; A[n − 1] ← first. It is a deletion at index 0 followed by an insertion at the end: O(n) time, O(1) extra space.

## Lecture 3: Hashing and Frequency Counting

Planned time: 51 minutes of 60. File: `slides/lecture-03.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Hashing and Frequency Counting | 1 (→1) | **Explain:** Introduce today's topic and connect it to the previous lecture. Mention that every algorithm today can be replayed step by step in the website's Visual Lab. |
| 2 | By the end of this hour you can | 2 (→3) | **Explain:** Read the goals aloud and link them to the previous lecture. Tell students these are what they should be able to do by the end, and come back to them in the summary. |
| 3 | Searching again and again is slow | 3 (→6) | **Explain:** Motivate hashing as removing repeated searching. Connect to Lecture 2: an array index is instant, a search is not. |
| 4 | Hashing: compute where a key lives | 4 (→10) | **Explain:** Keep the hash function simple (mod). Real hash functions mix the bits of the key more thoroughly, but the idea is the same.<br>**Ask:** Which bucket does 7 go to? (1.) And 9? (0.) |
| 5 | Keys, values, maps and sets | 3 (→13) | **Explain:** C students: show them the direct-address trick (an array indexed by value) and say clearly that it only works for small, non-negative integer keys. |
| 6 | Collisions | 4 (→17) | **Explain:** This is the honest part of hashing: O(1) is an average. Mention that adversarial inputs can force collisions in some languages' hash maps.<br>**Watch for:** Students claiming hash maps are 'always O(1)'. |
| 7 | Frequency counting: dry run | 5 (→22) | **Explain:** Trace three or four rows aloud, then let students predict the rest. The highlighted cell is the count updated in that step.<br>**Ask:** How many map operations did we do? (10, one per element.) |
| 8 | Duplicate detection with a set | 3 (→25) | **Explain:** Same pattern as counting, with a set instead of a map. |
| 9 | Two Sum: the brute-force idea | 3 (→28) | **Explain:** The grid shows every pair once. State the brute force briefly; do not dwell. |
| 10 | Two Sum with a hash map: dry run | 5 (→33) | **Explain:** Go slowly, one row at a time. This is the most important idea of the lecture.<br>**Ask:** With target 4 and array [2, 3], why must we check before storing? (Otherwise 2 would pair with itself.) |
| 11 | Pseudocode | 3 (→36) | **Explain:** Compare the two side by side: same loop, same 'ask, then record' pattern. Two Sum asks a map for a complement; duplicate detection asks a set for membership.<br>**Ask:** What would change to return all duplicates instead of the first? (Do not stop; collect every x already in seen.) |
| 12 | Implementation · C | 2 (→38) | **Explain:** Point out how much code C needs for something C++ and Python provide. That is a property of the language, not of the algorithm. |
| 13 | Implementation · C++ | 1 (→39) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. seen.count(need) checks for a key without inserting it. seen[need] on a missing key would insert a 0, a common bug. |
| 14 | Implementation · Python | 1 (→40) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. need in seen checks the dict's keys. Frequency counting: code/python/frequency.py. |
| 15 | How fast is a hash table really? | 3 (→43) | **Explain:** Be explicit that O(1) is an average that depends on a good hash function and resizing. The worst case is real: if every key collides, the table degenerates into a list.<br>**Watch for:** Saying 'hash maps are O(1)' without qualification in an interview. |
| 16 | Common mistakes | 3 (→46) | **Explain:** Read each mistake and ask the class why it is wrong before revealing the other two columns. These are the errors most often seen in OA submissions. |
| 17 | Practice | 3 (→49) | **Explain:** Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide.<br>**Answer:** (a) Set, first element already present: 7. (b) Count letters up for one string and down for the other; all zero means anagrams. (c) Frequency map, then the key with the largest count. All O(n) expected. |
| 18 | Key takeaways | 2 (→51) | **Explain:** Ask students to state each takeaway in their own words before you read it. Check the goals from slide 2 are met and preview the next lecture. Point to the Visual Lab and the code reference for revision. |
| 19 | Appendix · a hash table in C *(appendix)* | – | Optional. |

### Practice questions and solutions

**a. Return the first element that repeats in an array: [4, 7, 2, 7, 4] gives 7.**

Walk left to right with a set; the first element already in the set is the answer (7, at index 3, is seen before 4 repeats at index 4). O(n) expected time, O(n) space.

**b. Check whether two strings are anagrams (same letters, same counts): "listen" and "silent".**

If the lengths differ, return false. Count letters of the first string (+1) and of the second (−1) in one map or a 26-slot array; they are anagrams if every count ends at 0. O(n) time, O(1) space for a fixed alphabet.

**c. Find the most frequent element in an array.**

Build a frequency map in one pass, then scan the map for the largest count (break ties by whichever rule the question gives). O(n) expected time, O(k) space for k distinct values.

## Lecture 4: Searching Algorithms

Planned time: 53 minutes of 60. File: `slides/lecture-04.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Searching Algorithms | 1 (→1) | **Explain:** Introduce today's topic and connect it to the previous lecture. Mention that every algorithm today can be replayed step by step in the website's Visual Lab. |
| 2 | By the end of this hour you can | 2 (→3) | **Explain:** Read the goals aloud and link them to the previous lecture. Tell students these are what they should be able to do by the end, and come back to them in the summary. |
| 3 | The searching problem | 2 (→5) | **Explain:** −1 is used because it can never be a valid index. |
| 4 | Linear search | 5 (→10) | **Explain:** Linear search ignores the order. It works on unsorted data, linked lists and anything you can walk through.<br>**Ask:** When is linear search the right choice? (Small or unsorted data, or a single search.) |
| 5 | Intuition: guess the number | 4 (→14) | **Explain:** Play it with a student for a minute. Then reveal that this is binary search.<br>**Ask:** How many guesses for 1 to 1,000? (10.) |
| 6 | Binary search requires sorted input | 4 (→18) | **Explain:** Always show the failure case; it makes the precondition memorable. |
| 7 | Low, high and mid | 4 (→22) | **Explain:** The invariant in the first bullet is what makes the algorithm correct. Every update keeps it true.<br>**Watch for:** Writing low = mid instead of mid + 1: A[mid] was already checked, and the loop can get stuck. |
| 8 | Dry run: search for 38 | 5 (→27) | **Explain:** Trace it on the board too, writing low, high and mid each time. |
| 9 | Dry run: search for 20 (not present) | 4 (→31) | **Explain:** The 'not found' case is where most bugs hide; trace the last two rows carefully. |
| 10 | Why binary search is O(log n) | 4 (→35) | **Explain:** Doubling n adds just one comparison. That is what logarithmic growth means. |
| 11 | Pseudocode | 3 (→38) | **Explain:** Read the three branches. The invariant: if the target is present, it is inside A[low..high]. Every update keeps that true, and the loop ends when the range is empty.<br>**Ask:** Why is it safe to set low to mid + 1 rather than mid? |
| 12 | Implementation · C | 2 (→40) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Same loop in all three languages. Linear search: code/<language>/linear_search.* |
| 13 | Implementation · C++ | 1 (→41) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Same loop in all three languages. Linear search: code/<language>/linear_search.* <algorithm> also offers std::binary_search and std::lower_bound. |
| 14 | Implementation · Python | 1 (→42) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Same loop in all three languages. Linear search: code/<language>/linear_search.* (low + high) // 2 is safe: Python integers do not overflow. |
| 15 | Linear versus binary search | 3 (→45) | **Explain:** Neither is 'better' in general. Binary search needs sorted data and random access; linear search needs neither. Sorting first only pays off for repeated searches.<br>**Ask:** You have to search an unsorted array once. Which algorithm? (Linear: sorting would cost more than the search.) |
| 16 | Common mistakes | 3 (→48) | **Explain:** Read each mistake and ask the class why it is wrong before revealing the other two columns. These are the errors most often seen in OA submissions. |
| 17 | Practice | 3 (→51) | **Explain:** Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide.<br>**Answer:** (a) On a match, record mid and keep searching left. (b) 10 and 20. (c) Binary search on the answer in [0, x]. |
| 18 | Key takeaways | 2 (→53) | **Explain:** Ask students to state each takeaway in their own words before you read it. Check the goals from slide 2 are met and preview the next lecture. Point to the Visual Lab and the code reference for revision. |
| 19 | Appendix · linear search in C *(appendix)* | – | Optional. |
| 20 | Appendix · linear search in C++ *(appendix)* | – | Optional. |
| 21 | Appendix · linear search in Python *(appendix)* | – | Optional. |

### Practice questions and solutions

**a. In a sorted array with duplicates, find the first index of the target: [1, 3, 3, 3, 5], target 3 gives 1.**

Binary search, but when A[mid] = target record mid as a candidate answer and continue searching left (high ← mid − 1). Return the last candidate. Still O(log n).

**b. At most how many comparisons does binary search need for 1,000 elements? For 1,000,000?**

About ⌊log₂ n⌋ + 1: 10 for 1,000 and 20 for 1,000,000.

**c. Find ⌊√x⌋ for a non-negative integer x without a square-root function, in O(log x).**

Binary search on the answer between 0 and x: if mid × mid ≤ x, record mid and go right; else go left. The last recorded value is the answer. (Use 64-bit arithmetic for mid × mid in C/C++.)

## Lecture 5: Sorting Algorithms: Fundamentals

Planned time: 51 minutes of 60. File: `slides/lecture-05.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Sorting Algorithms: Fundamentals | 1 (→1) | **Explain:** Introduce today's topic and connect it to the previous lecture. Mention that every algorithm today can be replayed step by step in the website's Visual Lab. |
| 2 | By the end of this hour you can | 2 (→3) | **Explain:** Read the goals aloud and link them to the previous lecture. Tell students these are what they should be able to do by the end, and come back to them in the summary. |
| 3 | What sorting gives us | 3 (→6) | **Explain:** We sort in increasing order throughout. |
| 4 | Bubble sort: the first pass | 4 (→10) | **Explain:** Each row is the array after one comparison. Amber pairs were swapped; blue pairs were compared and left alone. |
| 5 | Bubble sort: all passes | 3 (→13) | **Explain:** Point out the early exit. Without it, bubble sort always does n − 1 passes. |
| 6 | Selection sort: find the minimum, swap it forward | 5 (→18) | **Explain:** Amber is the minimum found in that pass; blue is the position it goes to. Green is the growing sorted part.<br>**Ask:** Does selection sort finish early on sorted input? (No: it still scans everything.) |
| 7 | Insertion sort: insert each key into the sorted part | 5 (→23) | **Explain:** Each row shows the array before inserting the amber key. Green is the sorted part. Use the card-sorting analogy.<br>**Watch for:** Students who swap instead of shift; both work, shifting does fewer writes. |
| 8 | Comparisons versus swaps | 4 (→27) | **Explain:** These numbers come from the dry runs on the previous slides. Ask students to verify one of them. |
| 9 | Pseudocode | 4 (→31) | **Explain:** This is pseudocode, not three languages side by side. Ask students to name the one idea that distinguishes each. |
| 10 | Implementation · insertion sort in C | 2 (→33) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Save the key before shifting: the shift overwrites A[i]. The j ≥ 0 test comes first so A[−1] is never read. Bubble and selection sort: appendix. |
| 11 | Implementation · insertion sort in C++ | 1 (→34) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Save the key before shifting: the shift overwrites A[i]. The j ≥ 0 test comes first so A[−1] is never read. Bubble and selection sort: appendix. |
| 12 | Implementation · insertion sort in Python | 1 (→35) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Save the key before shifting: the shift overwrites A[i]. The j ≥ 0 test comes first so A[−1] is never read. Bubble and selection sort: appendix. In Python A[-1] is legal (the last element), so a missing j ≥ 0 check is a silent bug. |
| 13 | Best, average and worst cases | 4 (→39) | **Explain:** Connect each cell of the table to the dry runs: best case is sorted input, worst is reversed. Stability matters when sorting records by one key, for example students by marks with ties kept in roll-number order.<br>**Watch for:** Claiming selection sort has an O(n) best case. It always scans the unsorted part. |
| 14 | Common mistakes | 3 (→42) | **Explain:** Read each mistake and ask the class why it is wrong before revealing the other two columns. These are the errors most often seen in OA submissions. |
| 15 | Worked problem: the worst case | 4 (→46) | **Explain:** Reversed input maximises work: every pair is an inversion, so every comparison causes a swap. n(n − 1)/2 is the number of pairs.<br>**Ask:** How many swaps for a reversed array of 5 elements? (10.) |
| 16 | Practice | 3 (→49) | **Explain:** Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide.<br>**Answer:** (a) Bubble: 6 comparisons, 6 swaps; insertion: 6 comparisons, 6 shifts. (b) Insertion 4, selection 10. (c) Insertion sort: about n comparisons and one shift. |
| 17 | Key takeaways | 2 (→51) | **Explain:** Ask students to state each takeaway in their own words before you read it. Check the goals from slide 2 are met and preview the next lecture. Point to the Visual Lab and the code reference for revision. |
| 18 | Appendix · Bubble sort in C *(appendix)* | – | Optional. |
| 19 | Appendix · Bubble sort in C++ *(appendix)* | – | Optional. |
| 20 | Appendix · Bubble sort in Python *(appendix)* | – | Optional. |
| 21 | Appendix · Selection sort in C *(appendix)* | – | Optional. |
| 22 | Appendix · Selection sort in C++ *(appendix)* | – | Optional. |
| 23 | Appendix · Selection sort in Python *(appendix)* | – | Optional. |

### Practice questions and solutions

**a. Sort [4, 3, 2, 1] with bubble sort. How many comparisons and swaps?**

Passes: [3, 2, 1, 4] (3 swaps), [2, 1, 3, 4] (2 swaps), [1, 2, 3, 4] (1 swap). Comparisons 3 + 2 + 1 = 6, swaps 6 = n(n − 1)/2, the worst case.

**b. How many comparisons does insertion sort make on the already-sorted [1, 2, 3, 4, 5]? Selection sort?**

Insertion sort: 4 (each key compares once with its left neighbour and stops): the O(n) best case. Selection sort: 4 + 3 + 2 + 1 = 10, because it always scans the whole unsorted part.

**c. Which of the three sorts would you choose for an array that is sorted except for two neighbouring elements that are swapped? Why?**

Insertion sort (or bubble sort with the early-exit flag): it does about n comparisons and one shift. Selection sort would still do about n²/2 comparisons.

## Lecture 6: Merge Sort and Divide and Conquer

Planned time: 53 minutes of 60. File: `slides/lecture-06.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Merge Sort and Divide and Conquer | 1 (→1) | **Explain:** Recall: all three sorts from Lecture 5 are O(n²). Today we beat that. |
| 2 | By the end of this hour you can | 2 (→3) | **Explain:** Read the goals aloud and link them to the previous lecture. Tell students these are what they should be able to do by the end, and come back to them in the summary. |
| 3 | Divide and conquer | 4 (→7) | **Explain:** Present the three steps as a recipe. The analogy with sorting answer sheets among friends is the whole algorithm in miniature.<br>**Ask:** Why is merging two sorted piles easier than sorting one unsorted pile? (The smallest remaining item is always on top of one pile.) |
| 4 | Merging two sorted lists | 6 (→13) | **Explain:** Trace the first four steps aloud. When one side runs out, the rest of the other side is copied without comparing.<br>**Watch for:** Forgetting the leftovers: the loop stops when either side runs out. |
| 5 | Merge sort: the whole picture | 6 (→19) | **Explain:** This is the picture to keep in mind. The program actually works depth first (left half completely, then the right half); the Visual Lab on the website animates that exact order.<br>**Ask:** How many levels of splitting for 8 elements? (3 = log₂ 8.) |
| 6 | The recursion you need | 5 (→24) | **Explain:** Introduce only the 'leap of faith' idea. Do not trace the call stack in detail; that is next lecture.<br>**Watch for:** Students trying to trace every call mentally. Encourage the leap of faith. |
| 7 | Pseudocode: MERGE | 3 (→27) | **Explain:** This is the merge from the earlier dry run, written for a range of one array. Point to the two leftover lines: exactly one of them does any work. |
| 8 | Implementation · C: merge | 2 (→29) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. temp is allocated once in main and shared by every merge. Indices i, j, k all count positions in the original array. |
| 9 | Implementation · C: merge_sort | 1 (→30) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Called as merge_sort(arr, temp, 0, n - 1). Base case: left >= right. |
| 10 | Implementation · C++: merge | 1 (→31) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. A local vector holds the merged run, then it is copied back. |
| 11 | Implementation · C++: merge_sort | 1 (→32) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Called as merge_sort(arr, 0, n - 1). vector<int>& lets the function sort the caller's vector. |
| 12 | Implementation · Python | 1 (→33) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Returns a new sorted list. Slices like arr[:mid] copy, which is simple to read. |
| 13 | Why merge sort is O(n log n) | 5 (→38) | **Explain:** Best, average and worst case are all n log n: merge sort always splits the same way regardless of the data.<br>**Ask:** For n = 1,000,000, compare n² with n log₂ n. (10¹² versus about 2 × 10⁷.) |
| 14 | The recurrence, intuitively | 4 (→42) | **Explain:** Optional depth: present it as bookkeeping for the previous slide's picture, not as a formal proof. |
| 15 | Space, stability and comparison | 3 (→45) | **Explain:** Merge sort is the first sort in the course that beats O(n²). Its cost is memory. Mention that standard library sorts are often hybrids that use insertion sort for small pieces.<br>**Ask:** When would you still choose insertion sort over merge sort? (Small or nearly sorted inputs.) |
| 16 | Common mistakes | 3 (→48) | **Explain:** Read each mistake and ask the class why it is wrong before revealing the other two columns. These are the errors most often seen in OA submissions. |
| 17 | Practice | 3 (→51) | **Explain:** Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide.<br>**Answer:** (a) [1, 2, 3, 4, 9, 10, 12], 5 comparisons. (b) splits [5,1,4\|2,3], [5,1\|4], [5\|1], [2\|3]; merges [1,5], [1,4,5], [2,3], [1,2,3,4,5]. (c) 10 levels, about 10,000 moves. |
| 18 | Key takeaways | 2 (→53) | **Explain:** Ask students to state each takeaway in their own words before you read it. Check the goals from slide 2 are met and preview the next lecture. Point to the Visual Lab and the code reference for revision. |

### Practice questions and solutions

**a. Merge the sorted arrays [1, 4, 9] and [2, 3, 10, 12].**

Compare fronts: 1, 2, 3, 4, 9, then the left side is used up: copy 10, 12. Result [1, 2, 3, 4, 9, 10, 12]. 5 comparisons; at most m + n − 1.

**b. Dry-run merge sort on [5, 1, 4, 2, 3]. Write every split and every merge.**

Split [5, 1, 4 | 2, 3] (mid = 2), then [5, 1 | 4], [5 | 1], [2 | 3]. Merges: [1, 5], [1, 4, 5], [2, 3], [1, 2, 3, 4, 5].

**c. How many levels of splitting does merge sort need for n = 1,000? Roughly how many element moves in total?**

⌈log₂ 1000⌉ = 10 levels; each level moves n elements, so about 10 × 1,000 = 10,000 moves (n log₂ n).

## Lecture 7: Recursion and Backtracking

Planned time: 54 minutes of 60. File: `slides/lecture-07.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Recursion and Backtracking | 1 (→1) | **Explain:** Recall the recursive calls in merge sort. Today we look at what actually happens when a function calls itself. |
| 2 | By the end of this hour you can | 2 (→3) | **Explain:** Read the goals aloud and link them to the previous lecture. Tell students these are what they should be able to do by the end, and come back to them in the summary. |
| 3 | What recursion means | 4 (→7) | **Explain:** Start from the definition of factorial in mathematics; recursion is just that definition turned into code. The queue example shows the idea without any code.<br>**Ask:** What is the base case in the queue example? (The person at the front.) |
| 4 | Base case and recursive case | 4 (→11) | **Explain:** Every recursive function has the same skeleton: check the base case first, otherwise make a smaller call and combine. Test the function on the smallest input first.<br>**Watch for:** Base cases that do not cover every valid input, such as n = 1 for a function that may receive 0. |
| 5 | The call stack | 5 (→16) | **Explain:** Connect to Lecture 9: the call stack is a real stack (LIFO). The last call made is the first to finish. |
| 6 | Calls go down, results come back up | 5 (→21) | **Explain:** This is the dry run students should write by hand. The Visual Lab shows it with the stack beside it.<br>**Ask:** What does sum_to_n(3) return, and in what order are the returns? (0, 1, 3, 6.) |
| 7 | Recursion tree: when a call makes two calls | 4 (→25) | **Explain:** A recursion tree is the tool for counting work in recursive algorithms. Link back to the O(n log n) argument. |
| 8 | Recursion versus iteration | 4 (→29) | **Explain:** Any recursion can be rewritten with a loop and an explicit stack. Use recursion when it makes the idea clearer. |
| 9 | Implementation · C | 1 (→30) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. long long holds factorials up to 20!. code/c/recursion.c also prints a trace of every call and return. |
| 10 | Implementation · C++ | 1 (→31) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Identical to C. |
| 11 | Implementation · Python | 1 (→32) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Python integers do not overflow, but the recursion limit is about 1,000. |
| 12 | Backtracking: choose, explore, un-choose | 6 (→38) | **Explain:** Walk through the maze with the class: right, right, right, down into the dead end at (1,3), then back out to S, then down. |
| 13 | Maze dry run | 3 (→41) | **Explain:** Let students follow the first dead end, then skip ahead. The website's Visual Lab animates this exact maze. |
| 14 | Backtracking is not just recursion | 3 (→44) | **Explain:** The difference is the undo step and the fact that a call may try several options. Factorial never undoes anything.<br>**Ask:** Name another problem where you make a choice and might need to undo it. (Sudoku, placing queens, generating subsets.) |
| 15 | Implementation · backtracking in Python | 2 (→46) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. on_path marks the current path. Setting it back to False is the un-choose step. C and C++ versions: appendix and code/ folder. |
| 16 | Common mistakes | 3 (→49) | **Explain:** Read each mistake and ask the class why it is wrong before revealing the other two columns. These are the errors most often seen in OA submissions. |
| 17 | Practice | 3 (→52) | **Explain:** Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide.<br>**Answer:** (a) base n = 0 returns 1, else x × power(x, n − 1). (b) reverse(s[1..]) + s[0]. (c) append 0 or 1, recurse, remove it; print at length 3. |
| 18 | Key takeaways | 2 (→54) | **Explain:** Ask students to state each takeaway in their own words before you read it. Check the goals from slide 2 are met and preview the next lecture. Point to the Visual Lab and the code reference for revision. |
| 19 | Appendix · backtracking in C *(appendix)* | – | Optional. |
| 20 | Appendix · backtracking in C++ *(appendix)* | – | Optional. |

### Practice questions and solutions

**a. Write a recursive function power(x, n) that computes xⁿ for n ≥ 0.**

power(x, 0) = 1 (base case); power(x, n) = x × power(x, n − 1). O(n) calls. (Faster: halve n each time, power(x, n) = power(x, n/2)², giving O(log n).)

**b. Reverse a string recursively.**

reverse(s): if length ≤ 1 return s; else return reverse(s[1..]) + s[0]. Base case: empty or one character. O(n) calls; in Python slicing copies, so it is O(n²) time overall, fine for learning.

**c. Print every binary string of length 3 (000, 001, ..., 111) using backtracking.**

gen(prefix): if length(prefix) = 3: print and return. For ch in {0, 1}: append ch (choose), gen(prefix) (explore), remove the last character (un-choose). 2³ = 8 strings.

## Lecture 8: Linked Lists

Planned time: 49 minutes of 60. File: `slides/lecture-08.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Linked Lists | 1 (→1) | **Explain:** Introduce today's topic and connect it to the previous lecture. Mention that every algorithm today can be replayed step by step in the website's Visual Lab. |
| 2 | By the end of this hour you can | 2 (→3) | **Explain:** Read the goals aloud and link them to the previous lecture. Tell students these are what they should be able to do by the end, and come back to them in the summary. |
| 3 | Why linked lists exist | 4 (→7) | **Explain:** Motivate with the cost of inserting at the front of an array, which students saw in Lecture 2. The treasure-hunt analogy: each clue (node) tells you where the next one is. |
| 4 | What a pointer or reference stores | 5 (→12) | **Explain:** Spend time here before any code. Students who understand 'a pointer is an address' find the rest straightforward.<br>**Ask:** If p holds 2000, what does *p give? (42, the value stored at address 2000.) |
| 5 | A node and a list | 4 (→16) | **Explain:** Draw a node as two boxes. Point out that the addresses under the nodes are deliberately out of order: the list's order comes only from the links.<br>**Ask:** How do we know we have reached the end of the list? (next is NULL.) |
| 6 | Traversal | 4 (→20) | **Explain:** current is a separate pointer that walks; head never moves during a traversal.<br>**Watch for:** Using head itself to walk, which loses the list. |
| 7 | Insert at the front | 5 (→25) | **Explain:** Do the three steps in order and draw them on the board. Then ask what happens if steps 2 and 3 are swapped.<br>**Ask:** What goes wrong if we do step 3 before step 2? (The rest of the list is unreachable.)<br>**Watch for:** Moving head before linking the new node. |
| 8 | Insert at the end | 4 (→29) | **Explain:** The walk stops at the node whose next is NULL, not at NULL itself, because we need to change that node's next.<br>**Ask:** How would a tail pointer change the cost? (O(1), but it must be updated on every insert and delete at the end.) |
| 9 | Delete a value | 5 (→34) | **Explain:** Deletion needs the previous node because a singly linked list cannot go backwards. Handle the head as a special case first.<br>**Watch for:** Forgetting the special case where the head itself is deleted. |
| 10 | Implementation · C | 2 (→36) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. p->data means: the data field of the node p points to. malloc asks for memory; free must give it back. insert_end and delete_value: appendix. |
| 11 | Implementation · C++ | 1 (→37) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. new and delete replace malloc and free. nullptr means “points nowhere”. |
| 12 | Implementation · Python | 1 (→38) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. node.next = head makes both names refer to the same node object. No free: unreachable nodes are reclaimed automatically. |
| 13 | Arrays versus linked lists | 3 (→41) | **Explain:** Neither structure wins everywhere. Go row by row and ask the class to predict each cell before revealing it. |
| 14 | Common mistakes | 3 (→44) | **Explain:** Read each mistake and ask the class why it is wrong before revealing the other two columns. These are the errors most often seen in OA submissions. |
| 15 | Practice | 3 (→47) | **Explain:** Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide.<br>**Answer:** (a) Traverse and count. (b) Slow and fast pointers. (c) Walk once, pointing each node's next back at the previous node; save next first. |
| 16 | Key takeaways | 2 (→49) | **Explain:** Ask students to state each takeaway in their own words before you read it. Check the goals from slide 2 are met and preview the next lecture. Point to the Visual Lab and the code reference for revision. |
| 17 | Appendix · insert at end and delete in C *(appendix)* | – | Optional. |
| 18 | Appendix · insert at end and delete in C++ *(appendix)* | – | Optional. |
| 19 | Appendix · insert at end and delete in Python *(appendix)* | – | Optional. |

### Practice questions and solutions

**a. Count the nodes in a linked list.**

count ← 0; cur ← head; while cur ≠ null: count ← count + 1; cur ← cur.next. O(n) time, O(1) space.

**b. Find the middle node in one pass (for 1 → 2 → 3 → 4 → 5, the answer is 3).**

Two pointers: slow moves one step, fast moves two. When fast reaches the end (fast = null or fast.next = null), slow is at the middle. O(n) time, O(1) space.

**c. Reverse a linked list in place: 1 → 2 → 3 becomes 3 → 2 → 1.**

prev ← null; cur ← head; while cur ≠ null: next ← cur.next; cur.next ← prev; prev ← cur; cur ← next. Return prev as the new head. Save next before changing cur.next. O(n) time, O(1) space.

## Lecture 9: Stacks and Queues

Planned time: 48 minutes of 60. File: `slides/lecture-09.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Stacks and Queues | 1 (→1) | **Explain:** Introduce today's topic and connect it to the previous lecture. Mention that every algorithm today can be replayed step by step in the website's Visual Lab. |
| 2 | By the end of this hour you can | 2 (→3) | **Explain:** Read the goals aloud and link them to the previous lecture. Tell students these are what they should be able to do by the end, and come back to them in the summary. |
| 3 | Two ways to wait | 4 (→7) | **Explain:** Introduce both structures with physical examples before any operations. A stack is a pile; a queue is a line.<br>**Ask:** Is the browser's back button a stack or a queue? (Stack: the last page visited is the first one you go back to.) |
| 4 | Stack operations | 4 (→11) | **Explain:** Read the six states left to right. Ask students to predict the next state before you point to it.<br>**Ask:** After push 10, push 20, pop, push 30, what is on top? (30.) |
| 5 | A stack in an array | 4 (→15) | **Explain:** An array plus one integer is a complete stack. Every operation touches only index top, which is why all of them are O(1). |
| 6 | Stack application: balanced brackets | 5 (→20) | **Explain:** This is a classic OA question. Let students trace '([)]' themselves: it fails at ')'. |
| 7 | Queue operations | 4 (→24) | **Explain:** Same idea as the stack slide, but elements leave from the opposite end. front and rear move in the same direction. |
| 8 | Why a plain array makes a slow queue | 3 (→27) | **Explain:** Shifting after every dequeue is O(n). Moving a front index is O(1) but wastes the start of the array. The circular queue on the next slide fixes both. |
| 9 | Circular queue: dry run (capacity 4) | 5 (→32) | **Explain:** Trace the wrap-around carefully: it is the only tricky part. |
| 10 | Implementation · stack in C | 2 (→34) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Fixed array of 5 slots plus an index top. Checks for overflow and underflow. |
| 11 | Implementation · queue in C | 2 (→36) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. Circular array: front and count; rear is computed. % wraps the index. |
| 12 | Implementation · C++ | 1 (→37) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. std::stack's pop() returns nothing: read top() first. Calling top() or pop() on an empty stack is undefined behaviour, so check empty(). |
| 13 | Implementation · Python | 1 (→38) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. append and pop at the end of a list are O(1). deque.popleft() is O(1); list.pop(0) is O(n). |
| 14 | Costs and uses | 2 (→40) | **Explain:** Summarise: both structures are restricted lists, and the restriction is what makes every operation O(1) and the behaviour predictable. |
| 15 | Common mistakes | 3 (→43) | **Explain:** Read each mistake and ask the class why it is wrong before revealing the other two columns. These are the errors most often seen in OA submissions. |
| 16 | Practice | 3 (→46) | **Explain:** Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide.<br>**Answer:** (a) Push all, pop all. (b) 20. (c) Slots [4, 2, 3], front 1, order 2, 3, 4. |
| 17 | Key takeaways | 2 (→48) | **Explain:** Ask students to state each takeaway in their own words before you read it. Check the goals from slide 2 are met and preview the next lecture. Point to the Visual Lab and the code reference for revision. |

### Practice questions and solutions

**a. Reverse a string using a stack.**

Push every character, then pop until empty, appending each popped character. LIFO reverses the order. O(n) time, O(n) space.

**b. Evaluate the postfix expression 2 3 + 4 * using a stack.**

Push 2, push 3; '+' pops 3 and 2, pushes 5; push 4; '*' pops 4 and 5, pushes 20. Answer 20 (that is (2 + 3) × 4).

**c. Simulate a queue with capacity 3 (circular array): enqueue 1, 2, 3, dequeue, enqueue 4. What are front, rear and the contents?**

After 1, 2, 3: slots [1, 2, 3], front 0. Dequeue returns 1, front 1. Enqueue 4 goes to (1 + 2) mod 3 = 0: slots [4, 2, 3], front 1, count 3, so the rear is index 0. Queue order: 2, 3, 4.

## Lecture 10: Trees, Traversals and Problem-Solving

Planned time: 51 minutes of 60. File: `slides/lecture-10.pptx`.

| # | Slide | Min | Notes |
|---|---|---|---|
| 1 | Trees, Traversals and Problem-Solving | 1 (→1) | **Explain:** Introduce today's topic and connect it to the previous lecture. Mention that every algorithm today can be replayed step by step in the website's Visual Lab. |
| 2 | By the end of this hour you can | 1 (→2) | **Explain:** Read the goals aloud and link them to the previous lecture. Tell students these are what they should be able to do by the end, and come back to them in the summary. |
| 3 | Why trees | 3 (→5) | **Explain:** Start from a familiar hierarchy: folders on a computer. Then say that a binary search tree uses the same shape to keep data sorted while allowing fast insertion. |
| 4 | Tree vocabulary | 4 (→9) | **Explain:** Depth and height are counted in edges here (root depth 0, leaf height 0). Mention that some books count nodes. |
| 5 | The binary search tree property | 3 (→12) | **Explain:** The rule applies to entire subtrees, not just to direct children. Check it at 50, then at 30 and 70.<br>**Ask:** Could 45 be placed as the right child of 70? (No: it is smaller than 50, so it must be in the left subtree.)<br>**Watch for:** Checking the rule only for a node's direct children. It must hold for whole subtrees. |
| 6 | Search: one comparison per level | 4 (→16) | **Explain:** Show that each comparison throws away a whole subtree, like binary search throwing away half an array. The number of comparisons is at most the height plus one. |
| 7 | Insertion: search, then attach | 4 (→20) | **Explain:** Insertion is a search for the value that fails, followed by attaching a new node at the empty spot where the search ended. |
| 8 | Three traversals | 5 (→25) | **Explain:** Derive preorder together, then let students do postorder. These results come from running code/*/bst.*.<br>**Ask:** Which traversal would you use to delete every node safely? (Postorder: children before the parent.) |
| 9 | Inorder, step by step | 3 (→28) | **Explain:** Follow the numbers: the recursion goes as far left as it can, visits, then goes right. That is why the output is sorted. |
| 10 | Balanced versus unbalanced | 3 (→31) | **Explain:** The same values in a different insertion order give a completely different tree. Sorted input produces a chain, and every operation becomes O(n).<br>**Ask:** In what order could you insert 10 to 50 to get a balanced tree? (30, 10, 20, 40, 50 or similar: middle value first.) |
| 11 | Implementation · C | 1 (→32) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. insert returns the root so the caller can link a new node. search walks one path: O(h). Traversals: appendix. |
| 12 | Implementation · C++ | 1 (→33) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. insert returns the root so the caller can link a new node. search walks one path: O(h). Traversals: appendix. |
| 13 | Implementation · Python | 1 (→34) | **Explain:** Map each line back to the pseudocode rather than reading the syntax aloud. insert returns the root so the caller can link a new node. search walks one path: O(h). Traversals: appendix. |
| 14 | Course revision | 4 (→38) | **Explain:** Go through the table quickly and ask the class for the key cost before revealing it. This connects all ten lectures. |
| 15 | A method for unfamiliar problems | 2 (→40) | **Explain:** These eight steps are the habit the whole course builds. Each step corresponds to something students practised in an earlier lecture. |
| 16 | OA walkthrough: first non-repeating character | 6 (→46) | **Explain:** Run the eight steps on this problem with the class. The full write-up, with code in all three languages, is in the Visual Lab (A method for solving problems) and code/*/first_unique.*. |
| 17 | Practice | 3 (→49) | **Explain:** Give students two or three minutes to start, working on paper with a small example. Discuss one solution if time allows; the rest are homework. Full solutions are in the instructor guide.<br>**Answer:** (a) Recursively: null 0, leaf 1, otherwise left + right. (b) Go left until the left child is null. (c) Inorder traversal, stop at the k-th visit. |
| 18 | Where to go next | 2 (→51) | **Explain:** Thank the class. Point them to the anonymous survey on the website if it is open. |
| 19 | Appendix · traversals in C *(appendix)* | – | Optional. |
| 20 | Appendix · traversals in C++ *(appendix)* | – | Optional. |
| 21 | Appendix · traversals in Python *(appendix)* | – | Optional. |

### Practice questions and solutions

**a. Count the leaves of a binary tree.**

leaves(node): if node = null return 0; if node.left = null and node.right = null return 1; return leaves(node.left) + leaves(node.right). O(n).

**b. Find the smallest value in a BST.**

Start at the root and keep going left until the left child is null; that node holds the minimum. O(h).

**c. Return the k-th smallest value in a BST.**

Inorder traversal visits values in sorted order; stop at the k-th visit. O(h + k) with an early stop, O(n) in the simple version.

