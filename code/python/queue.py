from collections import deque

# Use deque, not list, for a queue: list.pop(0) shifts every remaining
# element (O(n)), while deque.popleft() is O(1).

# [core]
queue = deque()


def enqueue(value):
    queue.append(value)                # add at the rear
    print(f"enqueue {value}")


def dequeue():
    if not queue:
        print("dequeue: underflow, queue is empty")
        return
    print(f"dequeue -> {queue.popleft()}")   # remove from the front


def peek_front():
    if not queue:
        print("front: queue is empty")
        return
    print(f"front -> {queue[0]}")
# [/core]


enqueue(10)
enqueue(20)
enqueue(30)
peek_front()
dequeue()
enqueue(40)
enqueue(50)
dequeue()
dequeue()
print(f"size = {len(queue)}")
