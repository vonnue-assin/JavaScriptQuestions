//Write a function to find the longest acsending sequence in an array.

const findLongestAscendingSequence = (arr) => {
  if (arr.length === 0) return [];

  let longest = [];
  let current = [arr[0]];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[i - 1]) {
      current.push(arr[i]);
    } else {
      if (current.length > longest.length) {
        longest = current;
      }
      current = [arr[i]];
    }
  }

  if (current.length > longest.length) {
    longest = current;
  }

  return longest;
};

module.exports = findLongestAscendingSequence;
