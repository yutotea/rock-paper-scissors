/*
1. create a function for getComputerChoice
2. use Math.random so that getComputerChoice will randomly return string "rock" or "paper" or "scissors"
3. if getComputerChoice is less than 1/3 then return "rock"
4. if getComputerChoice is greater than 1/3 but less than 2/3 than return "paper"
5. if getComputerChoice is greater than 2/3 then return "scissors"

6. create a function for getHumanChoice
7. let userInput = prompt to get input from user prompt("rock, paper or scissors?")
8. userInput = userInput.toLowerCase();
9. if userInput === "rock" then return userInput
10. if userInput === "paper" then return userInput
11. if userInput === "scissors" then return userInput


12. create 2 variables for humanScore and computerScore in global scope
13. initialize these with 0

14. create a function for playRound with parameters (humanChoice, computerChoice)
15. if computerChoice === humanChoice then console.log("It's a tie!")
16. else if computerChoice === "rock" && humanChoice === "paper" then console.log(“You win! Paper beats Rock”) and ++humanScore
17. else if computerChoice === "rock" && humanChoice === "scissors" then console.log(“You lose! Scissors loses to Rock”) and ++computerScore
18. else if computerChoice === "paper" && humanChoice === "rock" then console.log("You lose! Rock loses to Paper") and ++computerScore
19. else if computerChoice === "paper" && humanChoice === "scissors" then console.log("You win! Scissors beats Paper") and ++humanScore
20. else if computerChoice === "scissors" && humanChoice === "rock" then console.log(“You win! Rock beats Scissors”) and ++humanScore
21. else if computerChoice === "scissors" && humanChoice === "paper" then console.log(“You lose! Scissors beats Paper”) and ++computerScore

22. create a function for playGame and move playRound function and score variables inside
23. play 5 rounds by calling playRound 5 times
24. do this with loops?
25. for the loop include console.log to show the computer and human score everytime the round repeats
*/

function getComputerChoice () {
    let computerChoice = Math.random();

    if (computerChoice <= 1/3) {
        return "rock";
    } else if (computerChoice > 1/3 && computerChoice <= 2/3) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice () {
    let userInput = prompt("rock, paper or scissors?");
    userInput = userInput.toLowerCase();

    if (userInput === "rock") {
        return "rock";
    } else if (userInput === "paper") {
        return "paper";
    } else {
        return "scissors";
    }
}

function playGame () {
    let humanScore = 0 
    let computerScore = 0

    function playRound (humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log ("It's a tie!");
        } else if (computerChoice === "rock" && humanChoice === "paper") {
            console.log ("Winner! Computer chose rock and you chose paper");
            humanScore++;
        } else if (computerChoice === "rock" && humanChoice === "scissors") {
            console.log("Loser! Computer chose rock and you chose scissors");
            computerScore++;
        } else if (computerChoice === "paper" && humanChoice === "rock") {
            console.log("Loser! Computer chose paper and you chose rock");
            computerScore++;
        } else if (computerChoice === "paper" && humanChoice === "scissors") {
            console.log("Winner! Computer chose paper and you chose scissors");
            humanScore++;
        } else if (computerChoice === "scissors" && humanChoice === "rock") {
            console.log("Winner! Computer chose scissors and you chose rock");
            humanScore++;
        } else if (computerChoice === "scissors" && humanChoice === "paper") {
            console.log("Loser! Computer chose scissors and you chose paper");
            computerScore++;
        } 
    }
    
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
        
        console.log(`Human score: ${humanScore}`, `Computer score: ${computerScore}`)
    }
    
    if (humanScore === computerScore) {
        alert("Man... It's a tie ");
    } else if (humanScore > computerScore) {
        alert("You win brother...");
    } else {
        alert("You lose oh no...");
    }
}

playGame();

   