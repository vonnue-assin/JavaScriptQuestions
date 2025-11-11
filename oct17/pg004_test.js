const findLongestWord = require("./pg004");

const testCases = [
  {
    input: "Hello world of programming",
    expected: "programming",
  },
  {
    input: "The quick brown fox jumps over the lazy dog",
    expected: "jumps",
  },
  {
    input: "I love coding",
    expected: "coding",
  },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = findLongestWord(testCase.input);

    if (result.toString() === testCase.expected.toString()) {
      console.log(`test ${index + 1} passed`);
    } else {
      console.log(`test ${index + 1} failed`);
    }
  });
}

test();
