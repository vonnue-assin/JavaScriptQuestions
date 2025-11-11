const getCharactorFrequency = require("./pg006");

const testCases = [
  {
    input: "hello",
    expected: { h: 1, e: 1, l: 2, o: 1 },
  },
  {
    input: "programming",
    expected: { p: 1, r: 2, o: 1, g: 2, a: 1, m: 2, i: 1, n: 1 },
  },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = getCharactorFrequency(testCase.input);

    if (result.toString() === testCase.expected.toString()) {
      console.log(`test ${index + 1} passed`);
    } else {
      console.log(`test ${index + 1} failed`);
    }
  });
}

test();
