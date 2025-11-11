const getEvenNumbers = require("./pg002");

const testCases = [
  {
    input: [1, 2, 3, 4, 5, 6],
    expected: [2, 4, 6],
  },
  {
    input: [7, 8, 9, 10, 11, 12],
    expected: [8, 10, 12],
  },
  {
    input: [2, 4, 6, 8, 10],
    expected: [2, 4, 6, 8, 10],
  },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = getEvenNumbers(testCase.input);

    if (result.toString() === testCase.expected.toString()) {
      console.log(`test ${index + 1} passed`);
    } else {
      console.log(`test ${index + 1} failed`);
    }
  });
}

test();
