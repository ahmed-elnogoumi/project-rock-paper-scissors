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
        case "p":
            return "paper";
        case "s":
            return "scissors";
    }
}


let playGame = () => {
    let humanScore = 0, computerScore = 0;
    
    let playRound = (humanChoice, computerChoice) => {
    switch (humanChoice, computerChoice) {
        case "rock" && "rock":
            console.log("Tie!");
            break;
        case "rock" && "paper":
            console.log("You lose! Paper beats rock!");
            ++computerScore;
            break;
        case "rock" && "scissors":
            console.log("You win! Rock beats scissors!");
            ++humanScore;
            break;
        case "paper" && "rock":
            console.log("You win! Paper beats rock!");
            ++humanScore;
            break;
        case "paper" && "paper":
            console.log("Tie!");
            break;
        case "paper" && "scissors":
            console.log("You lose! Scissors beat paper!");
            ++computerScore;
            break;
        case "scissors" && "rock":
            console.log("You lose! Rock beats scissors");
            ++computerScore;
            break;
        case "scissors" && "paper":
            console.log("You win! Scissors beat paper!");
            ++humanScore;
            break;
        case "scissors" && "scissors":
            console.log("Tie!");
            break;
        }
    }

    for (let i = 0; i < 5; ++i){
        playRound(getHumanChoice(), getComputerChoice());
        console.log(`Human score: ${humanScore}\nComputer score: ${computerScore}`);
    }
}

playGame();