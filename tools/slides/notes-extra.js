// Extra speaker notes, merged into slides whose notes have no "say" text.
// Keyed by lecture number, then slide title.
"use strict";
module.exports = {
  3: {
    "Pseudocode": { say: "Compare the two side by side: same loop, same 'ask, then record' pattern. Two Sum asks a map for a complement; duplicate detection asks a set for membership.", ask: "What would change to return all duplicates instead of the first? (Do not stop; collect every x already in seen.)" },
    "How fast is a hash table really?": { say: "Be explicit that O(1) is an average that depends on a good hash function and resizing. The worst case is real: if every key collides, the table degenerates into a list.", watch: "Saying 'hash maps are O(1)' without qualification in an interview." }
  },
  4: {
    "Pseudocode": { say: "Read the three branches. The invariant: if the target is present, it is inside A[low..high]. Every update keeps that true, and the loop ends when the range is empty.", ask: "Why is it safe to set low to mid + 1 rather than mid?" },
    "Linear versus binary search": { say: "Neither is 'better' in general. Binary search needs sorted data and random access; linear search needs neither. Sorting first only pays off for repeated searches.", ask: "You have to search an unsorted array once. Which algorithm? (Linear: sorting would cost more than the search.)" }
  },
  5: {
    "Best, average and worst cases": { say: "Connect each cell of the table to the dry runs: best case is sorted input, worst is reversed. Stability matters when sorting records by one key, for example students by marks with ties kept in roll-number order.", watch: "Claiming selection sort has an O(n) best case. It always scans the unsorted part." },
    "Worked problem: the worst case": { say: "Reversed input maximises work: every pair is an inversion, so every comparison causes a swap. n(n − 1)/2 is the number of pairs.", ask: "How many swaps for a reversed array of 5 elements? (10.)" }
  },
  6: {
    "Divide and conquer": { say: "Present the three steps as a recipe. The analogy with sorting answer sheets among friends is the whole algorithm in miniature." },
    "Pseudocode: MERGE": { say: "This is the merge from the earlier dry run, written for a range of one array. Point to the two leftover lines: exactly one of them does any work." },
    "Space, stability and comparison": { say: "Merge sort is the first sort in the course that beats O(n²). Its cost is memory. Mention that standard library sorts are often hybrids that use insertion sort for small pieces.", ask: "When would you still choose insertion sort over merge sort? (Small or nearly sorted inputs.)" }
  },
  7: {
    "What recursion means": { say: "Start from the definition of factorial in mathematics; recursion is just that definition turned into code. The queue example shows the idea without any code.", ask: "What would happen if the person at the front also asked the person in front of them?" },
    "Base case and recursive case": { say: "Every recursive function has the same skeleton: check the base case first, otherwise make a smaller call and combine. Test the function on the smallest input first.", watch: "Base cases that do not cover every valid input, such as n = 1 for a function that may receive 0." },
    "Backtracking is not just recursion": { say: "The difference is the undo step and the fact that a call may try several options. Factorial never undoes anything.", ask: "Name another problem where you make a choice and might need to undo it. (Sudoku, placing queens, generating subsets.)" }
  },
  8: {
    "Why linked lists exist": { say: "Motivate with the cost of inserting at the front of an array, which students saw in Lecture 2. The treasure-hunt analogy: each clue (node) tells you where the next one is." },
    "A node and a list": { say: "Draw a node as two boxes. Point out that the addresses under the nodes are deliberately out of order: the list's order comes only from the links.", ask: "How do we know we have reached the end of the list? (next is NULL.)" },
    "Traversal": { say: "current is a separate pointer that walks; head never moves during a traversal.", watch: "Using head itself to walk, which loses the list." },
    "Insert at the front": { say: "Do the three steps in order and draw them on the board. Then ask what happens if steps 2 and 3 are swapped.", watch: "Moving head before linking the new node." },
    "Insert at the end": { say: "The walk stops at the node whose next is NULL, not at NULL itself, because we need to change that node's next.", ask: "How would a tail pointer change the cost? (O(1), but it must be updated on every insert and delete at the end.)" },
    "Delete a value": { say: "Deletion needs the previous node because a singly linked list cannot go backwards. Handle the head as a special case first." },
    "Arrays versus linked lists": { say: "Neither structure wins everywhere. Go row by row and ask the class to predict each cell before revealing it." }
  },
  9: {
    "Two ways to wait": { say: "Introduce both structures with physical examples before any operations. A stack is a pile; a queue is a line." },
    "Stack operations": { say: "Read the six states left to right. Ask students to predict the next state before you point to it.", ask: "After push 10, push 20, pop, push 30, what is on top? (30.)" },
    "A stack in an array": { say: "An array plus one integer is a complete stack. Every operation touches only index top, which is why all of them are O(1)." },
    "Queue operations": { say: "Same idea as the stack slide, but elements leave from the opposite end. front and rear move in the same direction." },
    "Why a plain array makes a slow queue": { say: "Shifting after every dequeue is O(n). Moving a front index is O(1) but wastes the start of the array. The circular queue on the next slide fixes both." },
    "Costs and uses": { say: "Summarise: both structures are restricted lists, and the restriction is what makes every operation O(1) and the behaviour predictable." }
  },
  10: {
    "Why trees": { say: "Start from a familiar hierarchy: folders on a computer. Then say that a binary search tree uses the same shape to keep data sorted while allowing fast insertion." },
    "The binary search tree property": { say: "The rule applies to entire subtrees, not just to direct children. Check it at 50, then at 30 and 70.", ask: "Could 45 be placed as the right child of 70? (No: it is smaller than 50, so it must be in the left subtree.)" },
    "Search: one comparison per level": { say: "Show that each comparison throws away a whole subtree, like binary search throwing away half an array. The number of comparisons is at most the height plus one." },
    "Insertion: search, then attach": { say: "Insertion is a search for the value that fails, followed by attaching a new node at the empty spot where the search ended." },
    "Inorder, step by step": { say: "Follow the numbers: the recursion goes as far left as it can, visits, then goes right. That is why the output is sorted." },
    "Balanced versus unbalanced": { say: "The same values in a different insertion order give a completely different tree. Sorted input produces a chain, and every operation becomes O(n).", ask: "In what order could you insert 10 to 50 to get a balanced tree? (30, 10, 20, 40, 50 or similar: middle value first.)" },
    "Course revision": { say: "Go through the table quickly and ask the class for the key cost before revealing it. This connects all ten lectures." },
    "A method for unfamiliar problems": { say: "These eight steps are the habit the whole course builds. Each step corresponds to something students practised in an earlier lecture." }
  }
};
