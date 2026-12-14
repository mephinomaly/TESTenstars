
/* =========================================
   HE SAID WHAT? — QUOTE QUIZ
========================================= */

console.log("HE SAID WHAT? SCRIPT STARTED");

const questionBankURL = "./adonis-study/he-said-what-questions.json";
const QUESTIONS_PER_GAME = 7;
const IMAGE_FOLDER = "../images/quiz/";

/* =========================================
   ELEMENTS
========================================= */

const quizIntro = document.getElementById("quiz-intro");
const quizQuestionScreen = document.getElementById("quiz-question-screen");
const quizFeedbackScreen = document.getElementById("quiz-feedback-screen");
const quizResultScreen = document.getElementById("quiz-result-screen");
const quizErrorScreen = document.getElementById("quiz-error-screen");

const startButton = document.getElementById("quiz-start");
const restartButton = document.getElementById("quiz-restart");
const nextButton = document.getElementById("quiz-next");
const errorRetryButton = document.getElementById("quiz-error-retry");

const questionElement = document.getElementById("quiz-question");
const answersContainer = document.getElementById("quiz-answers");

const progressLabel = document.getElementById("quiz-progress-label");
const progressPercent = document.getElementById("quiz-progress-percent");
const progressFill = document.getElementById("quiz-progress-fill");

const selectionMessage = document.getElementById("quiz-selection-message");

const feedbackHeading = document.getElementById("quiz-feedback-heading");
const feedbackMessage = document.getElementById("quiz-feedback-message");
const feedbackQuote = document.getElementById("quiz-feedback-quote");
const realQuoteSection = document.getElementById("quiz-real-quote");
const quoteImage = document.getElementById("quiz-quote-image");
const quoteSource = document.getElementById("quiz-quote-source");
const scoreDisplay = document.getElementById("quiz-score");

const finalScore = document.getElementById("quiz-final-score");
const finalDescription = document.getElementById("quiz-result-description");

const errorMessage = document.getElementById("quiz-error-message");

/* =========================================
   GAME VARIABLES
========================================= */

let allQuestions = [];
let selectedQuestions = [];

let currentQuestionIndex = 0;
let correctAnswers = 0;

let answerLocked = false;

/* =========================================
   HELPERS
========================================= */

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


function showScreen(screenToShow) {
    const screens = [
        quizIntro,
        quizQuestionScreen,
        quizFeedbackScreen,
        quizResultScreen,
        quizErrorScreen
    ];

    screens.forEach(screen => {
        screen.hidden = screen !== screenToShow;
    });
}


function showError(message) {
    errorMessage.textContent = message;
    showScreen(quizErrorScreen);
}


/* =========================================
   VALIDATE QUESTION BANK
========================================= */

function validateQuestions(questions) {

    if (!Array.isArray(questions)) {
        throw new Error("The question bank must be an array.");
    }

    if (questions.length < QUESTIONS_PER_GAME) {
        throw new Error(
            `You need at least ${QUESTIONS_PER_GAME} questions.`
        );
    }

    questions.forEach((question, index) => {

        if (!Array.isArray(question.answers) ||
            question.answers.length !== 4) {

            throw new Error(
                `Question ${index + 1} must have exactly four answers.`
            );
        }

        const fakeAnswers = question.answers.filter(
            answer => answer.fake === true
        );

        const realAnswers = question.answers.filter(
            answer => answer.fake === false
        );

        if (fakeAnswers.length !== 1 || realAnswers.length !== 3) {
            throw new Error(
                `Question ${index + 1} must have exactly one fake quote and three real quotes.`
            );
        }

        question.answers.forEach((answer, answerIndex) => {

            if (typeof answer.text !== "string" || !answer.text.trim()) {
                throw new Error(
                    `Question ${index + 1}, answer ${answerIndex + 1} needs quote text.`
                );
            }

            if (answer.fake === false && !answer.image) {
                throw new Error(
                    `Question ${index + 1}, genuine answer ${answerIndex + 1} needs an image.`
                );
            }

        });

    });

}


/* =========================================
   LOAD QUESTIONS
========================================= */

async function loadQuestions() {

    try {

        const response = await fetch(questionBankURL);

        if (!response.ok) {
            throw new Error("The question file could not be found.");
        }

        const questions = await response.json();

        validateQuestions(questions);

        allQuestions = questions;

        showScreen(quizIntro);

    } catch (error) {

        console.error("Quiz loading error:", error);

        showError(
            "The questions could not be loaded. Please check the question bank and try again."
        );

    }

}


/* =========================================
   START / RESTART GAME
========================================= */

async function startQuiz() {

    if (allQuestions.length < QUESTIONS_PER_GAME) {
        await loadQuestions();
    }

    if (allQuestions.length < QUESTIONS_PER_GAME) {
        return;
    }

    currentQuestionIndex = 0;
    correctAnswers = 0;
    answerLocked = false;

    selectedQuestions = shuffleArray(allQuestions)
        .slice(0, QUESTIONS_PER_GAME);

    showScreen(quizQuestionScreen);

    displayQuestion();

}


/* =========================================
   UPDATE PROGRESS
========================================= */

function updateProgress() {

    const questionNumber = currentQuestionIndex + 1;
    const totalQuestions = selectedQuestions.length;

    const percentage = Math.round(
        (questionNumber / totalQuestions) * 100
    );

    progressLabel.textContent =
        `Question ${questionNumber} of ${totalQuestions}`;

    progressPercent.textContent = `${percentage}%`;

    progressFill.style.width = `${percentage}%`;

}


/* =========================================
   DISPLAY QUESTION
========================================= */

function displayQuestion() {

    answerLocked = false;

    const question = selectedQuestions[currentQuestionIndex];

    updateProgress();

    questionElement.textContent = question.question;

    answersContainer.innerHTML = "";

    selectionMessage.textContent =
        "One of these is a lie. Choose carefully.";

    const shuffledAnswers = shuffleArray(question.answers);

    shuffledAnswers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("quiz-answer-card");

        button.textContent = answer.text;

        button.setAttribute(
            "aria-label",
            `Quote ${index + 1}: ${answer.text}`
        );

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            selectAnswer(answer, button);
        });

        answersContainer.appendChild(button);

    });

}


/* =========================================
   SELECT ANSWER
========================================= */

function selectAnswer(answer, clickedButton) {

    if (answerLocked) {
        return;
    }

    answerLocked = true;

    const buttons = answersContainer.querySelectorAll("button");

    buttons.forEach(button => {

        button.disabled = true;
        button.setAttribute("aria-pressed", "false");

    });

    clickedButton.classList.add("selected");
    clickedButton.setAttribute("aria-pressed", "true");

    selectionMessage.textContent = "";

    const isCorrect = answer.fake === true;

    if (isCorrect) {
        correctAnswers++;
    }

    displayFeedback(answer, isCorrect);

}


/* =========================================
   DISPLAY FEEDBACK
========================================= */

function displayFeedback(answer, isCorrect) {

    realQuoteSection.hidden = true;

    quoteImage.removeAttribute("src");
    quoteImage.alt = "";

    if (isCorrect) {

        // The player correctly spotted the fake.

        feedbackHeading.textContent =
            "Yup, that's made up!";

        feedbackMessage.textContent =
            "Well spotted! That quote was completely fabricated.";

    } else {

        // The player selected a genuine quote.

        feedbackHeading.textContent =
            "Nope, 100% REAL!";

        feedbackMessage.textContent =
            "You were fooled! Here's the evidence...";

        realQuoteSection.hidden = false;

        feedbackQuote.textContent = `"${answer.text}"`;

    quoteImage.src = IMAGE_FOLDER + answer.image;
        quoteImage.alt = "Original screenshot showing the genuine quote.";

        quoteSource.textContent =
            answer.source || "Original quote from Ensemble Stars.";

        // Hide a broken image rather than showing an empty image box.

        quoteImage.onerror = function () {
            quoteImage.hidden = true;
        };

        quoteImage.onload = function () {
            quoteImage.hidden = false;
        };

    }

    scoreDisplay.textContent =
        `Fake quotes spotted: ${correctAnswers} / ${currentQuestionIndex + 1}`;

    if (currentQuestionIndex === selectedQuestions.length - 1) {

        nextButton.textContent = "See your final score →";

    } else {

        nextButton.textContent = "Next question →";

    }

    showScreen(quizFeedbackScreen);

}


/* =========================================
   NEXT QUESTION
========================================= */

function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < selectedQuestions.length) {

        showScreen(quizQuestionScreen);

        displayQuestion();

    } else {

        displayResult();

    }

}


/* =========================================
   FINAL SCORE
========================================= */

function displayResult() {

    finalScore.textContent =
        `${correctAnswers} / ${selectedQuestions.length}`;

    const percentage = Math.round(
        (correctAnswers / selectedQuestions.length) * 100
    );

    if (percentage === 100) {

        finalDescription.textContent =
            "An impeccable performance! Not a single fabricated quote escaped your notice. You clearly know your sources.";

    } else if (percentage >= 70) {

        finalDescription.textContent =
            "Very impressive! You have a sharp eye for the truth. Only a few quotes managed to deceive you.";

    } else if (percentage >= 40) {

        finalDescription.textContent =
            "Not bad! Some of those quotes were rather convincing, weren't they? Perhaps another round is in order.";

    } else {

        finalDescription.textContent =
            "Oh dear. It seems you have been thoroughly deceived. Perhaps you should revisit the stories before trying again.";

    }

    showScreen(quizResultScreen);

}


/* =========================================
   EVENT LISTENERS
========================================= */

startButton.addEventListener("click", startQuiz);

restartButton.addEventListener("click", startQuiz);

nextButton.addEventListener("click", nextQuestion);

errorRetryButton.addEventListener("click", loadQuestions);


/* =========================================
   INITIALISE
========================================= */

loadQuestions();

console.log("HE SAID WHAT? SCRIPT FINISHED");
