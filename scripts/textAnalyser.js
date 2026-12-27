function textAnalysis(text) {
    const words = text.trim().split(" ")
    const wordsWithoutSpaces = words.filter(word => !["", "\n"].includes(word))
    
    const wordCount = wordsWithoutSpaces.length

    const summary = `Word Count: ${wordCount}`
    return summary
}

const textInputElement = document.getElementById("text")
const analyseButton = document.getElementById("analyseButton")
const result = document.getElementById("result")

analyseButton.addEventListener("click", () => {
    const textToAnalyse = textInputElement.value;
    const summary = textAnalysis(textToAnalyse);
    result.textContent = summary;
})