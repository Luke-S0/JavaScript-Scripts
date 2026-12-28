function findAndReplace(text, findRegex, replace, flags="") {
    let flagsToUse = "";
    if (flags.includes("g")) flagsToUse = flags
    else flagsToUse = `g${flags}`
    const regex = new RegExp(findRegex, flagsToUse)
    const replacedString = text.replaceAll(regex, replace)
    console.log(replacedString)
}