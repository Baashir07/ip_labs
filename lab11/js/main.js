// Лабораторна робота №11. Робота з функціями та функціональними виразами
// Варіант 1

// ---------- Завдання 1. Іменована функція calculateSum(n) ----------
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

console.log('Завдання 1. calculateSum(5) =', calculateSum(5));

// ---------- Завдання 2. Функціональний вираз multiply(a, b) ----------
const multiply = function (a, b) {
  return a * b;
};

console.log('Завдання 2. multiply(4, 3) =', multiply(4, 3));

// ---------- Завдання 3. Стрілкова функція power(a, b) ----------
const power = (a, b) => a ** b;

console.log('Завдання 3. power(2, 10) =', power(2, 10));

// ---------- Завдання 4. Рекурсивна функція harmonicSeries(n) ----------
function harmonicSeries(n) {
  if (n === 1) {
    return 1;
  }
  return 1 / n + harmonicSeries(n - 1);
}

console.log('Завдання 4. harmonicSeries(5) =', harmonicSeries(5));

// ---------- Завдання 5. Замикання createMultiplier(multiplier) ----------
function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log('Завдання 5. double(10) =', double(10));
console.log('Завдання 5. triple(10) =', triple(10));

// ---------- Завдання 6*. Функція processSet(set, callback) ----------
function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}

const numbersSet = new Set([1, 2, 3, 4, 5]);

console.log('Завдання 6*. Квадрати елементів множини:');
processSet(numbersSet, element => console.log(element ** 2));
