// Лабораторна робота №10. Робота з циклами в JavaScript
// Варіант 1

// ---------- Завдання 1. Ромб із цифр ----------
function buildRhombusRow(width, n) {
  let row = ' '.repeat(n - width);
  for (let j = 1; j <= width; j++) {
    row += j;
  }
  for (let j = width - 1; j >= 1; j--) {
    row += j;
  }
  return row;
}

function drawRhombus(n) {
  console.log(`Завдання 1. Ромб із цифр для n = ${n}:`);
  for (let i = 1; i <= n; i++) {
    console.log(buildRhombusRow(i, n));
  }
  for (let i = n - 1; i >= 1; i--) {
    console.log(buildRhombusRow(i, n));
  }
}

// ---------- Завдання 2. Сума ряду 1 + 1/2 + ... + 1/n ----------
function harmonicSum(n) {
  let sum = 0;
  const terms = [];
  for (let i = 1; i <= n; i++) {
    sum += 1 / i;
    terms.push(i === 1 ? '1' : `1/${i}`);
  }
  console.log(`Завдання 2. Ряд: ${terms.join(' + ')}`);
  console.log(`Завдання 2. Сума ряду для n = ${n}: ${sum}`);
}

// ---------- Завдання 3. Гра "Вгадай число" ----------
function guessNumber() {
  const secret = Math.floor(Math.random() * 20) + 1;
  let attempts = 0;
  let message = 'Завдання 3. Вгадайте число від 1 до 20:';

  console.log('Завдання 3. Гра "Вгадай число" (число від 1 до 20).');

  while (true) {
    const input = prompt(message);
    if (input === null) {
      console.log('Гру перервано користувачем.');
      return;
    }

    const guess = Number(input);
    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
      message = 'Помилка! Введіть ціле число від 1 до 20:';
      continue;
    }

    attempts++;

    if (guess === secret) {
      console.log(`Правильно! Ви вгадали число ${secret} за ${attempts} спроб.`);
      alert(`Правильно! Ви вгадали число ${secret} за ${attempts} спроб.`);
      return;
    }

    if (guess < secret) {
      console.log(`${guess} — більше`);
      message = `Більше! Спробуйте ще (спроб: ${attempts}):`;
    } else {
      console.log(`${guess} — менше`);
      message = `Менше! Спробуйте ще (спроб: ${attempts}):`;
    }
  }
}

// ---------- Запуск ----------
const rhombusSize = Number(prompt('Введіть розмір ромба n:'));
if (Number.isInteger(rhombusSize) && rhombusSize > 0) {
  drawRhombus(rhombusSize);
} else {
  console.log('Завдання 1. Некоректне значення n, ромб не побудовано.');
}

const harmonicN = Number(prompt('Введіть n для ряду 1 + 1/2 + ... + 1/n:'));
if (Number.isInteger(harmonicN) && harmonicN > 0) {
  harmonicSum(harmonicN);
} else {
  console.log('Завдання 2. Некоректне значення n, суму не обчислено.');
}

guessNumber();
