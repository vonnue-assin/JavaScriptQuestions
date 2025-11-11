const constructNewWord = require("./pg009");

const testCases = [
  { input1: "listen", input2: "silent", expected: true },
  { input1: "restful", input2: "fluster", expected: true },
  { input1: "hello", input2: "world", expected: false },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = constructNewWord(testCase.input);

    if (result.toString() === testCase.expected.toString()) {
      console.log(`test ${index + 1} passed`);
    } else {
      console.log(`test ${index + 1} failed`);
    }
  });
}

test();
