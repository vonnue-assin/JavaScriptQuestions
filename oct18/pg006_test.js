const toPascalCase = require("./pg006");

const testCases = [
  { input: "Hello world", expected: "HelloWorld" },
  { input: "Hello world", expected: "Helloworld" },
  { input: "hello world", expected: "HelloWorld" },
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = toPascalCase(testCase.input);
    const passed = result === testCase.expected;

    if (passed) {
      console.log(`Test ${index + 1} passed`);
    } else {
      console.log(`Test ${index + 1} failed`);
    }
  });
}

test();
