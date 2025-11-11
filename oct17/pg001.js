// Write a program that takes a sentence as input and returns the word count.

const countWords = (sentence) => {
    if (!sentence || sentence.length === 0) {
        return 0;
    }

    let count = 1;
    for (let i = 0; i < sentence.length; i++) {
        if (sentence[i] === ' ') {
            count++;
        }
    }

    return count;
};

module.exports = countWords;
