const rockBtn = document.getElementById("rockBtn");
const paperBtn = document.getElementById("paperBtn");
const scissorsBtn = document.getElementById("scissorsBtn");

const resultBoard = document.getElementById("resultBoard");



let getComputerChoice = () => {
    // This will output a number from 0 - 2
    let randomNumber = Math.floor(Math.random() * 3);

    switch (randomNumber) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

let getHumanChoice = () => {
    let humanChoice = prompt("Enter `rock`, `paper` or `scissors`.").toLowerCase();

    switch (humanChoice) {
        case "rock":
            return "rock";
        case "paper":
            return "paper";
        case "scissors":
            return "scissors";
    }
}


let playGame = () => {
    let humanScore = 0, computerScore = 0;
    
    
    let playRound = (humanChoice, computerChoice) => {
        if (humanChoice === "rock" && computerChoice === "rock") {
            resultBoard.innerText = "Tie";
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            resultBoard.innerText = "You lose! Paper beats rock!";
            ++computerScore;
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            resultBoard.innerText = "You win! Rock beats scissors!";
            ++humanScore;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            resultBoard.innerText = "You win! Paper beats rock!";
            ++humanScore;
        } else if (humanChoice === "paper" && computerChoice === "paper") {
            resultBoard.innerText = "Tie!";
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            resultBoard.innerText = "You lose! Scissors beat paper!";
            ++computerScore;    
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            resultBoard.innerText = "You lose! Rock beats scissors";
            ++computerScore;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            resultBoard.innerText = "You win! Scissors beat paper!";
            ++humanScore;
        } else if (humanChoice === "scissors" && computerChoice === "scissors") {
            resultBoard.innerText = "Tie!";
        }
    }

    rockBtn.addEventListener("click", (event) => {
        playRound("rock", getComputerChoice());
    })
    paperBtn.addEventListener("click", (event) => {
        playRound("paper", getComputerChoice());
    })
    scissorsBtn.addEventListener("click", (event) => {
        playRound("scissors", getComputerChoice());
    })

    // for (let i = 0; i < 5; ++i){
    //     playRound(getHumanChoice(), getComputerChoice());
    //     console.log(`Human score: ${humanScore}\nComputer score: ${computerScore}`);
    // }
}

playGame();