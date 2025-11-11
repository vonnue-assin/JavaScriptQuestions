// write a function to build a string from their given charectors and frequencies.

const buildStringFromFreq = (chars, freqs) => {
  let result = "";
  for (let i = 0; i < chars.length; i++) {
    for (let j = 0; j < freqs[i]; j++) {
      result += chars[i];
    }
  }
  return result;
};


module.exports = buildStringFromFreq;
