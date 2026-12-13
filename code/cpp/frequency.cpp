#include <iostream>
#include <vector>
#include <unordered_map>
#include <unordered_set>
#include <algorithm>
using namespace std;

int main() {
    vector<int> arr = {5, 2, 5, 3, 2, 5, 4, 3, 2, 2};

    // [core:count]
    unordered_map<int, int> freq;     // key: value, mapped: how many times
    for (int x : arr) {
        freq[x]++;                    // a missing key starts at 0
    }
    // [/core]

    // An unordered_map has no fixed order, so sort the keys before printing.
    vector<int> keys;
    for (auto& entry : freq) keys.push_back(entry.first);
    sort(keys.begin(), keys.end());
    for (int k : keys) {
        cout << k << " appears " << freq[k] << " time(s)\n";
    }

    vector<int> data = {3, 1, 4, 1, 5};
    // [core:duplicate]
    unordered_set<int> seen;
    int duplicate = -1;
    for (int x : data) {
        if (seen.count(x)) {          // average O(1) membership test
            duplicate = x;
            break;
        }
        seen.insert(x);
    }
    // [/core]
    cout << "First duplicate in [3, 1, 4, 1, 5]: " << duplicate << "\n";
    return 0;
}
