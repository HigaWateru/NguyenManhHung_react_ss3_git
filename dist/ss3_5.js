"use strict";
let firstName = "john";
let lastName = "doe";
const change = (name) => {
    if (!name)
        return "";
    return name.charAt(0).toUpperCase() + name.slice(1);
};
let fullName = `${change(firstName)} ${change(lastName)}`;
console.log("Full name: ", fullName);
