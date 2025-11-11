//  Write a program that finds the missing number in an array containing consecutive integers from 1 to n, with one number missing.

const findMissingNumber = (arr) => {
  const number = arr.length + 1;
  for (let i = 1; 1 <= number; i++) {
    if (arr.indexOf(i) === -1) {

      return i;
    }
  }
};

module.exports = findMissingNumber;