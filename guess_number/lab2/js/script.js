//Global variables
let randomNumber;
let attempts = 0;
let wins = 0;
let losses = 0;

const MAX_ATTEMPTS = 7;

//Event Listeners
document.querySelector("#guessBtn").addEventListener("click", checkGuess);
document.querySelector("#resetBtn").addEventListener("click", initializeGame);

initializeGame();

function initializeGame() {
   randomNumber = Math.floor(Math.random() * 99) + 1;
   console.log("randomNumber: " + randomNumber);
   attempts = 0;

   //hiding the Reset button
   document.querySelector("#resetBtn").style.display = "none";

   //showing the Guess button
   document.querySelector("#guessBtn").style.display = "inline";

   const playerGuess = document.querySelector("#playerGuess");
   playerGuess.disabled = false;
   playerGuess.focus(); //adding focus to the textbox
   playerGuess.value = ""; //clearing the textbox

   const feedback = document.querySelector("#feedback");
   feedback.textContent = ""; //clearing the feedback
   feedback.style.color = "";

   //clearing previous guesses
   document.querySelector("#guesses").textContent = "";

   //update HUD
   updateAttemptsLeft();
   updateScoreboard();
}

function gameOver(){
    const guessBtn = document.querySelector("#guessBtn");
    const resetBtn = document.querySelector("#resetBtn");
    const playerGuess = document.querySelector("#playerGuess");

    guessBtn.style.display = "none"; //hides Guess button
    resetBtn.style.display = "inline"; //displayes Reset button
    playerGuess.disabled = true;
}

function updateAttemptsLeft() {
    const left = MAX_ATTEMPTS - attempts;
    document.querySelector("#attemptsLeft").textContent = `Attempts left: ${left}`;
}

function updateScoreboard() {
    document.querySelector("#scoreboard").textContent = `Wins: ${wins} | Losses: ${losses}`;
}

function checkGuess() {
  const feedback = document.querySelector("#feedback");
  feedback.textContent = "";

  const raw = document.querySelector("#playerGuess").value.trim();
  const guess = parseInt(raw, 10);

  // validate input
  if (Number.isNaN(guess) || guess < 1 || guess > 99) {
    feedback.textContent = "Enter a whole number between 1 and 99";
    feedback.style.color = "red";
    return;
  }

  attempts++;
  console.log("Attempts: " + attempts);
  feedback.style.color = "orange";

  if (guess === randomNumber) {
    feedback.textContent = "You guessed it! You Won!";
    feedback.style.color = "darkgreen";
    wins++;
    updateScoreboard();
    gameOver();
    return;
  }

  // Not correct: show high/low clue and add to previous guesses
  document.querySelector("#guesses").textContent += guess + " ";

  if (attempts >= MAX_ATTEMPTS) {
    feedback.textContent = `Sorry, you lost! The number was ${randomNumber}.`;
    feedback.style.color = "red";
    losses++;
    updateScoreboard();
    gameOver();
  } else if (guess > randomNumber) {
    feedback.textContent = "Guess was high";
  } else {
    feedback.textContent = "Guess was low";
  }

  updateAttemptsLeft();
}