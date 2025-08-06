function getInput(): { a: number; b: number } {
    const input1 = document.getElementById("input1") as HTMLInputElement
    const input2 = document.getElementById("input2") as HTMLInputElement
    const a = parseFloat(input1.value)
    const b = parseFloat(input2.value)
    if (isNaN(a) || isNaN(b)) throw new Error("Dữ liệu không hợp lệ")
    return { a, b }
}
const add = (a: number, b: number): number => a + b
const sub = (a: number, b: number): number => a - b
const mul = (a: number, b: number): number => a * b
const div = (a: number, b: number): number => {
    if (b === 0) throw new Error("Error")
    return a / b
}
const power = (a: number, b: number): number => Math.pow(a, b)
const sqrt = (a: number, b: number): number => {
    if (b === 0) throw new Error("Error")
    return Math.pow(a, 1 / b)
}
const factorial = (n: number): number => {
    if (n < 0 || !Number.isInteger(n)) throw new Error("Error")
    let result = 1
    for (let i = 2; i <= n; i++) result *= i
    return result
}
const showResult = (message: string) => {
    (document.getElementById("result") as HTMLElement).textContent = `Kết quả: ${message}`
    (document.getElementById("error") as HTMLElement).textContent = ""
}
const showError = (message: string) => {
    (document.getElementById("error") as HTMLElement).textContent = message
    (document.getElementById("result") as HTMLElement).textContent = "Kết quả: "
}
const setup = (): void => {
    document.getElementById("add")?.addEventListener("click", () => {
        try {
            const { a, b } = getInput()
            showResult(add(a, b).toString())
        } catch (e: any) {
            showError(e.message)
        }
    })
    document.getElementById("sub")?.addEventListener("click", () => {
        try {
            const { a, b } = getInput()
            showResult(sub(a, b).toString())
        } catch (e: any) {
            showError(e.message)
        }
    })
    document.getElementById("mul")?.addEventListener("click", () => {
        try {
            const { a, b } = getInput()
            showResult(mul(a, b).toString())
        } catch (e: any) {
            showError(e.message)
        }
    })
    document.getElementById("div")?.addEventListener("click", () => {
        try {
            const { a, b } = getInput()
            showResult(div(a, b).toString())
        } catch (e: any) {
            showError(e.message)
        }
    })
    document.getElementById("power")?.addEventListener("click", () => {
        try {
            const { a, b } = getInput()
            showResult(power(a, b).toString())
        } catch (e: any) {
            showError(e.message)
        }
    })
    document.getElementById("sqrt")?.addEventListener("click", () => {
        try {
            const { a, b } = getInput()
            showResult(sqrt(a, b).toString())
        } catch (e: any) {
            showError(e.message)
        }
    })
    document.getElementById("factorial")?.addEventListener("click", () => {
        try {
            const a = Number((document.getElementById("input1") as HTMLInputElement).value)
            if (isNaN(a)) throw new Error("Dữ liệu không hợp lệ")
            showResult(factorial(a).toString())
        } catch (e: any) {
            showError(e.message)
        }
    })
}

setup()
