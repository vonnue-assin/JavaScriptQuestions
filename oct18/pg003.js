// write a function to find the number of the odd and even digits in an integer

const countOddEvenDigits = (num) => {
  let evenCount = 0;
  let oddCount = 0;

  const digits = Math.abs(num).toString().split("");

  for (let i = 0; i < digits.length; i++) {
    const digit = parseInt(digits[i]);

    if (digit % 2 === 0) {
      evenCount++;
    } else if (digit % 2 === 1) {
      oddCount++;
    }
  }

  return { even: evenCount, odd: oddCount };
};

module.exports = countOddEvenDigits;
