
/* =========================================
   UNDEAD PERSONALITY QUIZ
   Adonis' Study
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------
    // ELEMENTS
    // -------------------------------------

    const introScreen = document.getElementById("quiz-intro");
    const questionScreen = document.getElementById("quiz-question-screen");
    const resultScreen = document.getElementById("quiz-result-screen");
    const errorScreen = document.getElementById("quiz-error-screen");

    const startButton = document.getElementById("quiz-start");
    const nextButton = document.getElementById("quiz-next");
    const restartButton = document.getElementById("quiz-restart");
    const retryButton = document.getElementById("quiz-error-retry");

    const progressLabel = document.getElementById("quiz-progress-label");
    const progressPercent = document.getElementById("quiz-progress-percent");
    const progressFill = document.getElementById("quiz-progress-fill");

    const questionHeading = document.getElementById("quiz-question");
    const answersContainer = document.getElementById("quiz-answers");
    const selectionMessage = document.getElementById("quiz-selection-message");

    const resultCharacter = document.getElementById("quiz-result-character");
    const resultDescription = document.getElementById("quiz-result-description");
    const resultFlavor = document.getElementById("quiz-result-flavor");

    const errorMessage = document.getElementById("quiz-error-message");

    // -------------------------------------
    // QUIZ SETTINGS
    // -------------------------------------

    const QUESTIONS_PER_ROUND = 7;

    const members = {
        adonis: {
            name: "Adonis",
            description:
                "You are dependable, considerate, and quietly strong. You value the people around you and have a steady presence others can rely on. Beneath your calm exterior is a thoughtful heart.",
            flavor:
                "The manor finds comfort in your presence. Your strength is not measured by how loudly you stand, but by how steadfastly you remain."
        },

        kaoru: {
            name: "Kaoru",
            description:
                "You are charming, sociable, and enjoy making the most of life's pleasures. You have a playful side and know how to brighten a room, though there may be more depth to you than first impressions suggest.",
            flavor:
                "A little charm, a little mystery, and a great deal of heart. The manor's doors seem to open rather easily for you."
        },

        koga: {
            name: "Koga",
            description:
                "You are passionate, determined, and fiercely loyal. You may wear your heart on your sleeve, but your sincerity is one of your greatest strengths. You refuse to give up on what matters to you.",
            flavor:
                "The manor hears your footsteps long before you arrive. There is no mistaking a spirit that refuses to be subdued."
        },

        rei: {
            name: "Rei",
            description:
                "You are perceptive, imaginative, and possess a distinctive sense of humor. You appreciate the unusual and often see things from a perspective others overlook. There is an intriguing complexity to you.",
            flavor:
                "Ah, how curious. The manor has welcomed many visitors, but there is something particularly familiar about your shadow."
        }
    };

    // -------------------------------------
    // QUIZ STATE
    // -------------------------------------

    let questionBank = [];
    let selectedQuestions = [];
    let currentQuestionIndex = 0;
    let selectedAnswer = null;

    let scores = {
        adonis: 0,
        kaoru: 0,
        koga: 0,
        rei: 0
    };

    // -------------------------------------
    // HELPER: SHUFFLE ARRAY
    // -------------------------------------

    function shuffleArray(array) {
        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] = [
                shuffled[j],
                shuffled[i]
            ];
        }

        return shuffled;
    }

    // -------------------------------------
    // HELPER: SHOW A SCREEN
    // -------------------------------------

    function showScreen(screenToShow) {
        const screens = [
            introScreen,
            questionScreen,
            resultScreen,
            errorScreen
        ];

        screens.forEach(screen => {
            screen.hidden = screen !== screenToShow;
        });
    }

    // -------------------------------------
    // LOAD QUESTION BANK
    // -------------------------------------

    async function loadQuestions() {
        try {
            const response = await fetch("./personality-questions.json");

            if (!response.ok) {
                throw new Error(
                    `Question file could not be loaded (${response.status}).`
                );
            }

            const data = await response.json();

            if (!Array.isArray(data) || data.length < QUESTIONS_PER_ROUND) {
                throw new Error(
                    `The question bank must contain at least ${QUESTIONS_PER_ROUND} questions.`
                );
            }

            // Check that each question has usable answers.
            data.forEach((question, index) => {
                if (
                    !question.question ||
                    !Array.isArray(question.answers) ||
                    question.answers.length < 2
                ) {
                    throw new Error(
                        `Question ${index + 1} is missing its question text or answers.`
                    );
                }
            });

            questionBank = data;

            showScreen(introScreen);
        } catch (error) {
            console.error("Quiz loading error:", error);

            errorMessage.textContent =
                "The questions could not be loaded. Please check that personality-questions.json is in the same folder as this quiz page.";

            showScreen(errorScreen);
        }
    }

    // -------------------------------------
    // START / RESET QUIZ
    // -------------------------------------

    function startQuiz() {
        if (questionBank.length < QUESTIONS_PER_ROUND) {
            loadQuestions();
            return;
        }

        // Select seven unique random questions.
        selectedQuestions = shuffleArray(questionBank).slice(
            0,
            QUESTIONS_PER_ROUND
        );

        currentQuestionIndex = 0;
        selectedAnswer = null;

        // Reset all scores.
        scores = {
            adonis: 0,
            kaoru: 0,
            koga: 0,
            rei: 0
        };

        showScreen(questionScreen);
        displayQuestion();
    }

    // -------------------------------------
    // DISPLAY CURRENT QUESTION
    // -------------------------------------

    function displayQuestion() {
        const question = selectedQuestions[currentQuestionIndex];

        selectedAnswer = null;

        questionHeading.textContent = question.question;

        answersContainer.innerHTML = "";

        nextButton.disabled = true;

        selectionMessage.textContent =
            "Choose the answer that calls to you.";

        // Update progress.
        const questionNumber = currentQuestionIndex + 1;

        const percentage = Math.round(
            (questionNumber / QUESTIONS_PER_ROUND) * 100
        );

        progressLabel.textContent =
            `Question ${questionNumber} of ${QUESTIONS_PER_ROUND}`;

        progressPercent.textContent = `${percentage}%`;

        progressFill.style.width = `${percentage}%`;

        // Shuffle answers so they appear in a different order.
        const shuffledAnswers = shuffleArray(question.answers);

        shuffledAnswers.forEach(answer => {
            const button = document.createElement("button");

            button.type = "button";
            button.textContent = answer.text;
            button.classList.add("quiz-answer-button");

            button.setAttribute("aria-pressed", "false");

            button.addEventListener("click", () => {
                selectAnswer(button, answer);
            });

            answersContainer.appendChild(button);
        });

        // Update button text on the final question.
        if (currentQuestionIndex === QUESTIONS_PER_ROUND - 1) {
            nextButton.textContent = "Reveal my result ✧";
        } else {
            nextButton.textContent = "Next question →";
        }
    }

    // -------------------------------------
    // SELECT AN ANSWER
    // -------------------------------------

    function selectAnswer(button, answer) {
        const allAnswerButtons =
            answersContainer.querySelectorAll("button");

        // Remove selection from every answer.
        allAnswerButtons.forEach(answerButton => {
            answerButton.classList.remove("selected");
            answerButton.setAttribute("aria-pressed", "false");
        });

        // Mark the chosen answer.
        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");

        selectedAnswer = answer;

        nextButton.disabled = false;

        selectionMessage.textContent =
            "Your choice has been made. ✧";
    }

    // -------------------------------------
    // NEXT QUESTION / SCORE ANSWER
    // -------------------------------------

    function nextQuestion() {
        if (!selectedAnswer) {
            return;
        }

        // Add the selected answer's scores.
        Object.entries(selectedAnswer.scores).forEach(
            ([member, points]) => {
                if (Object.prototype.hasOwnProperty.call(scores, member)) {
                    scores[member] += points;
                }
            }
        );

        // Move to the next question.
        currentQuestionIndex++;

        if (currentQuestionIndex < QUESTIONS_PER_ROUND) {
            displayQuestion();
        } else {
            showResult();
        }
    }

    // -------------------------------------
    // CALCULATE AND DISPLAY RESULT
    // -------------------------------------

    function showResult() {
        const highestScore = Math.max(...Object.values(scores));

        // Find all members tied for the highest score.
        const tiedMembers = Object.keys(scores).filter(member => {
            return scores[member] === highestScore;
        });

        // Randomly choose a winner if there is a tie.
        const winningMember =
            tiedMembers[Math.floor(Math.random() * tiedMembers.length)];

        const result = members[winningMember];

        resultCharacter.textContent = result.name;
        resultDescription.textContent = result.description;
        resultFlavor.textContent = result.flavor;

        showScreen(resultScreen);
    }

    // -------------------------------------
    // EVENT LISTENERS
    // -------------------------------------

    startButton.addEventListener("click", startQuiz);

    nextButton.addEventListener("click", nextQuestion);

    restartButton.addEventListener("click", startQuiz);

    retryButton.addEventListener("click", loadQuestions);

    // -------------------------------------
    // INITIAL LOAD
    // -------------------------------------

    showScreen(introScreen);
    loadQuestions();
});

