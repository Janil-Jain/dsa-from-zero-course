#include <iostream>
#include <vector>
using namespace std;

void print_array(const vector<int>& arr) {
    cout << "[";
    for (int i = 0; i < (int)arr.size(); i++) {
        cout << arr[i];
        if (i < (int)arr.size() - 1) cout << ", ";
    }
    cout << "]\n";
}

// [core]
void bubble_sort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int pass = 0; pass < n - 1; pass++) {
        bool swapped = false;
        // after each pass the largest remaining value is in place,
        // so the inner loop can stop one position earlier
        for (int j = 0; j < n - 1 - pass; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;   // no swaps: already sorted
    }
}
// [/core]

int main() {
    vector<int> arr = {5, 2, 8, 1, 9, 3};
    cout << "Before: ";
    print_array(arr);
    bubble_sort(arr);
    cout << "After:  ";
    print_array(arr);
    return 0;
}
