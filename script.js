// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  // --- Preguntas Originales ---
  {
    question: "¿Cuál es la capital de Francia?",
    answers: [
      { text: "Londres", correct: false },
      { text: "Berlín", correct: false },
      { text: "París", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "¿Qué planeta es conocido como el Planeta Rojo?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Marte", correct: true },
      { text: "Júpiter", correct: false },
      { text: "Saturno", correct: false },
    ],
  },
  {
    question: "¿Cuál es el océano más grande de la Tierra?",
    answers: [
      { text: "Océano Atlántico", correct: false },
      { text: "Océano Índico", correct: false },
      { text: "Océano Ártico", correct: false },
      { text: "Océano Pacífico", correct: true },
    ],
  },
  {
    question: "¿Cuál de estos NO es un lenguaje de programación?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "¿Cuál es el símbolo químico del oro?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
  // --- Nuevas Preguntas Agregadas ---
  {
    question: "¿Quién pintó la Mona Lisa?",
    answers: [
      { text: "Vincent van Gogh", correct: false },
      { text: "Pablo Picasso", correct: false },
      { text: "Leonardo da Vinci", correct: true },
      { text: "Claude Monet", correct: false },
    ],
  },
  {
    question: "¿Qué significan las siglas HTML?",
    answers: [
      { text: "HyperText Markup Language", correct: true },
      { text: "HighText Machine Learning", correct: false },
      { text: "HyperLoop Machine Language", correct: false },
      { text: "Helicopters Terminals Motorboats Lamborghinis", correct: false },
    ],
  },
  {
    question: "¿Cuál es la montaña más alta del continente americano?",
    answers: [
      { text: "El Everest", correct: false },
      { text: "El Aconcagua", correct: true },
      { text: "El Kilimanjaro", correct: false },
      { text: "El Monte Fuji", correct: false },
    ],
  },
  {
    question: "¿Cuántos huesos tiene el cuerpo humano adulto?",
    answers: [
      { text: "300", correct: false },
      { text: "156", correct: false },
      { text: "206", correct: true },
      { text: "250", correct: false },
    ],
  },
  {
    question: "¿Cómo se llama el protagonista principal de la saga 'The Legend of Zelda'?",
    answers: [
      { text: "Zelda", correct: false },
      { text: "Ganondorf", correct: false },
      { text: "Mario", correct: false },
      { text: "Link", correct: true },
    ],
  }
];
// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

if (percentage === 100) {
    resultMessage.textContent = "¡Perfecto! ¡Sos un crack!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "¡Excelente trabajo! ¡Se nota que sabes!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "¡Buen esfuerzo! ¡Sigue aprendiendo!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "¡Nada mal! ¡Inténtalo de nuevo para mejorar!";
  } else {
    resultMessage.textContent = "¡Sigue estudiando! ¡Ya vas a mejorar!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}