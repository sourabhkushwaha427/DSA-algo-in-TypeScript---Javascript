
function BubbleSort(arr: number[]): number[] {
    let n = arr.length;

    for (let i = 0; i < n; i++){
        for (let j = 0 ; j < n; j++){
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}


{

let arr : number[] = [2, 5, 1, 42, 33, 4553, 33234, 222, 442, 42, 4, 0];
    console.log("sorted array : ", BubbleSort(arr));
    
}

