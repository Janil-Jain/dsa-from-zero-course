#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

// [core:brute]
// Basic approach: for every character, count it by scanning the whole
// string again. Two nested loops: O(n^2) time.
int first_unique_brute(const string& s) {
    int n = (int)s.size();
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
// Improved approach: count every character once, then find the first
// character whose count is 1. Two separate passes: O(n) time.
int first_unique(const string& s) {
    unordered_map<char, int> count;
    for (char ch : s) {
        count[ch]++;
    }
    for (int i = 0; i < (int)s.size(); i++) {
        if (count[s[i]] == 1) return i;
    }
    return -1;
}
// [/core]

int main() {
    string tests[] = {"swiss", "level", "aabb", "z"};
    for (const string& s : tests) {
        int brute = first_unique_brute(s);
        int fast = first_unique(s);
        if (fast == -1) {
            cout << s << " -> no unique character (brute force agrees: "
                 << (brute == -1 ? "yes" : "no") << ")\n";
        } else {
            cout << s << " -> '" << s[fast] << "' at index " << fast
                 << " (brute force agrees: " << (brute == fast ? "yes" : "no") << ")\n";
        }
    }
    return 0;
}
