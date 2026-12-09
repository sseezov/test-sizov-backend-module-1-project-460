// @ts-check

// Точка входа index.js

import readlineSync from "readline-sync";

export const roundsCount = 3;

// Общая логика игр. Отвечает за взаимодействие с пользователем и игровой процесс (алгоритм).
// Она ничего не знает про конкретные игры.
// Знает лишь про понятия "вопрос" и "ответ", которые предоставляет игра.
// Интерполяция вместо конкатенации
export default (description, rounds) => {
  console.log("Welcome to the Calculation Trainer!");
  const name = readlineSync.question("May I have your name? ");
  console.log(`Hello, ${name}!`);

  console.log(description);

  // Дестракчеринг – опция
  // Эту задачу могут решить с помощью рекурсии
  // Сами данные могут приходить не в виде готового набора, а в виде функции, которая генерирует
  // данные по запросу. Так делалось в предыдущих версиях.

  for (const [question, answer] of rounds) {
    console.log(`Question: ${question}`);
    const actual = readlineSync.question("Your answer: ");
    if (actual !== answer) {
      console.log(`'${actual}' is the wrong answer ;(. The correct answer was '${answer}'.`);
      console.log(`Let's try again, ${name}!`);
      return;
    }
    console.log("Correct!");
  }

  console.log(`Congratulations, ${name}!`);
};
