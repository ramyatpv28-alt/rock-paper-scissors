let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
  return prompt("Rock, paper, or scissors?");
}

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    return "It's a tie!";
  }

  const humanWins =
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper");

  if (humanWins) {
    humanScore++;
    return `You win! ${humanChoice} beats ${computerChoice}`;
  }
  computerScore++;
  return `You lose! ${computerChoice} beats ${humanChoice}`;
}

function playGame() {
  for (let i = 0; i < 3; i++) {
    const humanChoice=getHumanChoice();
    if(humanChoice===null)return"Game cancelled.";
    console.log(playRound(getHumanChoice(), getComputerChoice()));
    console.log('score: You${humanScore},computer ${computerScore}');
  }

  if (humanScore > computerScore) return "You win the game!";
  if (computerScore > humanScore) return "You lose the game!";
  return "It's a tie!";
}
console.log(playGame());
