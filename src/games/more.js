// @ts-check

import run, { roundsCount } from "../index.js";
import { generateNumber } from "../utils.js";

const description =
  'Answer "yes" if the first number is greater than the second, otherwise answer "no".';

const generateRound = () => {
  const first = generateNumber(1, 100);

  // Равные числа исключены: иначе пришлось бы объяснять, каким считается ответ
  // при совпадении, а задача этого шага в сравнении.
  let second = generateNumber(1, 100);
  while (second === first) {
    second = generateNumber(1, 100);
  }

  const question = `${first} ${second}`;
  const answer = first > second ? "yes" : "no";

  return [question, answer];
};

export default () => {
  const rounds = [];
  for (let i = 0; i < roundsCount; i += 1) {
    rounds.push(generateRound());
  }

  run(description, rounds);
};
