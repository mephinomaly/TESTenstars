
/* =========================================
   UNDEAD PERSONALITY QUIZ
========================================= */
console.log("QUIZ SCRIPT STARTED");
const questionBankURL = "./personality-questions.json";

const quizCharacters = {
    adonis: {
        name: "Adonis Otogari",
        description:
            "Thoughtful and kind, you see more than others. You care deeply about the people around you, and your strength is often found in your kindness. Like Adonis, you have a sincere heart and a presence that makes others feel safe.",
        flavor:
            "I'm honoured that we are alike. Let us continue to bring smiles to the people of the world."
    },

    kaoru: {
        name: "Kaoru Hakaze",
        description:
            "Largely unphased by unusual characters, you're sociable and charming, and value deep connections with others. Beneath your easygoing exterior, there may be more depth than others expect.",
        flavor:
            "Fufu, two Kaoru Hakazes, you say? Maybe fate brought us together~"
    },

    koga: {
        name: "Koga Oogami",
        description:
            "Fiercely loyal, you're not afraid to speak your mind. Your determination and sincerity make you someone people can count on.",
        flavor:
            "Hell yeah! That's rock 'n' roll as fuck!"
    },

    rei: {
        name: "Rei Sakuma",
        description:
            "Perceptive to your own detriment, you're enigmatic with an unique outlook on life. Perhaps you were taken for granted in the past but you still carry a deep appreciation for those you hold dear.",
        flavor:
            "Kukuku. If you take my hand, I'll show you a moment of supreme bliss, one no other human could ever hope to experience. Just kidding~"
    }
};

const quizIntro = document.getElementById("quiz-intro");
const quizQuestionScreen = document.getElementById("quiz-question-screen");
const quizResultScreen = document.getElementById("quiz-result-screen");
const quizErrorScreen = document.getElementById("quiz-error-screen");

const startButton = document.getElementById("quiz-start");
const questionElement = document.getElementById("quiz-question");
const answersContainer = document.getElementById("quiz-answers");
const nextButton = document.getElementById("quiz-next");

const progressLabel = document.getElementById("quiz-progress-label");
const progressPercent = document.getElementById("quiz-progress-percent");
const progressFill = document.getElementById("quiz-progress-fill");

const selectionMessage = document.getElementById("quiz-selection-message");

const resultCharacter = document.getElementById("quiz-result-character");
const resultDescription = document.getElementById("quiz-result-description");
const resultFlavor = document.getElementById("quiz-result-flavor");

const errorMessage = document.getElementById("quiz-error-message");
const errorRetryButton = document.getElementById("quiz-error-retry");
const restartButton = document.getElementById("quiz-restart");

let allQuestions = [];
let selectedQuestions = [];
let currentQuestionIndex = 0;

let scores = {
    adonis: 0,
    kaoru: 0,
    koga: 0,
    rei: 0
};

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
        quizResultScreen,
        quizErrorScreen
    ];

    screens.forEach(screen => {
        screen.hidden = screen !== screenToShow;
    });
}

function resetScores() {
    scores = {
        adonis: 0,
        kaoru: 0,
        koga: 0,
        rei: 0
    };
}

function showError(message) {
    errorMessage.textContent = message;
    showScreen(quizErrorScreen);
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

        if (!Array.isArray(questions) || questions.length < 7) {
            throw new Error("The question bank needs at least 7 questions.");
        }

        allQuestions = questions;

        showScreen(quizIntro);
    } catch (error) {
        showError(
            "The questions could not be loaded. Please make sure the JSON file is in the correct folder and try again."
        );

        console.error("Quiz loading error:", error);
    }
}

/* =========================================
   START / RESTART QUIZ
========================================= */

async function startQuiz() {
    if (allQuestions.length < 7) {
        await loadQuestions();
    }

    if (allQuestions.length < 7) {
        console.error("Quiz cannot start: questions are unavailable.");
        return;
    }

    resetScores();
    currentQuestionIndex = 0;
    selectedQuestions = shuffleArray(allQuestions).slice(0, 7);

    showScreen(quizQuestionScreen);
    displayQuestion();
}

/* =========================================
   DISPLAY QUESTION
========================================= */


function displayQuestion() {
    answerLocked = false;

    // Remove special styling left over from the space-launch question.
   answersContainer.classList.remove(
    "space-launch-grid",
    "image-answer-grid"
);

    const question = selectedQuestions[currentQuestionIndex];

    const questionNumber = currentQuestionIndex + 1;
    const totalQuestions = selectedQuestions.length;

    const percentage = Math.round(
        (questionNumber / totalQuestions) * 100
    );

    progressLabel.textContent =
        `Question ${questionNumber} of ${totalQuestions}`;

    progressPercent.textContent = `${percentage}%`;
    progressFill.style.width = `${percentage}%`;

    questionElement.textContent = question.question;

    answersContainer.innerHTML = "";

    selectionMessage.textContent =
        "Choose the answer that calls to you.";

    nextButton.disabled = true;

 // Special image cards for the space-launch question.
if (question.id === "space-launch") {
    displaySpaceLaunchAnswers(question);
    return;
}

// Picture answers for questions that contain an image property.
if (question.answers.some(answer => answer.image)) {
    displayImageAnswers(question);
    return;
}

// Regular shuffled answer buttons for every other question.
const shuffledAnswers = shuffleArray(question.answers);

shuffledAnswers.forEach(answer => {
    const button = document.createElement("button");

    button.classList.add("quiz-answer-card");
    button.textContent = answer.text;

    button.addEventListener("click", () => {
        selectAnswer(answer, button);
    });

    answersContainer.appendChild(button);
});
}

/* =========================================
   DISPLAY PICTURE ANSWERS
========================================= */

function displayImageAnswers(question) {
    answersContainer.classList.add("image-answer-grid");

   const shuffledAnswers = shuffleArray(question.answers);

shuffledAnswers.forEach(answer => {
        const button = document.createElement("button");
        button.classList.add("quiz-image-answer");
        button.type = "button";

        const img = document.createElement("img");
        img.src = `../images/quiz/${answer.image}`;
        img.alt = answer.text;

        const label = document.createElement("span");
        label.textContent = answer.text;

        button.appendChild(img);
        button.appendChild(label);

        button.addEventListener("click", () => {
            selectAnswer(answer, button);
        });

        answersContainer.appendChild(button);
    });
}

/* =========================================
   SELECT ANSWER AND AUTO-ADVANCE
========================================= */


function selectAnswer(answer, clickedButton) {
    if (answerLocked) {
        return;
    }

    answerLocked = true;

    const answerButtons =
        answersContainer.querySelectorAll("button");

    answerButtons.forEach(button => {
        button.disabled = true;
        button.setAttribute("aria-pressed", "false");
    });

    clickedButton.classList.add("selected");
    clickedButton.setAttribute("aria-pressed", "true");

    Object.entries(answer.scores).forEach(([character, points]) => {
        if (scores.hasOwnProperty(character)) {
            scores[character] += points;
        }
    });

    selectionMessage.textContent = "";

    currentQuestionIndex++;

    if (currentQuestionIndex < selectedQuestions.length) {
        displayQuestion();
    } else {
        displayResult();
    }
}

/* =========================================
   SPACE LAUNCH QUESTION
========================================= */

function displaySpaceLaunchAnswers(question) {
    const imageNames = {
        "HiMERU": "himeru",
        "Nozomi Madoka": "nozomi",
        "Fuyume": "fuyume",
        "Mao Isara": "mao",
        "Tsumugi Aoba": "tsumugi",
        "Hinata Aoi": "hinata",
        "Izumi Sena": "izumi",
        "Aira Shiratori": "aira"
    };

    const shuffledAnswers = shuffleArray(question.answers);

    answersContainer.classList.add("space-launch-grid");

    shuffledAnswers.forEach(answer => {
        const button = document.createElement("button");
        button.classList.add("space-launch-card");
        button.type = "button";

        const image = document.createElement("img");
        image.src = `../images/quiz/${imageNames[answer.text]}.jpg`;
        image.alt = answer.text;

        button.appendChild(image);

        button.addEventListener("click", () => {
            selectSpaceLaunchAnswer(answer, button);
        });

        answersContainer.appendChild(button);
    });
}


function selectSpaceLaunchAnswer(answer, clickedButton) {
    if (answerLocked) return;

    answerLocked = true;

    const cards = answersContainer.querySelectorAll(".space-launch-card");

    cards.forEach(card => {
        card.disabled = true;

        if (card === clickedButton) {
            card.classList.add("is-launching");
        } else {
            card.classList.add("is-fading");
        }
    });

    Object.entries(answer.scores).forEach(([character, points]) => {
        if (scores.hasOwnProperty(character)) {
            scores[character] += points;
        }
    });

    setTimeout(() => {
        answersContainer.classList.remove(
    "space-launch-grid",
    "image-answer-grid"
);

        currentQuestionIndex++;

        if (currentQuestionIndex < selectedQuestions.length) {
            displayQuestion();
        } else {
            displayResult();
        }
    }, 1200);
}


/* =========================================
   CALCULATE AND DISPLAY RESULT
========================================= */

function displayResult() {
    console.log("displayResult() has been called!");
   
    const highestScore = Math.max(...Object.values(scores));

    const tiedCharacters = Object.keys(scores).filter(character => {
        return scores[character] === highestScore;
    });

    // Randomly choose between tied results.
    const winningCharacter =
        tiedCharacters[Math.floor(Math.random() * tiedCharacters.length)];

const result = quizCharacters[winningCharacter];

    resultCharacter.textContent = result.name;
    resultDescription.textContent = result.description;
    resultFlavor.textContent = result.flavor;

    showScreen(quizResultScreen);
}

/* =========================================
   EVENT LISTENERS
========================================= */

startButton.addEventListener("click", startQuiz);

restartButton.addEventListener("click", startQuiz);

errorRetryButton.addEventListener("click", loadQuestions);

/* =========================================
   INITIALISE
========================================= */

loadQuestions();
console.log("QUIZ SCRIPT FINISHED — startQuiz:", typeof startQuiz);
