const items = ["tomato", "carrot", "brocoli"];
console.log(items);

const lastItems = items.pop();

console.log(items);
console.log(lastItems);

function popItems(arr) {
  console.log(number);
  if (arr.length === 0) {
    return undefined;
  }
  let lastNum = arr[arr.length - 1];
  arr.length = arr.length - 1;
  return lastNum;
}

let number = [1, 2, 3];
let setelah = popItems(number);

console.log(number);
console.log(setelah);
