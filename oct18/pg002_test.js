const buildStringFromFreq = require("./pg002");

const testCases = [
  { input: { chars: ["a", "b", "c"], freqs: [3, 2, 1] }, expected: "aaabbc" },
  { input: { chars: ["x", "y"], freqs: [4, 0] }, expected: "xxxx" },
  { input: { chars: ["z"], freqs: [5] }, expected: "zzzzz" },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = buildStringFromFreq(
      testCase.input.chars,
      testCase.input.freqs
    );

    if (result === testCase.expected) {
      console.log(`Test ${index + 1} passed`);
    } else {
      console.log(`Test ${index + 1} failed`);
    }
  });
}

test();
