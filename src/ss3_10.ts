const str: string = "hello world apple banana orange pumpkin cucumber";
function hasUniqueChars(word: string): boolean {
    const charSet = new Set<string>()
    for (const char of word) {
        if (charSet.has(char)) return false
        charSet.add(char)
    }
    return true
}
const findWord = (str: string): string => {
    const words = str.split(/\s+/).map(word => word.replace(/[.,!?]/g, ''))
    let longestWord = ""
    for (const word of words) if (hasUniqueChars(word) && word.length > longestWord.length) longestWord = word
    return longestWord
}
console.log(findWord(str))