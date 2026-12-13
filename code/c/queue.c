#include <stdio.h>

#define CAPACITY 4

// [core]
/* A circular queue: front and rear wrap around to index 0. */
int items[CAPACITY];
int front = 0;           /* index of the first element */
int count = 0;           /* number of elements stored */

void enqueue(int value) {
    if (count == CAPACITY) { printf("enqueue %d: overflow, queue is full\n", value); return; }
    int rear = (front + count) % CAPACITY;   /* next free slot */
    items[rear] = value;
    count++;
    printf("enqueue %d\n", value);
}

void dequeue(void) {
    if (count == 0) { printf("dequeue: underflow, queue is empty\n"); return; }
    printf("dequeue -> %d\n", items[front]);
    front = (front + 1) % CAPACITY;
    count--;
}

void peek_front(void) {
    if (count == 0) { printf("front: queue is empty\n"); return; }
    printf("front -> %d\n", items[front]);
}
// [/core]

int main(void) {
    enqueue(10);
    enqueue(20);
    enqueue(30);
    peek_front();
    dequeue();
    enqueue(40);
    enqueue(50);          /* wraps around to index 0 */
    enqueue(60);          /* full: 20, 30, 40, 50 */
    dequeue();
    dequeue();
    printf("size = %d\n", count);
    return 0;
}
