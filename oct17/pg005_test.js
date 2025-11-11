const findMissingNumber = require("./pg005");

const testCases = [
  {
    input: [1, 2, 3, 5, 6],
    expected: 4,
  },
  {
    input: [10, 11, 13, 14, 15],
    expected: 12,
  },
  {
    input: [2, 3, 4, 5, 6],
    expected: 1,
  },
  {
    input: [],
    expected: null,
  },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = findMissingNumber(testCase.input);

    if (result === testCase.expected) {
      console.log(`test ${index + 1} passed`);
    } else {
      console.log(`test ${index + 1} failed`);
    }
  });
}

test();
