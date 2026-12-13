#include <iostream>
using namespace std;

// [core:loop]
// O(n): the loop body runs n times
long long sum_loop(int n) {
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}
// [/core]

// [core:formula]
// O(1): the same few operations, whatever n is
long long sum_formula(int n) {
    return (long long)n * (n + 1) / 2;
}
// [/core]

// [core:pairs]
// O(n^2): every pair (i, j) with i < j is visited once
long long count_pairs(int n) {
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            pairs++;
        }
    }
    return pairs;
}
// [/core]

int main() {
    int n = 1000;
    cout << "sum_loop(" << n << ") = " << sum_loop(n) << "\n";
    cout << "sum_formula(" << n << ") = " << sum_formula(n) << "\n";
    cout << "count_pairs(" << n << ") = " << count_pairs(n) << "\n";
    return 0;
}
