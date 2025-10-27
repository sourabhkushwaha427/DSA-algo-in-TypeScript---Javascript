function SelectSort(arr) {
    var n = arr.length;
    for (var i = 0; i < n; i++) {
        var selected = i;
        for (var j = i + 1; j < n; j++) {
            if (arr[selected] > arr[j]) {
                selected = j;
            }
        }
        var temp = arr[selected];
        arr[selected] = arr[i];
        arr[i] = temp;
    }
    return arr;
}
{
    var arr = [2, 35, 656, 327, 7, 5, 33323, 55332, 6];
    console.log("Sorted array : ", SelectSort(arr));
}
