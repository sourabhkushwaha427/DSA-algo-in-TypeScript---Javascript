function BubbleSort(arr) {
    var n = arr.length;
    for (var i = 0; i < n; i++) {
        for (var j = 0; j < n; j++) {
            if (arr[j] > arr[j + 1]) {
                var temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}
{
    var arr = [2, 5, 1, 42, 33, 4553, 33234, 222, 442, 42, 4, 0];
    console.log("sorted array : ", BubbleSort(arr));
}
