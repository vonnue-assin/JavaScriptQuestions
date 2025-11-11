// 3. Write a program that determines if a string is an anagram of another string. An anagram is a word or phrase formed by rearranging the letters of another word or phrase.

// const constructNewWord = (str1, str2) => {
//   const normalize = (str) => str.toLowerCase().replace(/[^a-z]/g, "");

//   const sorted = (str) => normalize(str).split("").sort().join("");

//   return sorted(str1) === sorted(str2);
// };

const constructNewWord = (str1, str2) => {
  const normalize = (str) => {
    str = str.toLowerCase();
    let result = "";

    for (let i = 0; i < str.length; i++) {
      const char = str[i];
      if (char >= "a" && char <= "z") {
        result += char;
      }
    }

    return result;
  };

  const sorted = (str) => normalize(str).split("").sort().join("");

  return sorted(str1) === sorted(str2);
};

module.exports = constructNewWord;
