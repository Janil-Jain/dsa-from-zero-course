#include <stdio.h>
#include <stdlib.h>

// [core:node]
/* A node stores a value and the ADDRESS of the next node. */
struct Node {
    int data;
    struct Node *next;   /* a pointer: NULL means "no next node" */
};

struct Node *create_node(int value) {
    struct Node *node = malloc(sizeof(struct Node));  /* ask for memory */
    node->data = value;
    node->next = NULL;
    return node;
}
// [/core]

// [core:print]
void print_list(struct Node *head) {
    struct Node *current = head;
    while (current != NULL) {             /* follow next pointers */
        printf("%d -> ", current->data);
        current = current->next;
    }
    printf("NULL\n");
}
// [/core]

// [core:front]
/* Each function returns the (possibly new) head of the list. */
struct Node *insert_front(struct Node *head, int value) {
    struct Node *node = create_node(value);
    node->next = head;                    /* new node points at the old head */
    return node;                          /* new node becomes the head */
}
// [/core]

// [core:end]
struct Node *insert_end(struct Node *head, int value) {
    struct Node *node = create_node(value);
    if (head == NULL) return node;        /* empty list: node is the head */
    struct Node *current = head;
    while (current->next != NULL) {       /* walk to the last node */
        current = current->next;
    }
    current->next = node;                 /* last node now points at node */
    return head;
}
// [/core]

// [core:delete]
struct Node *delete_value(struct Node *head, int value) {
    if (head == NULL) return NULL;
    if (head->data == value) {            /* deleting the first node */
        struct Node *next = head->next;
        free(head);
        return next;
    }
    struct Node *prev = head;
    while (prev->next != NULL && prev->next->data != value) {
        prev = prev->next;
    }
    if (prev->next != NULL) {             /* found it: bypass and free */
        struct Node *target = prev->next;
        prev->next = target->next;
        free(target);
    }
    return head;
}
// [/core]

void free_list(struct Node *head) {
    while (head != NULL) {
        struct Node *next = head->next;
        free(head);
        head = next;
    }
}

int main(void) {
    struct Node *head = NULL;
    head = insert_end(head, 10);
    head = insert_end(head, 20);
    head = insert_end(head, 30);
    print_list(head);
    head = insert_front(head, 5);
    print_list(head);
    head = insert_end(head, 40);
    print_list(head);
    head = delete_value(head, 20);
    print_list(head);
    free_list(head);
    return 0;
}
