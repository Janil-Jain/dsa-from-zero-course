#include <stdio.h>

// [core:factorial]
long long factorial(int n) {
    if (n <= 1) return 1;              /* base case: stops the recursion */
    return n * factorial(n - 1);       /* recursive case: a smaller problem */
}
// [/core]

// [core:sum]
int sum_to_n(int n) {
    if (n == 0) return 0;              /* base case */
    return n + sum_to_n(n - 1);        /* recursive case */
}
// [/core]

/* The same factorial, printing each call and return. depth = indentation. */
long long factorial_traced(int n, int depth) {
    for (int i = 0; i < depth; i++) printf("  ");
    printf("call factorial(%d)\n", n);
    long long result;
    if (n <= 1) {
        result = 1;
    } else {
        result = n * factorial_traced(n - 1, depth + 1);
    }
    for (int i = 0; i < depth; i++) printf("  ");
    printf("return %lld\n", result);
    return result;
}

int main(void) {
    printf("factorial(5) = %lld\n", factorial(5));
    printf("sum_to_n(5) = %d\n", sum_to_n(5));
    factorial_traced(3, 0);
    return 0;
}
