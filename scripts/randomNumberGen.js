function generateInt(minimumBound, maximumBound) {

    const randInt = Math.floor(Math.random() * (maximumBound+1 - minimumBound) + minimumBound)
    return randInt

}

const minBoundElement = document.getElementById("minBound");
const maxBoundElement = document.getElementById("maxBound");
const generateBtnElement = document.getElementById("generateNumber")
const resultElement = document.getElementById("result")

generateBtnElement.addEventListener("click", () => {
    const minimumBound = Number(minBoundElement.value);
    const maximumBound = Number(maxBoundElement.value);
    const randInt = generateInt(minimumBound, maximumBound, resultElement);
    resultElement.textContent = randInt;
});