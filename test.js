const x = "34";
const y = "sdfsd";

console.log(Number.isNaN(x));
console.log(Number.isNaN(y));
//
console.log(!Number.isNaN(x));
console.log(!Number.isNaN(y));
//
console.log(isNaN(x));
console.log(isNaN(y));
//
console.log(Number.isNaN(x + 2));
console.log(Number.isNaN(y + 2));
//
console.log(y + 5);

const convertX = Number(x);
const convertedY = Number(y);
//

console.log(Number.isNaN(convertX));
console.log(Number.isNaN(convertedY));
//
console.log(!Number.isNaN(convertX));
console.log(!Number.isNaN(convertedY));
//
console.log(convertX);
console.log(convertedY);

//
if (!Number.isNaN(convertX)) {
  console.log("It's a Number");
} else {
  console.error("it's not a valid number!");
}
//
if (!Number.isNaN(convertedY)) {
  console.log("It's a Number");
} else {
  console.error("it's not a valid number!");
}
