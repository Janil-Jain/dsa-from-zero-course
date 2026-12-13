# [core:factorial]
def factorial(n):
    if n <= 1:                         # base case: stops the recursion
        return 1
    return n * factorial(n - 1)        # recursive case: a smaller problem
# [/core]


# [core:sum]
def sum_to_n(n):
    if n == 0:                         # base case
        return 0
    return n + sum_to_n(n - 1)         # recursive case
# [/core]


# The same factorial, printing each call and return. depth = indentation.
def factorial_traced(n, depth=0):
    indent = "  " * depth
    print(f"{indent}call factorial({n})")
    if n <= 1:
        result = 1
    else:
        result = n * factorial_traced(n - 1, depth + 1)
    print(f"{indent}return {result}")
    return result


print("factorial(5) =", factorial(5))
print("sum_to_n(5) =", sum_to_n(5))
factorial_traced(3)
