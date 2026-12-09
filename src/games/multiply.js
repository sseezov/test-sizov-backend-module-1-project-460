// @ts-check

import run, { roundsCount } from "../index.js";
import { generateNumber } from "../utils.js";

const description = "What is the product of the numbers?";

const generateRound = () => {
  const first = generateNumber(2, 9);
  const second = generateNumber(2, 9);

  const question = `${first} ${second}`;
  const answer = String(first * second);

  return [question, answer];
};

export default () => {
  const rounds = [];
  for (let i = 0; i < roundsCount; i += 1) {
    rounds.push(generateRound());
  }

  run(description, rounds);
};
