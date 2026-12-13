#include <iostream>
#include <vector>
using namespace std;

// [core]
// Returns the index of target, or -1 if it is not in the array.
int linear_search(const vector<int>& arr, int target) {
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}
// [/core]

int main() {
    vector<int> arr = {3, 8, 12, 17, 23, 31, 38, 45, 52};
    cout << "linear_search(38) = " << linear_search(arr, 38) << "\n";
    cout << "linear_search(20) = " << linear_search(arr, 20) << "\n";
    return 0;
}
