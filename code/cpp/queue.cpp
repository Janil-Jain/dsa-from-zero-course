#include <iostream>
#include <queue>
using namespace std;

// std::queue gives push (enqueue at the rear), pop (dequeue from the
// front), front, back, empty and size. It grows as needed, so unlike
// the fixed-size C version it does not overflow at 4 elements.

// [core]
queue<int> q;

void enqueue(int value) {
    q.push(value);
    cout << "enqueue " << value << "\n";
}

void dequeue() {
    if (q.empty()) { cout << "dequeue: underflow, queue is empty\n"; return; }
    cout << "dequeue -> " << q.front() << "\n";
    q.pop();
}

void peek_front() {
    if (q.empty()) { cout << "front: queue is empty\n"; return; }
    cout << "front -> " << q.front() << "\n";
}
// [/core]

int main() {
    enqueue(10);
    enqueue(20);
    enqueue(30);
    peek_front();
    dequeue();
    enqueue(40);
    enqueue(50);
    dequeue();
    dequeue();
    cout << "size = " << q.size() << "\n";
    return 0;
}
