/* ==========================================================================
   Course content. Edit this file to change text on the page.
   ========================================================================== */

window.COURSE = {
  title: "DSA: From Zero to Understanding",
  instructor: "Janil Jain",
  institution: "IIT Gandhinagar",

  /* ------------------------------------------------------------------------
     SURVEY CONFIGURATION
     Paste the link to the anonymous Google Form here, for example
       url: "https://forms.gle/AbCdEf123"
     Leave it empty ("") until the form exists: the page then shows a clear
     "not configured" notice instead of a broken button.
     Before sharing the form, in Google Forms > Settings > Responses make sure
     "Collect email addresses" is OFF and "Limit to 1 response" is OFF (that
     option requires sign-in), and do not ask for names or roll numbers.
     ------------------------------------------------------------------------ */
  survey: {
    url: ""
  },

  method: [
    { name: "Intuition", text: "A familiar, everyday version of the problem." },
    { name: "Theory", text: "What the structure stores and what each operation guarantees." },
    { name: "Visualisation", text: "Watch the state change one step at a time." },
    { name: "Pseudocode", text: "The algorithm without any language's syntax." },
    { name: "Implementation", text: "The same steps in C, C++ and Python." },
    { name: "Complexity", text: "Count the work and memory as the input grows." },
    { name: "Practice", text: "Use the idea on a problem you have not seen." }
  ],

  lectures: [
    {
      n: 1, title: "Introduction to DSA and Complexity Analysis",
      topics: "Introduction to data structures and algorithms, problem-solving approaches, time complexity, space complexity and Big-O notation.",
      learn: [
        "What a data structure and an algorithm are, and why the choice matters.",
        "How to count the steps an algorithm takes as the input grows.",
        "How to read and compare O(1), O(log n), O(n), O(n log n) and O(n²)."
      ],
      viz: ["complexity"]
    },
    {
      n: 2, title: "Arrays and Strings",
      topics: "Array operations, indexing, traversal, searching, basic string operations and common applications.",
      learn: [
        "Why reading arr[i] is instant but inserting in the middle is not.",
        "Traversal patterns, including two pointers moving towards each other.",
        "Treating a string as an array of characters."
      ],
      viz: ["arrays", "strings"]
    },
    {
      n: 3, title: "Hashing and Frequency Counting",
      topics: "Hash tables, maps, sets, frequency counting, efficient lookup, duplicate detection and introductory Two Sum.",
      learn: [
        "How a hash function turns a key into a bucket, and what a collision is.",
        "Counting frequencies and finding duplicates in one pass.",
        "Solving Two Sum in O(n) expected time, and why that is not a guarantee."
      ],
      viz: ["hashing"]
    },
    {
      n: 4, title: "Searching Algorithms",
      topics: "Linear search, binary search, prerequisites, working principles and complexity comparison.",
      learn: [
        "Linear search and when it is the right choice.",
        "Binary search with low, high and mid, and why the input must be sorted.",
        "Why halving the search space gives O(log n)."
      ],
      viz: ["linear", "binary"]
    },
    {
      n: 5, title: "Sorting Algorithms: Fundamentals",
      topics: "Bubble sort, selection sort, insertion sort, visual dry runs and complexity comparison.",
      learn: [
        "Three simple sorts and the idea that makes each one work.",
        "Counting comparisons and swaps in a dry run.",
        "Best, average and worst cases, and why insertion sort loves nearly sorted data."
      ],
      viz: ["bubble", "selection", "insertion"]
    },
    {
      n: 6, title: "Merge Sort and Divide and Conquer",
      topics: "Divide-and-conquer strategy, recursive division, merging and merge sort complexity.",
      learn: [
        "Solving a problem by splitting it into smaller copies of itself.",
        "Merging two sorted lists in linear time.",
        "Where O(n log n) comes from, and the cost of the extra array."
      ],
      viz: ["merge"]
    },
    {
      n: 7, title: "Recursion and Backtracking",
      topics: "Base cases, recursive cases, recursion trees, call stack, recursive problem-solving and introductory backtracking.",
      learn: [
        "Writing a recursive function with a correct base case.",
        "Tracing calls and returns on the call stack.",
        "Backtracking: choose, explore, un-choose."
      ],
      viz: ["recursion", "backtracking"]
    },
    {
      n: 8, title: "Linked Lists",
      topics: "Nodes, pointers/references, singly linked lists, traversal, insertion, deletion and comparison with arrays.",
      learn: [
        "What a pointer or reference stores, before any code.",
        "Insertion and deletion by changing links, in the right order.",
        "When a linked list beats an array, and when it does not."
      ],
      viz: ["linkedlist"]
    },
    {
      n: 9, title: "Stacks and Queues",
      topics: "LIFO and FIFO, fundamental operations, implementations and applications.",
      learn: [
        "Push, pop and peek; enqueue, dequeue and front.",
        "Implementing both with an array, including a circular queue.",
        "Recognising problems that need a stack or a queue."
      ],
      viz: ["stack", "queue"]
    },
    {
      n: 10, title: "Trees, Traversals and Problem-Solving",
      topics: "Trees, binary trees, binary search trees, basic traversals, revision and introductory OA-style problem-solving.",
      learn: [
        "Tree vocabulary: root, parent, child, leaf, subtree, depth and height.",
        "BST insertion, search and the three depth-first traversals.",
        "A step-by-step method for unfamiliar OA problems."
      ],
      viz: ["trees", "bst", "problem"]
    }
  ],

  outcomes: [
    ["Understand fundamental data structures", "arrays, strings, hash tables, linked lists, stacks, queues and binary search trees: what each stores and what each operation costs."],
    ["Explain common algorithms", "searching, the three simple sorts, merge sort, recursion and backtracking, in their own words and with a dry run."],
    ["Analyse basic time and space complexity", "count the work in loops and recursive calls, and express it in Big-O."],
    ["Approach unfamiliar problems systematically", "from understanding the question to testing edge cases."],
    ["Choose a data structure", "know when a hash map, a stack, a queue or a sorted array makes a problem easier."],
    ["Implement fundamental algorithms in C, C++ and Python", "and translate pseudocode into any of the three."],
    ["Continue on their own", "with a foundation for advanced DSA, competitive programming and placement preparation."]
  ],

  faq: [
    {
      q: "Do I need prior DSA knowledge?",
      a: ["No. The course starts from what a data structure is. You should be comfortable with variables, conditions, loops and functions in at least one language."]
    },
    {
      q: "Which programming languages will be used?",
      a: ["The theory is taught without any language, using diagrams and pseudocode. Implementations are shown in C, C++ and Python, and you can follow along in whichever of the three you know."]
    },
    {
      q: "Is this course suitable for beginners?",
      a: ["Yes, that is who it is designed for. Each lecture introduces one or two ideas and works through small examples by hand before any code."]
    },
    {
      q: "Will we solve problems?",
      a: ["Yes. Every lecture includes a worked problem and a practice problem, and the last lecture walks through an OA-style question using a repeatable method."]
    },
    {
      q: "Is this course sufficient for advanced placement preparation?",
      a: [
        "No, and it does not try to be. Ten hours is enough to build a solid foundation: the core structures, the basic algorithms and the habit of analysing them.",
        "Placement preparation also needs topics outside this course (graphs, heaps, dynamic programming, greedy algorithms and more) and a lot of regular practice. This course is meant to make that next stage much easier to start."
      ]
    }
  ]
};
