// @ts-check

import run, { roundsCount } from "../index.js";
import { generateNumber } from "../utils.js";

const description = "What is the perimeter of the rectangle?";

const generateRound = () => {
  const width = generateNumber(1, 20);
  const height = generateNumber(1, 20);

  const question = `${width} ${height}`;
  const answer = String(2 * (width + height));

  return [question, answer];
};

export default () => {
  const rounds = [];
  for (let i = 0; i < roundsCount; i += 1) {
    rounds.push(generateRound());
  }

  run(description, rounds);
};
