console.log("Завдання 1");

console.log(a); // undefined
var a = 10;

try {
  console.log(b); // ReferenceError: Cannot access 'b' before initialization
} catch (error) {
  console.log(error.message);
}
let b = 20;

try {
  console.log(c); // ReferenceError: Cannot access 'c' before initialization
} catch (error) {
  console.log(error.message);
}
const c = 30;


console.log("Завдання 2");

function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }

  console.log(x); // 5

  try {
    console.log(y); // ReferenceError: y is not defined
  } catch (error) {
    console.log(error.message);
  }

  try {
    console.log(z); // ReferenceError: z is not defined
  } catch (error) {
    console.log(error.message);
  }
}

testScope();


console.log("Завдання 3");

console.log(5 + "5"); // "55"
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false


console.log("Завдання 4");

const person = {
  name: "John",
  age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }

try {
  person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable
} catch (error) {
  console.log(error.message);
}

Object.freeze(person);

try {
  person.age = 32;
  person.country = "USA";
} catch (error) {
  console.log(error.message);
}

console.log(person); // { name: "John", age: 31, city: "New York" }


console.log("Завдання 5");

function checkType(value) {
  return typeof value;
}

console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"
