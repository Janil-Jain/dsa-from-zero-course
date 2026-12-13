# [core:node]
# A node stores a value and a REFERENCE to the next node object.
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None               # None means "no next node"
# [/core]


# [core:print]
def print_list(head):
    current = head
    parts = []
    while current is not None:         # follow next references
        parts.append(f"{current.data} -> ")
        current = current.next
    print("".join(parts) + "None")
# [/core]


# [core:front]
# Each function returns the (possibly new) head of the list.
def insert_front(head, value):
    node = Node(value)
    node.next = head                   # new node refers to the old head
    return node                        # new node becomes the head
# [/core]


# [core:end]
def insert_end(head, value):
    node = Node(value)
    if head is None:                   # empty list: node is the head
        return node
    current = head
    while current.next is not None:    # walk to the last node
        current = current.next
    current.next = node                # last node now refers to node
    return head
# [/core]


# [core:delete]
def delete_value(head, value):
    if head is None:
        return None
    if head.data == value:             # deleting the first node
        return head.next
    prev = head
    while prev.next is not None and prev.next.data != value:
        prev = prev.next
    if prev.next is not None:          # found it: bypass it
        prev.next = prev.next.next     # Python frees unreachable nodes itself
    return head
# [/core]


head = None
head = insert_end(head, 10)
head = insert_end(head, 20)
head = insert_end(head, 30)
print_list(head)
head = insert_front(head, 5)
print_list(head)
head = insert_end(head, 40)
print_list(head)
head = delete_value(head, 20)
print_list(head)
