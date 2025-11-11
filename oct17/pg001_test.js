const countWords = require("./pg001");

const testCases = [
  { input: "Hello world", expected: 2 },
  { input: "This is a sample sentence.", expected: 5 },
  { input: "Programming is fun!", expected: 3 },
];

function test() { 
  testCases.forEach((testCase, index) => {
    const result = countWords(testCase.input);

    if (result === testCase.expected) {
      console.log(`test ${index + 1} passed`);
    } else {
      console.log(`test ${index + 1} failed`);
    }
  });
}

test();
