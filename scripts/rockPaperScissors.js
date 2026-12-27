const choices = ["rock", "paper", "scissors"]

let userChoice = "rock";
let computerChoice = choices[Math.floor(Math.random() * 3)]

let game = {
    user: userChoice,
    computer: computerChoice
}
if((game.user === "scissors" && game.computer === "paper") ||
(game.user === "paper" && game.computer === "rock") ||
(game.user === "rock" && game.computer === "scissors")) {
    console.log("Player won.")
}
else if((game.computer === "scissors" && game.user === "paper") ||
(game.computer === "paper" && game.user === "rock") ||
(game.computer === "rock" && game.user === "scissors")) {
    console.log("Computer won")
}
else {
    console.log("Tie")
}