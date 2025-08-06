"use strict";
const toNumber = (value) => {
    if (typeof value == "number")
        return value;
    if (value.trim() == "")
        return null;
    if (isNaN(Number(value.trim())))
        return null;
    return Number(value.trim());
};
const add = (a, b) => {
    const x = toNumber(a), y = toNumber(b);
    if (!x || !y)
        return null;
    return x + y;
};
console.log(add("10", 5));
const sub = (a, b) => {
    const x = toNumber(a), y = toNumber(b);
    if (!x || !y)
        return null;
    return x - y;
};
console.log(sub("10", 7));
const mul = (a, b) => {
    const x = toNumber(a), y = toNumber(b);
    if (!x || !y)
        return null;
    return x * y;
};
console.log(mul("20", 3));
const div = (a, b) => {
    const x = toNumber(a), y = toNumber(b);
    if (!x || !y || y == 0)
        return null;
    return x / y;
};
console.log(div(20, "3"));
