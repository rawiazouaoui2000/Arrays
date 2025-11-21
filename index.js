let names = ["rawia", "maria", "malak", "sarra", "salsabil"];
console.log(names);
names.push("doha", "marwa");
console.log(names);
names.pop();
console.log(names);
let mapping = names.map((n) => {
  console.log(n);
});
console.log(names.length);

let fruit = ["apple", "orange", "strawberry", "bnana"];
console.log(fruit);
let mapping1 = fruit.map((n) => {
  console.log("this is", n);
});

let numbers = ["2", "7", "9", "4", "12", "45", "70", "90"];
let mapping2 = numbers.filter((n) => {
  return n < 30;
});
console.log(mapping2);

let mapping3 = numbers.reduce((acc, curr) => {
  return acc + curr;
}, 0);

console.log(mapping3);
console.log(numbers.length);
