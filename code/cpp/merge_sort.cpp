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

// [core:merge]
// Merge the sorted halves arr[left..mid] and arr[mid+1..right].
void merge(vector<int>& arr, int left, int mid, int right) {
    vector<int> temp;                      // extra space for the merged run
    int i = left;                          // next unused element of the left half
    int j = mid + 1;                       // next unused element of the right half
    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {            // <= keeps equal values in order
            temp.push_back(arr[i]);
            i++;
        } else {
            temp.push_back(arr[j]);
            j++;
        }
    }
    while (i <= mid)   { temp.push_back(arr[i]); i++; }   // leftovers
    while (j <= right) { temp.push_back(arr[j]); j++; }
    for (int k = 0; k < (int)temp.size(); k++) {
        arr[left + k] = temp[k];           // copy the merged run back
    }
}
// [/core]

// [core:sort]
void merge_sort(vector<int>& arr, int left, int right) {
    if (left >= right) return;             // base case: 0 or 1 element
    int mid = left + (right - left) / 2;
    merge_sort(arr, left, mid);            // sort the left half
    merge_sort(arr, mid + 1, right);       // sort the right half
    merge(arr, left, mid, right);          // combine the two halves
}
// [/core]

int main() {
    vector<int> arr = {38, 27, 43, 3, 9, 82, 10, 19};
    cout << "Before: ";
    print_array(arr);
    merge_sort(arr, 0, (int)arr.size() - 1);
    cout << "After:  ";
    print_array(arr);
    return 0;
}
