const rockBtn = document.getElementById("rockBtn");
const paperBtn = document.getElementById("paperBtn");
const scissorsBtn = document.getElementById("scissorsBtn");

const resultBoard = document.getElementById("resultBoard");
resultBoard.innerText = "Welcome to Rock, Paper, Scissors. Please click on an option to get started!";

let humanScore = 0, computerScore = 0;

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

// let getHumanChoice = () => {
//     let humanChoice = prompt("Enter `rock`, `paper` or `scissors`.").toLowerCase();

//     switch (humanChoice) {
//         case "rock":
//             return "rock";
//         case "paper":
//             return "paper";
//         case "scissors":
//             return "scissors";
//     }
// }

function checkScore() {
    if (humanScore === 5) {
        resultBoard.innerText = "You win!";
        humanScore = 0;
        computerScore = 0;
    } else if (computerScore === 5) {
        resultBoard.innerText = "You lose!"
    } 
}

let playGame = () => {
    let playRound = (humanChoice, computerChoice) => {
        if (humanChoice === "rock" && computerChoice === "rock") {
            resultBoard.innerText = `Tie!\nHuman score: ${humanScore}\n Computer score: ${computerScore}`;
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            ++computerScore;
            resultBoard.innerText = `You lose! Paper beats rock!\nHuman score: ${humanScore}\n Computer score: ${computerScore}`;
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            ++humanScore;
            resultBoard.innerText = `You win! Rock beats scissors!\nHuman score: ${humanScore}\n Computer score: ${computerScore}`;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            ++humanScore;
            resultBoard.innerText = `You win! Paper beats rock!\nHuman score: ${humanScore}\n Computer score: ${computerScore}`;
        } else if (humanChoice === "paper" && computerChoice === "paper") {
            resultBoard.innerText = `Tie!\nHuman score: ${humanScore}\n Computer score: ${computerScore}`;
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            ++computerScore;
            resultBoard.innerText = `You lose! Scissors beat paper!\nHuman score: ${humanScore}\n Computer score: ${computerScore}`;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            ++computerScore;
            resultBoard.innerText = `You lose! Rock beats scissors\nHuman score: ${humanScore}\n Computer score: ${computerScore}`;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            ++humanScore;
            resultBoard.innerText = `You win! Scissors beat paper!\nHuman score: ${humanScore}\n Computer score: ${computerScore}`;
        } else if (humanChoice === "scissors" && computerChoice === "scissors") {
            resultBoard.innerText = `Tie!\nHuman score: ${humanScore}\n Computer score: ${computerScore}`;
        }
    }

    rockBtn.addEventListener("click", (event) => {
        if (humanScore === 5 || computerScore === 5) {
            checkScore();
        } else {
            playRound("rock", getComputerChoice());
        }
    })
    paperBtn.addEventListener("click", (event) => {
        if (humanScore === 5 || computerScore === 5) {
            checkScore();
        } else {
            playRound("paper", getComputerChoice());
        }
    })
    scissorsBtn.addEventListener("click", (event) => {
        if (humanScore === 5 || computerScore === 5) {
            checkScore();
        } else {
            playRound("scissors", getComputerChoice());
        }
    })

    // for (let i = 0; i < 5; ++i){
    //     playRound(getHumanChoice(), getComputerChoice());
    //     console.log(`Human score: ${humanScore}\nComputer score: ${computerScore}`);
    // }
}

playGame();