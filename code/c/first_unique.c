#include <stdio.h>
#include <string.h>

// [core:brute]
/* Basic approach: for every character, count it by scanning the whole
   string again. Two nested loops: O(n^2) time. */
int first_unique_brute(const char s[]) {
    int n = (int)strlen(s);
    for (int i = 0; i < n; i++) {
        int count = 0;
        for (int j = 0; j < n; j++) {
            if (s[j] == s[i]) count++;
        }
        if (count == 1) return i;
    }
    return -1;
}
// [/core]

// [core:better]
/* Improved approach: count every character once, then find the first
   character whose count is 1. Two separate passes: O(n) time.
   Assumes the string contains only lowercase letters a to z. */
int first_unique(const char s[]) {
    int count[26] = {0};
    for (int i = 0; s[i] != '\0'; i++) {
        count[s[i] - 'a']++;              /* 'a' -> 0, 'b' -> 1, ... */
    }
    for (int i = 0; s[i] != '\0'; i++) {
        if (count[s[i] - 'a'] == 1) return i;
    }
    return -1;
}
// [/core]

int main(void) {
    const char *tests[] = {"swiss", "level", "aabb", "z"};
    for (int t = 0; t < 4; t++) {
        int brute = first_unique_brute(tests[t]);
        int fast = first_unique(tests[t]);
        if (fast == -1) {
            printf("%s -> no unique character (brute force agrees: %s)\n",
                   tests[t], brute == -1 ? "yes" : "no");
        } else {
            printf("%s -> '%c' at index %d (brute force agrees: %s)\n",
                   tests[t], tests[t][fast], fast, brute == fast ? "yes" : "no");
        }
    }
    return 0;
}
