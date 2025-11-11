// 8. Write a program that takes a list of strings as input and returns the longest common prefix among the strings.

const longestCommonPrefix  = (words) => {
  if (!words || words.length === 0) return null;

  const prefix = words[0].substring(0, 2);

  const allMatch = words.every((word) => word.startsWith(prefix));

  return allMatch ? prefix : null;
};

module.exports = longestCommonPrefix;

