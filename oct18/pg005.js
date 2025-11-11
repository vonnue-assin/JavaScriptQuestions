//Write a function to check if a an year is a leap year.

const isLeapYear = (year) => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
};

module.exports = isLeapYear;
