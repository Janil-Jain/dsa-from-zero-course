#include <iostream>
using namespace std;

// [core:factorial]
long long factorial(int n) {
    if (n <= 1) return 1;              // base case: stops the recursion
    return n * factorial(n - 1);       // recursive case: a smaller problem
}
// [/core]

// [core:sum]
int sum_to_n(int n) {
    if (n == 0) return 0;              // base case
    return n + sum_to_n(n - 1);        // recursive case
}
// [/core]

// The same factorial, printing each call and return. depth = indentation.
long long factorial_traced(int n, int depth) {
    string indent(2 * depth, ' ');
    cout << indent << "call factorial(" << n << ")\n";
    long long result;
    if (n <= 1) {
        result = 1;
    } else {
        result = n * factorial_traced(n - 1, depth + 1);
    }
    cout << indent << "return " << result << "\n";
    return result;
}

int main() {
    cout << "factorial(5) = " << factorial(5) << "\n";
    cout << "sum_to_n(5) = " << sum_to_n(5) << "\n";
    factorial_traced(3, 0);
    return 0;
}
