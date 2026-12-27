let playerScore = 0;
let computerScore = 0;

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
        playerScore += 1
        return `You chose ${game.player} and computer chose ${game.computer}. YOU WIN.`
    }
    else if((game.computer === "scissors" && game.player === "paper") ||
    (game.computer === "paper" && game.player === "rock") ||
    (game.computer === "rock" && game.player === "scissors")) {
        computerScore += 1
        return `You chose ${game.player} and computer chose ${game.computer}. YOU LOST.`
    }
    else {
        return `You chose ${game.player} and computer chose ${game.computer}. DRAW.`
    }

}

function hasGameEnded() {
    if (playerScore === 3 || computerScore === 3) {
        console.log("Game over")
        for (i=0;i<choices.length;i++) {
            choices[i].setAttribute("disabled", "")
        }
        winLabel.style.display = "block"
        winLabel.textContent = `Player scored ${playerScore}. Computer scored ${computerScore}.`
        resetBtn.style.display = "block"
    }
    
}
function displayResult(result) {
    // disable button interactions while computer chooses
    for (i=0;i<choices.length;i++) {
        choices[i].setAttribute("disabled", "")
    }
    resultElement.textContent = "Computer is choosing..."
    // wait 1.8 seconds before displaying result and re-enabling buttons
    setTimeout(function() {
        resultElement.textContent = result;
        for (i=0;i<choices.length;i++) {
            choices[i].removeAttribute("disabled")
        }
    }, 1800)
    
    hasGameEnded()
}

// get all elements with class choice
const choices = document.querySelectorAll(".choice")
const resultElement = document.getElementById("result")
const winLabel = document.getElementById("win-label")
const resetBtn = document.getElementById("reset")

// add EventListener to each element in the NodeList
for (let i=0;i<choices.length;i++) {
    choices[i].addEventListener("click", () => {
    result = rockPaperScissors(choices[i].id);
    displayResult(result)
})
}

resetBtn.addEventListener("click", () => {
    playerScore = computerScore = 0
    winLabel.style.display = resetBtn.style.display = "none"
    for (i=0;i<choices.length;i++) {
        choices[i].removeAttribute("disabled")
    }
})
