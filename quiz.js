console.log("java script is working!");

let timeLeft = 300;
let timerInterval;

const questions = [
    {
        question: "what does HTML stand for?",
        answers: [
            {text: "Hyper Text Markup Language", correct: true },
            {text: "Home Tool Markup Language", correct: false },
            {text: "Hyperlink Text Mark Language", correct: false },
            {text: "Hyper Tool Multi Language", correct: false }
        ]
    },
    {
        question: "Which language is used to style web pages?",
        answers: [
            {text: "HTML", correct: false },
            {text: "CSS", correct: true },
            {text: "JavaScript", correct: false },
            {text: "Python", correct: false }
        ]
    },
    {
        question: "Which language adds interactivity to websites?",
        answers: [
            {text: "HTML", correct: false },
            {text: "JavaScript", correct: true },
            {text: "CSS", correct: false },
            {text: "PHP", correct: false }
        ]
    },
    {
        question: "What does CSS stand for?",
        answers: [
            {text: "Cascading Style Sheets", correct: true },
            {text: "Creative Style Sheets", correct: false},
            {text: "Computer Style Sheets", correct: false },
            {text: "Colorful Style Sheets", correct: false}
        ]
    },
    {
        question: "Which HTML tag is used for JavaScript?",
        answers: [
            {text: "<js>", correct: false },
            {text: "<javascript>", correct: false },
            {text: "<script>", correct: true },
            {text: "<scripting>", correct: false }
        ]
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: [
            {text: "<!-- -->", correct: false},
            {text: "#", correct: false},
            {text: "**", correct: false},
            {text: "//", correct: true} 
        ]
    },
    {
        question: "which method selects an element by ID?",
        answers: [
            {text: "querySelectorAll()", correct: false},
            {text: "getElementByClass()", correct: false},
            {text: "getElementById()", correct: true},
            {text: "selectById()", correct: false}
        ]
    },
    {
        question: "which event runs when the page finishes loading?",
        answers: [
            {text: "click", correct: false},
            {text: "mouseover", correct: false},
            {text: "submit", correct: false},
            {text: "load", correct: true}
        ]
    },
    {
        question: "Which property change text color in CSS?",
        answers: [
            {text: "font-color", correct: false},
            {text: "text-style", correct: false},
            {text: "color", correct: true},
            {text: "background", correct: false}
        ]
    },
    {
        question: "which keyword declares a variable in JavaScript?",
        answers: [
            {text: "int", correct: false},
            {text: "string", correct: false},
            {text: "float", correct: false},
            {text: "var", correct: true}
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer-btn");
const nextButton = document.getElementById("next-btn");
const scoreText = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function shuffleQuestions(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor (Math.random () * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; 
    }
}

function startQuiz() {
    shuffleQuestions(questions);
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 300;

    scoreText.style.display = "none"
    document.querySelector(".answers").style.display = "block";
    document.getElementById("restart-btn").style.display = "none"

    startTimer();
    showQuestion();
}

function startTimer () {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;

        let minutes = Math.floor(timeLeft / 60);
        let seconds = timeLeft % 60;

        document.getElementById("timer").textContent =
        `Time: ${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];

    questionElement.textContent = currentQuestion.question;
    document.getElementById("progress").textContent = 
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    answerButtons.forEach((button, index) => {
        const answer = currentQuestion.answers[index];

        if (!answer) {
            button.style.display = "none";
            return
        }

        button.style.display = "block";
        button.textContent = answer.text;
        button.onclick = () => selectAnswer(button, answer.correct);
    });
}

function resetState() {
    nextButton.style.display = "none";
    answerButtons.forEach(button => {
        button.classList.remove("correct", "wrong");
        button.disabled = false;
    });
}

function endQuiz () {
    clearInterval(timerInterval);

    const percentage = Math.round((score / questions.length) * 100);

    let grade = 
        percentage >= 80 ? "Execellent" :
        percentage >= 60 ? "Good" :
        percentage >= 40 ? "Fair" :
        "Needs Practice";

    questionElement.textContent = "Quiz Finished!";
    scoreText.textContent = `Final Score: ${percentage}% - ${grade}`;
    scoreText.style.display = "block";

    document.querySelector(".answers").style.display = "none";
    nextButton.style.display = "none"
    document.getElementById("restart-btn").style.display = "block";
}

function selectAnswer(button, correct) {
    if (correct) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");

        answerButtons.forEach(btn => {
            if (btn.textContent &&
                questions[currentQuestionIndex].answers
                .find(a => a.text === btn.textContent)?.correct) {
                    btn.classList.add("correct");
            }
        });
    }

    answerButtons.forEach(btn => btn.disabled = true);
    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        endQuiz ();
    }
});

document.getElementById("restart-btn").addEventListener("click", startQuiz);

startQuiz();