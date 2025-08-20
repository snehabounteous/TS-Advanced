interface IProduct{
    name: string
    price: number
}

const products: IProduct[] = [
  { name: "Pen", price: 12 },
  { name: "Laptop", price: 1200 },
];

function getProductNames(items: IProduct[]): string[] {
  return items.map(item => item.name);
}

console.log(getProductNames(products))