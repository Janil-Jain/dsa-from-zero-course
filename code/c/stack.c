#include <stdio.h>

#define CAPACITY 5

// [core]
int items[CAPACITY];
int top = -1;            /* index of the top element; -1 means empty */

int is_empty(void) { return top == -1; }
int is_full(void)  { return top == CAPACITY - 1; }

void push(int value) {
    if (is_full()) { printf("push %d: overflow, stack is full\n", value); return; }
    top++;
    items[top] = value;
    printf("push %d\n", value);
}

void pop(void) {
    if (is_empty()) { printf("pop: underflow, stack is empty\n"); return; }
    printf("pop -> %d\n", items[top]);
    top--;
}

void peek(void) {
    if (is_empty()) { printf("peek: stack is empty\n"); return; }
    printf("peek -> %d\n", items[top]);
}
// [/core]

int main(void) {
    push(10);
    push(20);
    push(30);
    peek();
    pop();
    pop();
    push(40);
    printf("size = %d\n", top + 1);
    pop();
    pop();
    pop();
    return 0;
}
