"use strict";
const str = "banana";
const change = (str) => {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (result.indexOf(char) == -1)
            result += char;
    }
    return result;
};
console.log(change(str));
