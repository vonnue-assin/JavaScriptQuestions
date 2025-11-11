const countOddEvenDigits = require("./pg003");

const testCases = [
  { input: 12345, expected: { odd: 3, even: 2 } },
  { input: 24680, expected: { odd: 0, even: 5 } },
  { input: 13579, expected: { odd: 5, even: 0 } },
  { input: 0, expected: { odd: 0, even: 1 } },
  { input: 111222333, expected: { odd: 6, even: 3 } },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = countOddEvenDigits(testCase.input);

    const passed =
      result.odd === testCase.expected.odd &&
      result.even === testCase.expected.even;

    if (passed) {
      console.log(`Test ${index + 1} passed`);
    } else {
      console.log(`Test ${index + 1} failed`);
    }
  });
}

test();
