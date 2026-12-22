let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    return `It's a tie! You both chose ${humanChoice}`;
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

function play(humanChoice) {
  document.getElementById("result").textContent =
    playRound(humanChoice, getComputerChoice());
  document.getElementById("score").textContent =
    `You ${humanScore}, Computer ${computerScore}`;
}
