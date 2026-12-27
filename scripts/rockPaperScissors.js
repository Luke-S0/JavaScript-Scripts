
function rockPaperScissors(playerChoice) {
    const choices = ["rock", "paper", "scissors"]
    const computerChoice = choices[Math.floor(Math.random() * 3)]

    let game = {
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

function displayResult(result, element, choices) {
    for (i=0;i<choices.length;i++) {
        choices[i].setAttribute("disabled", "")
    }
    element.textContent = "Computer is choosing..."
    setTimeout(function() {
        element.textContent = result;
        for (i=0;i<choices.length;i++) {
            choices[i].removeAttribute("disabled")
        }
    }, 3000)
    
}

const choices = document.querySelectorAll(".choice")
for (let i=0;i<choices.length;i++) {
    choices[i].addEventListener("click", () => {
    result = rockPaperScissors(choices[i].id);
    displayResult(result, resultElement, choices)
})
}
const resultElement = document.getElementById("result")
