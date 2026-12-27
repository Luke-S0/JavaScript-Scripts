
function rockPaperScissors(playerChoice) {
    const choices = ["rock", "paper", "scissors"]
    computerChoice = choices[Math.floor(Math.random() * 3)]

    game = {
        player: playerChoice,
        computer: computerChoice
    }
    if((game.player === "scissors" && game.computer === "paper") ||
    (game.player === "paper" && game.computer === "rock") ||
    (game.player === "rock" && game.computer === "scissors")) {
        return "Player won."
    }
    else if((game.computer === "scissors" && game.player === "paper") ||
    (game.computer === "paper" && game.player === "rock") ||
    (game.computer === "rock" && game.player === "scissors")) {
        return "Computer won"
    }
    else {
        return "Draw"
    }

}

function displayResult(result, element) {
    element.textContent = "Computer is choosing..."
    setTimeout(function() {
        element.textContent = result
    }, 3000)
}

const rockButton = document.getElementById("rock")
const paperButton = document.getElementById("paper")
const scissorsButton = document.getElementById("scissors")
const resultElement = document.getElementById("result")

rockButton.addEventListener("click", () => {
    result = rockPaperScissors("rock");
    displayResult(result, resultElement)
})

paperButton.addEventListener("click", () => {
    result = rockPaperScissors("paper");
    displayResult(result, resultElement)
})

scissorsButton.addEventListener("click", () => {
    result = rockPaperScissors("scissors");
    displayResult(result, resultElement)
})