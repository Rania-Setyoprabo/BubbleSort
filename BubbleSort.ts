export function arrSort(arr: number[], direction: string = "ascending"): number[] | string{
    let copyArray = Array.from(arr)
    const n = copyArray.length;

    if (n === 0) {
        return []
    }
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {

            if (direction === "descending") {
                if (copyArray[j] <= copyArray[j + 1]) {
                    let jstore = copyArray[j];
                    copyArray[j] = copyArray[j + 1];
                    copyArray[j + 1] = jstore;
                }
            } else {
                if (copyArray[j] >= copyArray[j + 1]) {
                    let jstore = copyArray[j];
                    copyArray[j] = copyArray[j + 1];
                    copyArray[j + 1] = jstore;
                }
            }
        }
    }
    return copyArray;
}