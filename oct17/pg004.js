//  Write a program that takes a sentence as input and returns the longest word in the sentence.

const findLongestWord = (sentence) => {
  const words = sentence.split(" ");

  let longestWord = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longestWord.length) {
      longestWord = words[i];
    }
  }
  return longestWord;
};

module.exports = findLongestWord;
