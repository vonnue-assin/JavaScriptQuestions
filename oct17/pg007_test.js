const isPerfectSquare = require("./pg007");

const testCases = [
  { input: 16, expected: true },
  { input: 10, expected: false },
  { input: 25, expected: true },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = isPerfectSquare(testCase.input);

    if (result.toString() === testCase.expected.toString()) {
      console.log(`test ${index + 1} passed`);
    } else {
      console.log(`test ${index + 1} failed`);
    }
  });
}

test();
