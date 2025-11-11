// 9. Write a program that determines if a given number is a perfect square. A perfect square is an integer that is equal to the square of another integer.

const isPerfectSquare = (num) => {
  if (num < 0) return false;

  const root = Math.sqrt(num);

  if (num % root === 0) {
    return true;
  } else {
    return false;
  }
};

module.exports = isPerfectSquare;
