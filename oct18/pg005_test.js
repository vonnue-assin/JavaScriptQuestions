const isLeapYear = require("./pg005");

const testCases = [
  { input: 2020, expected: true },
  { input: 2021, expected: false },
  { input: 2400, expected: true },
  { input: 2010, expected: false },
  { input: 1888, expected: true },
  { input: 0, expected: true },
  { input: -400, expected: true },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = isLeapYear(testCase.input);
    const passed = result === testCase.expected;

    if (passed) {
      console.log(`Test ${index + 1} passed`);
    } else {
      console.log(`Test ${index + 1} failed`);
    }
  });
}

test();
