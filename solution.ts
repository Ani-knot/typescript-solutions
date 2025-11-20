function formatValue(
  value: string | number | boolean
): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  } else {
    throw new Error(
      `Argument of type: ${typeof value} is not assignable to parameter`
    );
  }
}

function getLength(value: string | (string | number)[]): number {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  }
}

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}';`;
  }
}

function filterByRating(
  items: { title: string; rating: number }[]
): { title: string; rating: number }[] {
  const filteredNewArray = items.filter((item) => item.rating >= 4);
  return filteredNewArray;
}

function filterActiveUsers(
  users: { id: number; name: string; email: string; isActive: boolean }[]
): { id: number; name: string; email: string; isActive: boolean }[] {
  const filteredNewUserArray = users.filter((user) => user.isActive);
  return filteredNewUserArray;
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
function printBookDetails(book: Book): void {
  console.log(`Title : ${book.title} , Author:  ${book.author}, Published:  ${
    book.publishedYear
  }, Available: ${book.isAvailable ? "Yes" : "No"}
`);
}

function getUniqueValues(
  arr1: (string | number)[],
  arr2: (string | number)[]
): (string | number)[] {
  let arr3 = arr1.concat(arr2);

  let uniqueArr: (string | number)[] = [];

  for (let i of arr3) {
    let found = false;
    for (let j = 0; j < uniqueArr.length; j++) {
      if (uniqueArr[j] === i) {
        found = true;
        break;
      }
    }
    if (!found) {
      uniqueArr.push(i);
    }
  }
  return uniqueArr;
}

interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}
function calculateTotalPrice(products: Product[]): number {
  if (products.length === 0) return 0;
  const productTotals = products.map((product) => {
    let total = product.price * product.quantity;
    if (product.discount) {
      total = total - (total * product.discount) / 100;
    }
    return total;
  });

  return productTotals.reduce((sum, price) => sum + price, 0);
}
