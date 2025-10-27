function InsertionSort(arr: number[]): number[]{
    let n = arr.length;

    for (let i = 0; i < n; i++) {
        let j = i+1;
        while (j < n) {
            if (arr[i] > arr[j]) {
                let temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
            j++;
        }
    }

    return arr;
}

{
    let arr: number[] = [5, 4, 3, 2, 1];
    console.log("sorted Array: ", InsertionSort(arr));
}