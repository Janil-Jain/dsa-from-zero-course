#include <iostream>
#include <algorithm>
using namespace std;

// [core:node]
struct Node {
    int data;
    Node* left;     // subtree of smaller values
    Node* right;    // subtree of larger values
    Node(int value) : data(value), left(nullptr), right(nullptr) {}
};
// [/core]

// [core:insert]
Node* insert(Node* root, int value) {
    if (root == nullptr) return new Node(value);   // empty spot found
    if (value < root->data) {
        root->left = insert(root->left, value);
    } else if (value > root->data) {
        root->right = insert(root->right, value);
    }                                              // duplicates ignored
    return root;
}
// [/core]

// [core:search]
bool search(Node* root, int value) {
    while (root != nullptr) {
        if (value == root->data) return true;
        if (value < root->data) root = root->left;   // go left
        else root = root->right;                     // go right
    }
    return false;
}
// [/core]

// [core:traversals]
void inorder(Node* root) {        // left, node, right
    if (root == nullptr) return;
    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}

void preorder(Node* root) {       // node, left, right
    if (root == nullptr) return;
    cout << root->data << " ";
    preorder(root->left);
    preorder(root->right);
}

void postorder(Node* root) {      // left, right, node
    if (root == nullptr) return;
    postorder(root->left);
    postorder(root->right);
    cout << root->data << " ";
}
// [/core]

// Height in edges: an empty tree is -1, a single node is 0.
int height(Node* root) {
    if (root == nullptr) return -1;
    return 1 + max(height(root->left), height(root->right));
}

void free_tree(Node* root) {
    if (root == nullptr) return;
    free_tree(root->left);
    free_tree(root->right);
    delete root;
}

int main() {
    int values[] = {50, 30, 70, 20, 40, 60, 80};
    Node* root = nullptr;
    for (int v : values) root = insert(root, v);

    cout << "Inorder:   "; inorder(root);   cout << "\n";
    cout << "Preorder:  "; preorder(root);  cout << "\n";
    cout << "Postorder: "; postorder(root); cout << "\n";
    cout << "search(60): " << (search(root, 60) ? "found" : "not found") << "\n";
    cout << "search(65): " << (search(root, 65) ? "found" : "not found") << "\n";
    cout << "height: " << height(root) << "\n";
    free_tree(root);
    return 0;
}
