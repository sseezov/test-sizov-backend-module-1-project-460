// @ts-check

import run, { roundsCount } from "../index.js";
import { generateNumber } from "../utils.js";

const description = "How many minutes is it?";

const minutesInHour = 60;

const generateRound = () => {
  const hours = generateNumber(1, 12);
  const minutes = generateNumber(0, 59);

  const question = `${hours} h ${minutes} min`;
  const answer = String(hours * minutesInHour + minutes);

  return [question, answer];
};

export default () => {
  const rounds = [];
  for (let i = 0; i < roundsCount; i += 1) {
    rounds.push(generateRound());
  }

  run(description, rounds);
};
