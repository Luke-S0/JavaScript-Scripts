const hoursElement = document.getElementById("hours")
const minsElement = document.getElementById("mins")
const secondsElement = document.getElementById("seconds")
const dateElement = document.getElementById("date")

function updateDateAndTime() {
    const dateNow = new Date();
    hoursElement.textContent = dateNow.getHours()
    minsElement.textContent = dateNow.getMinutes()
    secondsElement.textContent = dateNow.getSeconds()

    dateElement.textContent = dateNow.toLocaleDateString()
}

function stopwatch() {
    const dateAtStartOfStopwatch = new Date()
    setInterval(() => {
        const currentDate = new Date()
        secondsDiff = currentDate.getSeconds() - dateAtStartOfStopwatch.getSeconds()
        console.log(secondsDiff)
    },1000)
}

document.addEventListener("DOMContentLoaded", () => {
    setInterval(updateDateAndTime, 1000)
})

