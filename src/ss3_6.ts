let num1: number = 10, num2: number = 2

const show = (a: number, b: number):void => {
    console.log("Cong: ", a + b)
    console.log("Tru: ", a - b)
    console.log("Nhan: ", a * b)
    console.log("Chia: ", a / b)
}
show(num1, num2)
let num4: string = "10"
let num5: boolean = true
console.log(num4 + num5)
// Dùng dấu + với 1 chuỗi và kiểu khác thì trình biên dịch sẽ tự động chuyển kiểu