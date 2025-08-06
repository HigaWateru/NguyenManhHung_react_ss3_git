let firstName: string = "john"
let lastName: string = "doe"

const change = (name: string): string => {
    if(!name) return ""
    return name.charAt(0).toUpperCase() + name.slice(1)
}

let fullName: string = `${change(firstName)} ${change(lastName)}`
console.log("Full name: ", fullName)