function textAnalysis(text) {
    const charactersToDiscardIfSplit = ["", "\n", ".", "!", "?",":", ";", "@", "'", "\"", "#", "`", "~", "=", "+", "-", "_", "(", ")", "*", "&", "^", "%", "$", "£"]
    const words = text.trim().split(" ")
    const wordsWithoutSingleSpecialCharacters = words.filter(word => !charactersToDiscardIfSplit.includes(word))
    
    const wordCount = wordsWithoutSingleSpecialCharacters.length
    const characterCount = words.length

    let longestWord = {
        word: wordsWithoutSingleSpecialCharacters[0],
        length: wordsWithoutSingleSpecialCharacters[0].length
    }
    let shortestWord = {
        word: wordsWithoutSingleSpecialCharacters[0],
        length: wordsWithoutSingleSpecialCharacters[0].length
    }

    for (let i=0;i<wordsWithoutSingleSpecialCharacters.length;i++) {
        const word = wordsWithoutSingleSpecialCharacters[i]
        const length = wordsWithoutSingleSpecialCharacters[i].length
        if (length > longestWord.length) {
            longestWord.word = word;
            longestWord.length = length;
        }
        else if (length < shortestWord.length) {
            shortestWord.word = word;
            shortestWord.length = length;
        }
    }
    const summary = `Word Count: ${wordCount}
Character Count: ${characterCount}
Longest Word: ${longestWord.word} (${longestWord.length} characters)
Shortest Word: ${shortestWord.word} (${shortestWord.length} characters)`

    return summary
}

/*
const textInputElement = document.getElementById("text")
const analyseButton = document.getElementById("analyseButton")
const result = document.getElementById("result")

analyseButton.addEventListener("click", () => {
    const textToAnalyse = textInputElement.value;
    const summary = textAnalysis(textToAnalyse);
    result.textContent = summary;
})
*/
console.log(textAnalysis("The quick brown fox jumps over the lazy dog"))