const findLongestAscendingSequence = require("./pg001");

const testCases = [
  { input: [1, 2, 3, 2, 4, 5, 6], expected: [2, 4, 5, 6] },
  { input: [5, 4, 3, 2, 1], expected: [5] },
  { input: [1, 2, 3, 4, 5], expected: [1, 2, 3, 4, 5] },
  { input: [], expected: [] },
  { input: [10], expected: [10] },
  { input: [1, 3, 2, 4, 6, 5, 7, 8], expected: [5, 7, 8] },
  { input: [1, 2, 2, 3], expected: [2, 3] },
];

function arraysEqual(a, b) {
  return a.length === b.length && a.every((val, i) => val === b[i]);
}

function test() {
  testCases.forEach((testCase, index) => {
    const result = findLongestAscendingSequence(testCase.input);

    if (arraysEqual(result, testCase.expected)) {
      console.log(`Test ${index + 1} passed`);
    } else {
      console.log(
        `Test ${index + 1} failed. Expected ${JSON.stringify(
          testCase.expected
        )}, got ${JSON.stringify(result)}`
      );
    }
  });
}

test();
