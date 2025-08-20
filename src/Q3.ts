function findMax(arr: number[]):number|null {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}

const numberArray: number[]=[1,2,3,4,5,6]
const numberArray2:number[]=[]

console.log(findMax(numberArray))
console.log(findMax(numberArray2))
