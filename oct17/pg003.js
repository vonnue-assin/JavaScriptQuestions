// Write a program that takes a list of integers as input and returns the sum of all the numbers divisible by 3.

const sumDivisibleByThree = (numbers) => {
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 3 === 0) {
      sum += numbers[i];
    }
  }

  return sum;
};

module.exports = sumDivisibleByThree;
