function findAndReplace(text, findRegex, replace, flags="") {
    let flagsToUse = "";
    if (flags.includes("g")) flagsToUse = flags
    else flagsToUse = `g${flags}`
    try {
        const regex = new RegExp(findRegex, flagsToUse)
        const replacedString = text.replaceAll(regex, replace)
        resultElement.textContent = replacedString
    } catch (err) {
        errorElement.hidden = false
        errorElement.textContent = err
    }
}

const regexElement = document.getElementById("regex-find")
const replaceElement = document.getElementById("replace-field")
const textAreaElement = document.getElementById("text")
const replaceButton = document.getElementById("replace")
const resultElement = document.getElementById("result")
const errorElement = document.getElementById("error")

replaceButton.addEventListener("click", () => {
    const text = textAreaElement.value
    const findRegex = regexElement.value
    const replace = replaceElement.value
    
    findAndReplace(text,findRegex,replace)
   
})