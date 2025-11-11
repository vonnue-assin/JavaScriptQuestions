const sumDivisibleByThree = require("./pg003");

const testCases = [
  {
    input: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    expected: 18,
  },
  {
    input: [10, 20, 30, 40, 50],
    expected: 30,
  },
  {
    input: [15, 25, 35, 45, 55],
    expected: 60,
  },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = sumDivisibleByThree(testCase.input);

    if (result.toString() === testCase.expected.toString()) {
      console.log(`test ${index + 1} passed`);
    } else {
      console.log(`test ${index + 1} failed`);
    }
  });
}

test();
