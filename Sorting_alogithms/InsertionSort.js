function InsertionSort(arr) {
    var n = arr.length;
    for (var i = 0; i < n; i++) {
        var j = i + 1;
        while (j < n) {
            if (arr[i] > arr[j]) {
                var temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
            j++;
        }
    }
    return arr;
}
{
    var arr = [5, 4, 3, 2, 1];
    console.log("sorted Array: ", InsertionSort(arr));
}
