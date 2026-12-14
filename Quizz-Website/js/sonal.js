let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer = null;
let answered = false;

const home = document.getElementById("home");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

function startQuiz() {
  clearInterval(timer);
  currentQuestion = 0;
  score = 0;
  home.classList.add("d-none");
  document.getElementById("about").classList.add("d-none");
  document.getElementById("features").classList.add("d-none");
  result.classList.add("d-none");
  quiz.classList.remove("d-none");
  window.scrollTo({ top: 0, behavior: "smooth" });
  showQuestion();
}

function showQuestion() {
  clearInterval(timer);
  answered = false;
  timeLeft = 30;
  const q = questions[currentQuestion];

  document.getElementById("question-count").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById("question").textContent = q.question;
  document.getElementById("time").textContent = timeLeft;

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const progressBar = document.getElementById("progress");
  progressBar.style.width = `${progress}%`;
  progressBar.setAttribute("aria-valuenow", progress);

  const nextButton = document.getElementById("next-btn");
  nextButton.disabled = true;
  nextButton.innerHTML =
    currentQuestion === questions.length - 1
      ? 'See your result <span aria-hidden="true">→</span>'
      : 'Next question <span aria-hidden="true">→</span>';

  const feedback = document.getElementById("feedback");
  feedback.textContent = "";
  feedback.className = "feedback";

  const options = document.getElementById("options");
  options.innerHTML = "";
  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("span");
    label.textContent = option;
    button.append(letter, label);
    button.addEventListener("click", () => selectAnswer(index));
    options.appendChild(button);
  });

  timer = setInterval(() => {
    timeLeft -= 1;
    document.getElementById("time").textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      revealAnswer(null);
    }
  }, 1000);
}

function selectAnswer(index) {
  if (answered) return;
  if (index === questions[currentQuestion].answer) score += 1;
  revealAnswer(index);
}

function revealAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  clearInterval(timer);

  const correctIndex = questions[currentQuestion].answer;
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === correctIndex) button.classList.add("correct");
    else if (index === selectedIndex) button.classList.add("wrong");
  });

  const feedback = document.getElementById("feedback");
  if (selectedIndex === null) {
    feedback.textContent = `Time is up! The correct answer is ${questions[currentQuestion].options[correctIndex]}.`;
    feedback.classList.add("bad");
  } else if (selectedIndex === correctIndex) {
    feedback.textContent = "That's right! Great answer.";
    feedback.classList.add("good");
  } else {
    feedback.textContent = `Not quite. The correct answer is ${questions[currentQuestion].options[correctIndex]}.`;
    feedback.classList.add("bad");
  }
  document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
  if (!answered) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  clearInterval(timer);
  quiz.classList.add("d-none");
  result.classList.remove("d-none");
  const percentage = Math.round((score / questions.length) * 100);
  document.getElementById("final-score").textContent =
    `${score} / ${questions.length}`;
  document.getElementById("percentage").textContent = `${percentage}%`;

  let title = "Good effort!";
  let message = "Every question is a chance to learn. Give it another try!";
  let icon = "✧";
  if (percentage === 100) {
    title = "Perfect score!";
    message = "Brilliant work — you got every question right.";
    icon = "✦";
  } else if (percentage >= 60) {
    title = "Nicely done!";
    message = "You're building a strong foundation. Keep that momentum going.";
    icon = "✧";
  }
  document.getElementById("result-title").textContent = title;
  document.getElementById("message").textContent = message;
  document.getElementById("result-icon").textContent = icon;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
  clearInterval(timer);
  quiz.classList.add("d-none");
  result.classList.add("d-none");
  home.classList.remove("d-none");
  document.getElementById("about").classList.remove("d-none");
  document.getElementById("features").classList.remove("d-none");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
