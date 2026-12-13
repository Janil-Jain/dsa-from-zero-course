#include <iostream>
#include <vector>
using namespace std;

// [core]
// arr must be sorted in increasing order. Returns index or -1.
int binary_search(const vector<int>& arr, int target) {
    int low = 0;
    int high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;   // avoids overflow of low + high
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;                  // target can only be on the right
        } else {
            high = mid - 1;                 // target can only be on the left
        }
    }
    return -1;
}
// [/core]

int main() {
    vector<int> arr = {3, 8, 12, 17, 23, 31, 38, 45, 52};
    cout << "binary_search(38) = " << binary_search(arr, 38) << "\n";
    cout << "binary_search(20) = " << binary_search(arr, 20) << "\n";
    return 0;
}
