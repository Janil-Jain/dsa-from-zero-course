#include <stdio.h>
#include <string.h>

// [core:count]
int count_char(const char s[], char target) {
    int count = 0;
    for (int i = 0; s[i] != '\0'; i++) {   /* a C string ends with '\0' */
        if (s[i] == target) count++;
    }
    return count;
}
// [/core]

// [core:palindrome]
int is_palindrome(const char s[]) {
    int left = 0;
    int right = (int)strlen(s) - 1;
    while (left < right) {
        if (s[left] != s[right]) return 0;
        left++;
        right--;
    }
    return 1;
}
// [/core]

// [core:compare]
/* Negative if a comes first, 0 if equal, positive if b comes first */
int compare_strings(const char a[], const char b[]) {
    int i = 0;
    while (a[i] != '\0' && b[i] != '\0') {
        if (a[i] != b[i]) return a[i] - b[i];   /* first mismatch decides */
        i++;
    }
    return a[i] - b[i];                         /* one string ended first */
}
// [/core]

int main(void) {
    char word[] = "LEVEL";
    int n = (int)strlen(word);
    printf("Length: %d\n", n);
    printf("First character: %c\n", word[0]);
    printf("Last character: %c\n", word[n - 1]);
    printf("Count of 'E': %d\n", count_char(word, 'E'));
    printf("Palindrome: %s\n", is_palindrome(word) ? "yes" : "no");

    int result = compare_strings("CART", "CARE");
    if (result < 0)      printf("CART comes before CARE\n");
    else if (result > 0) printf("CARE comes before CART\n");
    else                 printf("The strings are equal\n");
    return 0;
}
