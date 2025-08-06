"use strict";
let num1 = 10, num2 = 2;
const show = (a, b) => {
    console.log("Cong: ", a + b);
    console.log("Tru: ", a - b);
    console.log("Nhan: ", a * b);
    console.log("Chia: ", a / b);
};
show(num1, num2);
let num4 = "10";
let num5 = true;
console.log(num4 + num5);
// Dùng dấu + với 1 chuỗi và kiểu khác thì trình biên dịch sẽ tự động chuyển kiểu
