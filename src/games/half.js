// @ts-check

import run, { roundsCount } from "../index.js";
import { generateNumber } from "../utils.js";

const description = "What is the half of the number?";

const generateRound = () => {
  // Число сразу берётся чётным, чтобы ответ оставался целым.
  const number = generateNumber(1, 50) * 2;

  const question = String(number);
  const answer = String(number / 2);

  return [question, answer];
};

export default () => {
  const rounds = [];
  for (let i = 0; i < roundsCount; i += 1) {
    rounds.push(generateRound());
  }

  run(description, rounds);
};
