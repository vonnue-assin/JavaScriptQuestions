// Write a program that takes a list of integers as input and returns a new list with only the even numbers.

const getEvenNumbers = (numbers) => {
  const evenNumbers = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      evenNumbers.push(numbers[i]);
    }
  }

  return evenNumbers;
};

module.exports = getEvenNumbers;
