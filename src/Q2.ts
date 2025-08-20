
function sumArray(numbers: number[]): number {
  return numbers.reduce((acc, num) => acc + num, 0);
}

const nums:number[] = [3, 7, 9];
const result: number= sumArray(nums)
console.log(result)