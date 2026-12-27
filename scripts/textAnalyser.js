function textAnalysis(text) {
    const words = text.trim().split(" ")
    const wordsWithoutSpaces = words.filter(word => word !== "")
    
    const wordCount = wordsWithoutSpaces.length

    const summary = `Word Count: ${wordCount}`
    return summary
}
