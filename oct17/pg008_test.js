const longestCommonPrefix = require("./pg008");

const testCases = [
  {
    input: ["flower", "flow", "flight"],
    expected: "fl"
  },
  {
    input: ["dog", "racecar", "car"],
    expected: null
  },
  {
    input: ["apple", "app", "application"],
    expected: "ap"
  }
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = longestCommonPrefix(testCase.input);

    if (result === testCase.expected) {
      console.log(`Test ${index + 1} passed`);
    } else {
      console.log(`Test ${index + 1} failed`);
      console.log(`  Input: ${JSON.stringify(testCase.input)}`);
      console.log(`  Expected: ${JSON.stringify(testCase.expected)}`);
      console.log(`  Got: ${JSON.stringify(result)}`);
    }
  });
}

test();
