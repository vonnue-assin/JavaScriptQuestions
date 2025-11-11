// Write a function to find the largest prime number in an array of integers.

const isPrime = (num) => {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
};

const findLargestPrime = (arr) => {
  const primeNumbers = arr.filter(isPrime);
  return primeNumbers.length > 0 ? Math.max(...primeNumbers) : null;
};

module.exports = findLargestPrime;
