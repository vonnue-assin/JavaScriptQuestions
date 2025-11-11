// Write a function to convert a string into pascalCases.

const toPascalCase = (str) => {
  return str
    .split(" ")
    .filter((word) => word.length > 0)
    .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join("");
};

module.exports = toPascalCase