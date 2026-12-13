#include <iostream>
using namespace std;

// [core:node]
// A node stores a value and a POINTER (an address) to the next node.
struct Node {
    int data;
    Node* next;                            // nullptr means "no next node"
    Node(int value) : data(value), next(nullptr) {}
};
// [/core]

// [core:print]
void print_list(Node* head) {
    Node* current = head;
    while (current != nullptr) {           // follow next pointers
        cout << current->data << " -> ";
        current = current->next;
    }
    cout << "NULL\n";
}
// [/core]

// [core:front]
// Each function returns the (possibly new) head of the list.
Node* insert_front(Node* head, int value) {
    Node* node = new Node(value);
    node->next = head;                     // new node points at the old head
    return node;                           // new node becomes the head
}
// [/core]

// [core:end]
Node* insert_end(Node* head, int value) {
    Node* node = new Node(value);
    if (head == nullptr) return node;      // empty list: node is the head
    Node* current = head;
    while (current->next != nullptr) {     // walk to the last node
        current = current->next;
    }
    current->next = node;                  // last node now points at node
    return head;
}
// [/core]

// [core:delete]
Node* delete_value(Node* head, int value) {
    if (head == nullptr) return nullptr;
    if (head->data == value) {             // deleting the first node
        Node* next = head->next;
        delete head;
        return next;
    }
    Node* prev = head;
    while (prev->next != nullptr && prev->next->data != value) {
        prev = prev->next;
    }
    if (prev->next != nullptr) {           // found it: bypass and free
        Node* target = prev->next;
        prev->next = target->next;
        delete target;
    }
    return head;
}
// [/core]

void free_list(Node* head) {
    while (head != nullptr) {
        Node* next = head->next;
        delete head;
        head = next;
    }
}

int main() {
    Node* head = nullptr;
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
