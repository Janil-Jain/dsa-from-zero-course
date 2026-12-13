#include <iostream>
#include <string>
using namespace std;

// [core:count]
int count_char(const string& s, char target) {
    int count = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] == target) count++;
    }
    return count;
}
// [/core]

// [core:palindrome]
bool is_palindrome(const string& s) {
    int left = 0;
    int right = (int)s.size() - 1;
    while (left < right) {
        if (s[left] != s[right]) return false;
        left++;
        right--;
    }
    return true;
}
// [/core]

// [core:compare]
// Negative if a comes first, 0 if equal, positive if b comes first.
// (std::string already supports a < b; this shows how it works.)
int compare_strings(const string& a, const string& b) {
    int i = 0;
    while (i < (int)a.size() && i < (int)b.size()) {
        if (a[i] != b[i]) return a[i] - b[i];   // first mismatch decides
        i++;
    }
    return (int)a.size() - (int)b.size();       // the shorter one comes first
}
// [/core]

int main() {
    string word = "LEVEL";
    int n = (int)word.size();
    cout << "Length: " << n << "\n";
    cout << "First character: " << word[0] << "\n";
    cout << "Last character: " << word[n - 1] << "\n";
    cout << "Count of 'E': " << count_char(word, 'E') << "\n";
    cout << "Palindrome: " << (is_palindrome(word) ? "yes" : "no") << "\n";

    int result = compare_strings("CART", "CARE");
    if (result < 0)      cout << "CART comes before CARE\n";
    else if (result > 0) cout << "CARE comes before CART\n";
    else                 cout << "The strings are equal\n";
    return 0;
}
