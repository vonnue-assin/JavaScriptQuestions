const reverseEachWord = require("./pg0010");

const testCases = [
  {
    input: "Hello world",
    expected: "olleH dlrow"
  },
  {
    input: "Programmers are awesome",
    expected: "sremmargorP era emosewa"
  },
  {
    input: "Programming is fun",
    expected: "gnimmargorP si nuf"
  }
];

function test() {
  testCases.forEach((testCase, index) => {
    const result = reverseEachWord(testCase.input);

    if (result.toString() === testCase.expected.toString()) {
      console.log(`test ${index + 1} passed`);
    } else {
      console.log(`test ${index + 1} failed`);
    }
  });
}

test();
