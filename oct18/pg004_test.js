const findLargestPrime = require("./pg004");

const testCases = [
  { input: [2, 3, 5, 7, 4, 6], expected: 7 },
  { input: [4, 6, 8, 9], expected: null },
  { input: [11, 13, 17, 19], expected: 19 },
  { input: [10, 5, 2, 8], expected: 5 },
  { input: [], expected: null },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = findLargestPrime(testCase.input);
    const passed = result === testCase.expected;

    if (passed) {
      console.log(`Test ${index + 1} passed`);
    } else {
      console.log(`Test ${index + 1} failed`);
    }
  });
}

test();
