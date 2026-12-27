const choices = ["rock", "paper", "scissors"]

let playerChoice = ""
let computerChoice = ""
let game = {}

let scores = {
    player: 0,
    computer: 0,
    draws: 0
}

for (let i=0;i<3;i++) {
    playerChoice = "rock";
    computerChoice = choices[Math.floor(Math.random() * 3)]

    game = {
        player: playerChoice,
        computer: computerChoice
    }
    if((game.player === "scissors" && game.computer === "paper") ||
    (game.player === "paper" && game.computer === "rock") ||
    (game.player === "rock" && game.computer === "scissors")) {
        console.log("Player won.")
        scores.player += 1
    }
    else if((game.computer === "scissors" && game.player === "paper") ||
    (game.computer === "paper" && game.player === "rock") ||
    (game.computer === "rock" && game.player === "scissors")) {
        console.log("Computer won")
        scores.computer += 1
    }
    else {
        console.log("Draw")
        scores.draws += 1
    }
}

console.log(scores)