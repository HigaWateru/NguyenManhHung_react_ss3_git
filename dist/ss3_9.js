"use strict";
function getInput() {
    const input1 = document.getElementById("input1");
    const input2 = document.getElementById("input2");
    const a = parseFloat(input1.value);
    const b = parseFloat(input2.value);
    if (isNaN(a) || isNaN(b))
        throw new Error("Dữ liệu không hợp lệ");
    return { a, b };
}
const add = (a, b) => a + b;
const sub = (a, b) => a - b;
const mul = (a, b) => a * b;
const div = (a, b) => {
    if (b === 0)
        throw new Error("Error");
    return a / b;
};
const power = (a, b) => Math.pow(a, b);
const sqrt = (a, b) => {
    if (b === 0)
        throw new Error("Error");
    return Math.pow(a, 1 / b);
};
const factorial = (n) => {
    if (n < 0 || !Number.isInteger(n))
        throw new Error("Error");
    let result = 1;
    for (let i = 2; i <= n; i++)
        result *= i;
    return result;
};
const showResult = (message) => {
    document.getElementById("result").textContent = `Kết quả: ${message}`(document.getElementById("error")).textContent = "";
};
const showError = (message) => {
    document.getElementById("error").textContent = message(document.getElementById("result")).textContent = "Kết quả: ";
};
const setup = () => {
    var _a, _b, _c, _d, _e, _f, _g;
    (_a = document.getElementById("add")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => {
        try {
            const { a, b } = getInput();
            showResult(add(a, b).toString());
        }
        catch (e) {
            showError(e.message);
        }
    });
    (_b = document.getElementById("sub")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", () => {
        try {
            const { a, b } = getInput();
            showResult(sub(a, b).toString());
        }
        catch (e) {
            showError(e.message);
        }
    });
    (_c = document.getElementById("mul")) === null || _c === void 0 ? void 0 : _c.addEventListener("click", () => {
        try {
            const { a, b } = getInput();
            showResult(mul(a, b).toString());
        }
        catch (e) {
            showError(e.message);
        }
    });
    (_d = document.getElementById("div")) === null || _d === void 0 ? void 0 : _d.addEventListener("click", () => {
        try {
            const { a, b } = getInput();
            showResult(div(a, b).toString());
        }
        catch (e) {
            showError(e.message);
        }
    });
    (_e = document.getElementById("power")) === null || _e === void 0 ? void 0 : _e.addEventListener("click", () => {
        try {
            const { a, b } = getInput();
            showResult(power(a, b).toString());
        }
        catch (e) {
            showError(e.message);
        }
    });
    (_f = document.getElementById("sqrt")) === null || _f === void 0 ? void 0 : _f.addEventListener("click", () => {
        try {
            const { a, b } = getInput();
            showResult(sqrt(a, b).toString());
        }
        catch (e) {
            showError(e.message);
        }
    });
    (_g = document.getElementById("factorial")) === null || _g === void 0 ? void 0 : _g.addEventListener("click", () => {
        try {
            const a = Number(document.getElementById("input1").value);
            if (isNaN(a))
                throw new Error("Dữ liệu không hợp lệ");
            showResult(factorial(a).toString());
        }
        catch (e) {
            showError(e.message);
        }
    });
};
setup();
