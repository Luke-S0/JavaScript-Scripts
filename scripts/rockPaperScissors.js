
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

const rockButton = document.getElementById("rock")
const paperButton = document.getElementById("paper")
const scissorsButton = document.getElementById("scissors")
const resultElement = document.getElementById("result")

rockButton.addEventListener("click", () => {
    result = rockPaperScissors("rock");
    resultElement.textContent = result;
})

paperButton.addEventListener("click", () => {
    result = rockPaperScissors("paper");
    resultElement.textContent = result;
})

scissorsButton.addEventListener("click", () => {
    result = rockPaperScissors("scissors");
    resultElement.textContent = result;
})