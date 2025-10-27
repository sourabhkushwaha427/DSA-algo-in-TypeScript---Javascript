

function SelectSort(arr: number[]): number[]{
    let n = arr.length;

    for (let i = 0; i < n; i++){
        let selected = i;
        for (let j = i+1; j < n; j++){
            if (arr[selected] > arr[j]) {
                selected = j;
            }
        }
        let temp = arr[selected];
        arr[selected] = arr[i];
        arr[i] = temp;
    }
    return arr;
}

{
let arr: number[] = [2, 35, 656, 327, 7, 5, 33323, 55332, 6];

console.log("Sorted array : ", SelectSort(arr));

}

