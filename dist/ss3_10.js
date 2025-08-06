"use strict";
const str = "hello world apple banana orange pumpkin cucumber";
function hasUniqueChars(word) {
    const charSet = new Set();
    for (const char of word) {
        if (charSet.has(char))
            return false;
        charSet.add(char);
    }
    return true;
}
const findWord = (str) => {
    const words = str.split(/\s+/).map(word => word.replace(/[.,!?]/g, ''));
    let longestWord = "";
    for (const word of words)
        if (hasUniqueChars(word) && word.length > longestWord.length)
            longestWord = word;
    return longestWord;
};
console.log(findWord(str));
