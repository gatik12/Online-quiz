let currentQuestion = 0;
let score = 0;
let selectedSubject = "";
let questions = [];
let timerInterval;

function startQuiz(subject) {
  selectedSubject = subject;
  fetch('questions.json')
    .then(response => response.json())
    .then(data => {
      if (!data[subject]) {
        alert("Invalid subject selected.");
        return;
      }
      questions = data[subject];
      document.getElementById("subject-select").style.display = "none";
      document.getElementById("quiz-container").style.display = "block";
      showQuestion();
    });
}

function showQuestion() {
  if (currentQuestion >= questions.length) {
    localStorage.setItem("quizScore", score);
    window.location.href = "result.html";
    return;
  }

  const q = questions[currentQuestion];
  document.getElementById("question-number").textContent = `Question ${currentQuestion + 1}`;
  document.getElementById("question-text").textContent = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => {
      if (option === q.answer) score++;
      currentQuestion++;
      clearInterval(timerInterval);
      showQuestion();
    };
    optionsDiv.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  const timerDisplay = document.getElementById("time");
  let timeLimit = 30;
  if (currentQuestion >= 3 && currentQuestion < 7) timeLimit = 45;
  if (currentQuestion >= 7) timeLimit = 60;

  let timeLeft = timeLimit;
  timerDisplay.textContent = timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;
    if (timeLeft === 0) {
      clearInterval(timerInterval);
      currentQuestion++;
      showQuestion();
    }
  }, 1000);
}
