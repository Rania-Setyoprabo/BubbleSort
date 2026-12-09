import {expect, test} from "vitest"
import {arrSort} from "./BubbleSort";
import {readFileSync} from "node:fs"

const arr = JSON.parse(readFileSync("unsorted-decimal-array.json", "utf-8"))

test ("needs several passes", function() {
    expect(arrSort([5, 2, 3, 6, 7])).toEqual([2, 3, 5, 6, 7])
})
test ("Processed already sorted array", function() {
    expect(arrSort([0, 2, 4, 6, 8, 10])).toEqual([0, 2, 4, 6, 8, 10])
})
test ("sorts descending order", function() {
    expect(arrSort([5, 1, 3, 6, 7], "descending")).toEqual([7, 6, 5, 3, 1])
})
test ("works: contain duplicate values", function() {
    expect(arrSort([9, 3, 3, 1, 5])).toEqual([1, 3, 3, 5, 9])
})
test ("works: contain negative", function() {
    expect(arrSort([-3, 7, -9, -1, 1])).toEqual([-9, -3, -1, 1, 7])
})
test ("works: contain zero", function() {
    expect(arrSort([1, 0, 4, 3, 2])).toEqual([0, 1, 2, 3, 4])
})
test ("works: contain decimals", function() {
    expect(arrSort([2.1, 3.5, 6.7, 1.0, 4.5])).toEqual([1.0, 2.1, 3.5, 4.5, 6.7])
})
test ("return empty array on empty array", function() {
    expect(arrSort([])).toEqual([])
})
test ("keeps original array unchanged", function() {
    const array = [1, 0, 4, 3, 2]
    arrSort(array)
    expect(array).toEqual([1, 0, 4, 3, 2])
})