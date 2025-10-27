function MergeSort(arr: number[]): number[]{
    if (arr.length <= 1) return arr;

    let mid = Math.floor(arr.length / 2);
    let left = arr.slice(0, mid);
    let right = arr.slice(mid);

    let leftSorted = MergeSort(left);
    let rightSorted = MergeSort(right);

    return merge(leftSorted, rightSorted);
}

function merge(left: number[], right: number[]): number[]{
    let result: number[] = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        }
        else {
            result.push(right[j]);
            j++;
        }
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
}


{
    let arr: number[] = [5, 4, 32, 1, 2, 4];
    console.log("here is the sorted array : ", MergeSort(arr));
}