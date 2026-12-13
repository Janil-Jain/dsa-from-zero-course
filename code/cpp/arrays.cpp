#include <iostream>
#include <vector>
using namespace std;

// A vector is a resizable array: it grows when you add elements.
void print_array(const vector<int>& arr) {
    cout << "[";
    for (int i = 0; i < (int)arr.size(); i++) {
        cout << arr[i];
        if (i < (int)arr.size() - 1) cout << ", ";
    }
    cout << "]\n";
}

// [core:insert]
// Written by hand to show the shifting. arr.insert(arr.begin() + index, value)
// does the same work for you, so it is also O(n).
void insert_at(vector<int>& arr, int index, int value) {
    arr.push_back(0);                       // make room at the end
    for (int i = (int)arr.size() - 1; i > index; i--) {
        arr[i] = arr[i - 1];                // shift right, starting from the end
    }
    arr[index] = value;
}
// [/core]

// [core:delete]
void delete_at(vector<int>& arr, int index) {
    for (int i = index; i < (int)arr.size() - 1; i++) {
        arr[i] = arr[i + 1];                // shift left to close the gap
    }
    arr.pop_back();                         // drop the now-duplicate last slot
}
// [/core]

int main() {
    vector<int> arr = {7, 3, 9, 1, 5};

    cout << "Element at index 2: " << arr[2] << "\n";   // access: O(1)

    arr[3] = 6;                                          // update: O(1)
    cout << "After arr[3] = 6: ";
    print_array(arr);

    // [core:traverse]
    int sum = 0;                                         // traversal: O(n)
    for (int i = 0; i < (int)arr.size(); i++) {
        sum += arr[i];
    }
    // [/core]
    cout << "Sum of elements: " << sum << "\n";

    insert_at(arr, 1, 4);
    cout << "After inserting 4 at index 1: ";
    print_array(arr);

    delete_at(arr, 3);
    cout << "After deleting index 3: ";
    print_array(arr);
    return 0;
}
