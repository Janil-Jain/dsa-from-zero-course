# A Python list works as a stack: append() pushes onto the end,
# pop() removes from the end, and stack[-1] reads the end. All O(1).

# [core]
stack = []


def push(value):
    stack.append(value)
    print(f"push {value}")


def pop():
    if not stack:
        print("pop: underflow, stack is empty")
        return
    print(f"pop -> {stack.pop()}")


def peek():
    if not stack:
        print("peek: stack is empty")
        return
    print(f"peek -> {stack[-1]}")
# [/core]


push(10)
push(20)
push(30)
peek()
pop()
pop()
push(40)
print(f"size = {len(stack)}")
pop()
pop()
pop()
