import { qData } from "./data";

const questionDom = document.querySelector(".question");
const options = document.querySelector(".options");
const nextBtn = document.querySelector(".nextBtn");
const warning = document.getElementById("warning");

let currentQuestion = 0;
let score = 0;

function showQuestion(index) {
  const question = qData[index];

  questionDom.textContent = question.question;
  options.innerHTML = "";

  question.options.forEach((option) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    li.appendChild(button);
    options.appendChild(li);
  });
}

options.addEventListener("click", (e) => {
  if (e.target.matches("button.option-btn")) {
    const selectedOption = e.target.textContent;
    const correctAnwer = qData[currentQuestion].answer;

    const allButtons = options.querySelectorAll("button");
    allButtons.forEach((btn) => {
      btn.disabled = true;

      if (btn.textContent === correctAnwer) {
        btn.classList.add("correct");
        btn.classList.add("selected");
      } else if (btn === e.target) {
        // e.target -> boton que el usuario hizo click
        btn.classList.add("incorrect");
        btn.classList.add("selected");
      }
    });

    if (selectedOption === correctAnwer) {
      score++;
    }
  }
});

nextBtn.addEventListener("click", (e) => {
  currentQuestion++;

  const selected = document.querySelector(".option-btn.selected");

  if (!selected) {
    currentQuestion--;
    warning.style.display = "block";

    clearTimeout(warning.timer);

    warning.timer = setTimeout(() => {
      warning.style.display = "none";
    }, 1500);
    return;
  }

  if (currentQuestion < qData.length) {
    showQuestion(currentQuestion);
  } else {
    showFinalScore();
  }
});

function showFinalScore() {
  const quizContainer = document.querySelector(".quiz-container");
  const scoreContainer = document.querySelector(".score-container");
  const finalMessage = document.querySelector(".final-message");
  const restartBtn = document.querySelector(".restart-btn");

  quizContainer.style.display = "none";
  scoreContainer.style.display = "block";

  finalMessage.textContent = `Tu puntaje es ${score} de ${qData.length}`;

  restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    quizContainer.style.display = "block";
    scoreContainer.style.display = "none";
    showQuestion(currentQuestion);
  });
}

showQuestion(currentQuestion);
