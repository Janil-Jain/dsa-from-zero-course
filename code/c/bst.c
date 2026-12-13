#include <stdio.h>
#include <stdlib.h>

// [core:node]
struct Node {
    int data;
    struct Node *left;    /* subtree of smaller values */
    struct Node *right;   /* subtree of larger values  */
};

struct Node *create_node(int value) {
    struct Node *node = malloc(sizeof(struct Node));
    node->data = value;
    node->left = NULL;
    node->right = NULL;
    return node;
}
// [/core]

// [core:insert]
struct Node *insert(struct Node *root, int value) {
    if (root == NULL) return create_node(value);   /* empty spot found */
    if (value < root->data) {
        root->left = insert(root->left, value);
    } else if (value > root->data) {
        root->right = insert(root->right, value);
    }                                              /* duplicates ignored */
    return root;
}
// [/core]

// [core:search]
int search(struct Node *root, int value) {
    while (root != NULL) {
        if (value == root->data) return 1;
        if (value < root->data) root = root->left;   /* go left  */
        else root = root->right;                     /* go right */
    }
    return 0;
}
// [/core]

// [core:traversals]
void inorder(struct Node *root) {      /* left, node, right */
    if (root == NULL) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void preorder(struct Node *root) {     /* node, left, right */
    if (root == NULL) return;
    printf("%d ", root->data);
    preorder(root->left);
    preorder(root->right);
}

void postorder(struct Node *root) {    /* left, right, node */
    if (root == NULL) return;
    postorder(root->left);
    postorder(root->right);
    printf("%d ", root->data);
}
// [/core]

/* Height in edges: an empty tree is -1, a single node is 0. */
int height(struct Node *root) {
    if (root == NULL) return -1;
    int hl = height(root->left);
    int hr = height(root->right);
    return 1 + (hl > hr ? hl : hr);
}

void free_tree(struct Node *root) {
    if (root == NULL) return;
    free_tree(root->left);
    free_tree(root->right);
    free(root);
}

int main(void) {
    int values[] = {50, 30, 70, 20, 40, 60, 80};
    struct Node *root = NULL;
    for (int i = 0; i < 7; i++) root = insert(root, values[i]);

    printf("Inorder:   "); inorder(root);   printf("\n");
    printf("Preorder:  "); preorder(root);  printf("\n");
    printf("Postorder: "); postorder(root); printf("\n");
    printf("search(60): %s\n", search(root, 60) ? "found" : "not found");
    printf("search(65): %s\n", search(root, 65) ? "found" : "not found");
    printf("height: %d\n", height(root));
    free_tree(root);
    return 0;
}
