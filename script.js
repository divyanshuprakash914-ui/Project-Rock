const ca = document.querySelector("#ca")
const result = document.querySelector("#resultText")

const rock = document.querySelector("#rock");

const paper = document.querySelector("#paper");

const scissors = document.querySelector("#scissors");

const human = document.querySelector("#human");
const final = document.querySelector("#final");

let humanChoice = "";

let computerChoice = "";

let arr = ["Rock", "Paper", "Scissors"]

ca.addEventListener("click", ()=>{
    computerChoice = arr[Math.floor(Math.random() * arr.length)];
    result.textContent = computerChoice;
    checkWinner();
});

rock.addEventListener("click", ()=>{
    humanChoice = "Rock";
    human.textContent = humanChoice;
})

paper.addEventListener("click", ()=>{
    humanChoice = "Paper";
    human.textContent = humanChoice;
})

scissors.addEventListener("click", ()=>{
    humanChoice = "Scissors";         
    human.textContent = humanChoice;
})

function checkWinner() {
    if (!humanChoice || !computerChoice) return;

    if (humanChoice === computerChoice) {
        final.textContent = "Tie";
    } else if (
        (humanChoice === "Rock" && computerChoice === "Scissors") ||
        (humanChoice === "Paper" && computerChoice === "Rock") ||
        (humanChoice === "Scissors" && computerChoice === "Paper")
    ) {
        final.textContent = "You Win!";
    } else {
        final.textContent = "Computer Wins!";
    }
}

