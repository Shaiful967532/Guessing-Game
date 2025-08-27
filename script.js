let totalAttempts = 5;
let attempts = 0;
let totalWons = 0;
let totalLosts = 0;
const limit = 5; 

const form = document.querySelector("#gameForm");
const guessingNumber = document.querySelector("#guessingNumber");
const resultText = document.querySelector(".resultText");
const remainingAttempts = document.querySelector(".remainingAttempts");
const scoreBoard = document.querySelector("#score");
const restartBtn = document.querySelector("#restart");

function startGame() {
attempts = 0;
guessingNumber.disabled = false;
form.querySelector("#check").disabled = false;
resultText.innerHTML = "";
remainingAttempts.innerHTML = `Remaining Attempts: ${totalAttempts}`;
restartBtn.classList.add("hidden");
}

function getRandomNumber(limit) {
return Math.floor(Math.random() * limit) + 1;
}

form.addEventListener("submit", function (event) {
event.preventDefault();
attempts++;

let guess = Number(guessingNumber.value);
let randomNumber = getRandomNumber(limit);

if (guess === randomNumber) {
    resultText.innerHTML = `You WON! The number was ${randomNumber}`;
    totalWons++;
} else {
    resultText.innerHTML = `You Lost! The number was ${randomNumber}`;
    totalLosts++;
}

remainingAttempts.innerHTML = `Remaining Attempts: ${totalAttempts - attempts}`;
scoreBoard.innerHTML = `Wins: ${totalWons} | Losses: ${totalLosts}`;

if (attempts >= totalAttempts) {
    guessingNumber.disabled = true;
    form.querySelector("#check").disabled = true;
    restartBtn.classList.remove("hidden");
}

guessingNumber.value = "";
});

restartBtn.addEventListener("click", startGame);

startGame();