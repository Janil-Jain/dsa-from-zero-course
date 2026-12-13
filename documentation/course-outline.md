# Course outline

**DSA: From Zero to Understanding**
A Student Run Course (SRC) at IIT Gandhinagar · Instructor: Janil Jain
10 lectures × 1 hour = 10 hours · Implementations in C, C++ and Python

*Dates, venue and registration details: to be announced by the organisers.*

## Aim

Make students comfortable with data structures and algorithms by teaching *why* each algorithm works,
not just its code. Every topic follows the same order:

**Intuition → Theory → Visualisation → Pseudocode → Implementation → Complexity → Practice**

The theory is language-independent. Code in C, C++ and Python comes after the idea is clear, so a student
can implement any algorithm from the course in any of the three languages.

## Audience and prerequisites

- Students new to DSA, students who can program but find algorithms hard, students preparing for online
  assessments (OAs) and placements, and students taking an introductory DSA course.
- Assumed: variables, conditions, loops and functions in at least one programming language.
- Not assumed: any knowledge of data structures.

## Scope

This is an introductory ten-hour course. It deliberately leaves out graphs, heaps, dynamic programming,
greedy algorithms and balanced trees. It is a foundation for those topics, not a complete placement
preparation programme.

## Lectures

| # | Title | Topics | Visual Lab | Code (in `code/c`, `code/cpp`, `code/python`) |
|---|---|---|---|---|
| 1 | Introduction to DSA and Complexity Analysis | Data structures and algorithms, problem-solving approaches, time and space complexity, Big-O: O(1), O(log n), O(n), O(n log n), O(n²) | Complexity analysis | `complexity` |
| 2 | Arrays and Strings | Indexing, traversal, searching, insertion and deletion by shifting, strings as character arrays, two pointers | Arrays; Strings | `arrays`, `strings` |
| 3 | Hashing and Frequency Counting | Hash functions, buckets, collisions, maps and sets, frequency counting, duplicate detection, Two Sum | Hashing, frequency counting and Two Sum | `frequency`, `two_sum` |
| 4 | Searching Algorithms | Linear search, binary search, the sorted-input precondition, low/high/mid, comparison counts, O(log n) | Linear search; Binary search | `linear_search`, `binary_search` |
| 5 | Sorting Algorithms: Fundamentals | Bubble, selection and insertion sort, dry runs, comparisons versus swaps, best/average/worst cases, auxiliary space, stability | Bubble sort; Selection sort; Insertion sort | `bubble_sort`, `selection_sort`, `insertion_sort` |
| 6 | Merge Sort and Divide and Conquer | Divide and conquer, recursive splitting, merging, recurrence intuition, O(n log n), O(n) extra space | Merge sort | `merge_sort` |
| 7 | Recursion and Backtracking | Base and recursive cases, the call stack, recursion trees, recursion versus iteration, backtracking in a maze | Recursion and the call stack; Backtracking in a maze | `recursion`, `backtracking` |
| 8 | Linked Lists | Pointers and references, nodes, head and NULL, traversal, insertion, deletion, comparison with arrays | Singly linked list | `linked_list` |
| 9 | Stacks and Queues | LIFO and FIFO, push/pop/peek, enqueue/dequeue/front, array and circular-array implementations, applications | Stack (LIFO); Queue (FIFO) | `stack`, `queue` |
| 10 | Trees, Traversals and Problem-Solving | Tree vocabulary, binary trees, BST search and insertion, inorder/preorder/postorder, balance, revision, an OA walkthrough | Trees; Binary search tree; A method for solving problems | `bst`, `first_unique` |

## Learning outcomes

By the end of the course a student who attends and practises should be able to:

1. Describe arrays, strings, hash tables, linked lists, stacks, queues and binary search trees, and the cost of
   their main operations.
2. Explain linear and binary search, bubble, selection, insertion and merge sort, recursion and backtracking,
   with a dry run.
3. Analyse the time and space complexity of simple iterative and recursive code in Big-O.
4. Approach an unfamiliar problem systematically: understand, example, brute force, improve, analyse, test.
5. Choose an appropriate data structure for a problem.
6. Implement every algorithm in the course in C, C++ or Python.
7. Continue to advanced DSA and placement preparation from a solid foundation.

## Materials

| Material | Where |
|---|---|
| Course website with the Visual Lab (18 interactive visualisations) and code explorer | `index.html` |
| Lecture decks (editable) | `slides/lecture-01.pptx` … `slides/lecture-10.pptx` |
| Lecture decks (PDF) | `slides/lecture-01.pdf` … `slides/lecture-10.pdf` |
| Instructor guide: slide-by-slide timing, notes, questions, misconceptions, practice solutions | `documentation/teaching-guide.md` |
| Code reference: every program in C, C++ and Python with real output | `documentation/code-reference.md`, `code/` |

## Assessment

None is required. Each lecture ends with three practice problems; solutions are in the instructor guide.
