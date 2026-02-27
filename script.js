const ca = document.querySelector("#ca");
const result = document.querySelector("#resultText");

const rock = document.querySelector("#rock");

const paper = document.querySelector("#paper");

const scissors = document.querySelector("#scissors");

const human = document.querySelector("#human");
const final = document.querySelector("#final");

let humanChoice = "";

let computerChoice = "";

let arr = ["Rock", "Paper", "Scissors"];

function computerAnswer() {
        computerChoice = arr[Math.floor(Math.random() * arr.length)];
        result.textContent = computerChoice;
        checkWinner();
    }

rock.addEventListener("click", () => {
  humanChoice = "Rock";
  human.textContent = humanChoice;
  computerAnswer();
});

paper.addEventListener("click", () => {
  humanChoice = "Paper";
  human.textContent = humanChoice;
  computerAnswer();
});

scissors.addEventListener("click", () => {
  humanChoice = "Scissors";
  human.textContent = humanChoice;
  computerAnswer();
});

function checkWinner() {
  if (!humanChoice || !computerChoice) return;

  if (humanChoice === computerChoice) {
    final.textContent = "Tie";
    addToTable(humanChoice, computerChoice, final.textContent);
  } else if (
    (humanChoice === "Rock" && computerChoice === "Scissors") ||
    (humanChoice === "Paper" && computerChoice === "Rock") ||
    (humanChoice === "Scissors" && computerChoice === "Paper")
  ) {
    final.textContent = "You Win!";
    addToTable(humanChoice, computerChoice, final.textContent);
  } else {
    final.textContent = "Computer Wins!";
    addToTable(humanChoice, computerChoice, final.textContent);
  }
}

function addToTable(userChoice, computerChoice, result) {
    const tbody = document.getElementById("history");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${userChoice}</td>
        <td>${computerChoice}</td>
        <td class="winner-text">${result}</td>
    `;

    tbody.appendChild(row);
}
