import readlineSync from "readline-sync";

export const greet = () => {
  console.log("Welcome to the Calculation Trainer!");
  const name = readlineSync.question("May I have your name? ");

  console.log(`Hello, ${name}!`);
};
