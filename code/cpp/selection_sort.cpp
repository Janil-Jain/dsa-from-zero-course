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
void selection_sort(vector<int>& arr) {
    int n = (int)arr.size();
    for (int i = 0; i < n - 1; i++) {
        int min_index = i;                 // assume the first unsorted is smallest
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_index]) {
                min_index = j;             // found a smaller value
            }
        }
        if (min_index != i) {              // one swap per pass at most
            swap(arr[i], arr[min_index]);
        }
    }
}
// [/core]

int main() {
    vector<int> arr = {5, 2, 8, 1, 9, 3};
    cout << "Before: ";
    print_array(arr);
    selection_sort(arr);
    cout << "After:  ";
    print_array(arr);
    return 0;
}
