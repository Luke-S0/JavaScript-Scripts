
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
        console.log("Player won.")
    }
    else if((game.computer === "scissors" && game.player === "paper") ||
    (game.computer === "paper" && game.player === "rock") ||
    (game.computer === "rock" && game.player === "scissors")) {
        console.log("Computer won")
    }
    else {
        console.log("Draw")
    }

}

rockPaperScissors("rock")