#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

// [core]
void two_sum(const vector<int>& arr, int target) {
    unordered_map<int, int> seen;          // value -> index where we saw it
    for (int i = 0; i < (int)arr.size(); i++) {
        int need = target - arr[i];        // the complement we are looking for
        if (seen.count(need)) {
            int j = seen[need];
            cout << "Pair found: indices " << j << " and " << i << " ("
                 << arr[j] << " + " << arr[i] << " = " << target << ")\n";
            return;
        }
        seen[arr[i]] = i;                  // remember this value and its index
    }
    cout << "No pair adds up to " << target << "\n";
}
// [/core]

int main() {
    vector<int> arr = {2, 6, 5, 8, 11};
    two_sum(arr, 14);
    return 0;
}
