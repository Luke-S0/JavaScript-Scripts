function textAnalysis(text) {
    const words = text.trim().split(" ")
    const wordsWithoutSpaces = words.filter(word => !["", "\n"].includes(word))
    
    const wordCount = wordsWithoutSpaces.length

    const summary = `Word Count: ${wordCount}`
    return summary
}

console.log(textAnalysis("The quick   brown fox jumps over the lazy dog."))