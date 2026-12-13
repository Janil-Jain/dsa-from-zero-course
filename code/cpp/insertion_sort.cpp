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
void insertion_sort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];                  // the element to insert
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];           // shift larger values right
            j--;
        }
        arr[j + 1] = key;                  // drop key into the gap
    }
}
// [/core]

int main() {
    vector<int> arr = {5, 2, 8, 1, 9, 3};
    cout << "Before: ";
    print_array(arr);
    insertion_sort(arr);
    cout << "After:  ";
    print_array(arr);
    return 0;
}
