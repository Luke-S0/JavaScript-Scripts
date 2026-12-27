function generateInt(minimumBound, maximumBound, decimalPlaces) {

    const randInt = (Math.random() * (maximumBound+1 - minimumBound) + minimumBound).toFixed(decimalPlaces)
    return randInt

}

const minBoundElement = document.getElementById("minBound");
const maxBoundElement = document.getElementById("maxBound");
const dpElement = document.getElementById("decimalPlaces");
const generateBtnElement = document.getElementById("generateNumber")
const resultElement = document.getElementById("result")

generateBtnElement.addEventListener("click", () => {
    const minimumBound = Number(minBoundElement.value);
    const maximumBound = Number(maxBoundElement.value);
    const decimalPlaces = Number(dpElement.value);
    const randInt = generateInt(minimumBound, maximumBound, decimalPlaces);
    resultElement.textContent = randInt;
});