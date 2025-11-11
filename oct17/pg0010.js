// 10. Write a program that takes a string as input and returns the reverse of each word in the string while preserving the word order.

const reverseEachWord = (input) => {
  const words = input.split(" "); // split input string into words
  const reversedWords = [];

  for (let word of words) {
    const chars = word.split("");
    let left = 0;
    let right = chars.length - 1;

    while (left < right) {
      let swapChar = chars[left];
      chars[left] = chars[right];
      chars[right] = swapChar;
      left++;
      right--;
    }

    reversedWords.push(chars.join(""));
  }

  return reversedWords.join(" ");
};

module.exports = reverseEachWord;
