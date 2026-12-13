# [core:node]
class Node:
    def __init__(self, data):
        self.data = data
        self.left = None               # subtree of smaller values
        self.right = None              # subtree of larger values
# [/core]


# [core:insert]
def insert(root, value):
    if root is None:                   # empty spot found
        return Node(value)
    if value < root.data:
        root.left = insert(root.left, value)
    elif value > root.data:
        root.right = insert(root.right, value)
    return root                        # duplicates ignored
# [/core]


# [core:search]
def search(root, value):
    while root is not None:
        if value == root.data:
            return True
        if value < root.data:
            root = root.left           # go left
        else:
            root = root.right          # go right
    return False
# [/core]


# [core:traversals]
def inorder(root, out):                # left, node, right
    if root is None:
        return
    inorder(root.left, out)
    out.append(root.data)
    inorder(root.right, out)


def preorder(root, out):               # node, left, right
    if root is None:
        return
    out.append(root.data)
    preorder(root.left, out)
    preorder(root.right, out)


def postorder(root, out):              # left, right, node
    if root is None:
        return
    postorder(root.left, out)
    postorder(root.right, out)
    out.append(root.data)
# [/core]


# Height in edges: an empty tree is -1, a single node is 0.
def height(root):
    if root is None:
        return -1
    return 1 + max(height(root.left), height(root.right))


def show(name, visit, root):
    out = []
    visit(root, out)
    print(name + " ".join(str(v) for v in out) + " ")


root = None
for v in [50, 30, 70, 20, 40, 60, 80]:
    root = insert(root, v)

show("Inorder:   ", inorder, root)
show("Preorder:  ", preorder, root)
show("Postorder: ", postorder, root)
print("search(60):", "found" if search(root, 60) else "not found")
print("search(65):", "found" if search(root, 65) else "not found")
print("height:", height(root))
