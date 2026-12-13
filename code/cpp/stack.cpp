#include <iostream>
#include <stack>
using namespace std;

// std::stack gives push, pop, top, empty and size.
// Note: pop() removes the top but does not return it, and calling
// pop() or top() on an empty stack is an error, so we check first.

// [core]
stack<int> st;

void push(int value) {
    st.push(value);
    cout << "push " << value << "\n";
}

void pop() {
    if (st.empty()) { cout << "pop: underflow, stack is empty\n"; return; }
    cout << "pop -> " << st.top() << "\n";
    st.pop();
}

void peek() {
    if (st.empty()) { cout << "peek: stack is empty\n"; return; }
    cout << "peek -> " << st.top() << "\n";
}
// [/core]

int main() {
    push(10);
    push(20);
    push(30);
    peek();
    pop();
    pop();
    push(40);
    cout << "size = " << st.size() << "\n";
    pop();
    pop();
    pop();
    return 0;
}
