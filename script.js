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
            console.log("Tie!");
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            console.log("You lose! Paper beats rock!");
            ++computerScore;
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! Rock beats scissors!");
            ++humanScore;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            console.log("You win! Paper beats rock!");
            ++humanScore;
        } else if (humanChoice === "paper" && computerChoice === "paper") {
            console.log("Tie!");
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            console.log("You lose! Scissors beat paper!");
            ++computerScore;    
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            console.log("You lose! Rock beats scissors");
            ++computerScore;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            console.log("You win! Scissors beat paper!");
            ++humanScore;
        } else if (humanChoice === "scissors" && computerChoice === "scissors") {
            console.log("Tie!");
        }
    }

    for (let i = 0; i < 5; ++i){
        playRound(getHumanChoice(), getComputerChoice());
        console.log(`Human score: ${humanScore}\nComputer score: ${computerScore}`);
    }
}

playGame();