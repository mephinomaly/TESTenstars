
const characterGrid = document.getElementById("character-grid");
const storyList = document.getElementById("story-list");
const searchInput = document.getElementById("search");
const unitFilter = document.getElementById("unit-filter");
const typeFilter = document.getElementById("type-filter");
const resultCount = document.getElementById("result-count");
const agencyTabs = document.getElementById("agency-tabs");
const agencyHeading = document.getElementById("agency-heading");
const undeadQuickGrid = document.getElementById("undead-quick-grid");
const latestUpdateContent = document.getElementById("latest-update-content");
const archivePagination = document.getElementById("archive-pagination");

const STORIES_PER_PAGE = 8;

let currentPage = 1;
let showAllStories = false;
let storyTransitionTimer;

let characters = [];
let stories = [];
let selectedCharacters = [];
let selectedStatuses = [];
let currentAgency = "starmaker";

const statusLabels = {
    "complete": "Complete",
    "in-progress": "In progress",
    "needs-proofreading": "Needs proofreading"
};

const agencies = [
    { id: "starmaker", name: "STARMAKER PRODUCTION" },
    { id: "cosmic-production", name: "COSMIC PRODUCTION" },
    { id: "rhythm-link", name: "Rhythm Link" },
    { id: "new-dimension", name: "NEW DIMENSION" }
];

function makeElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
}


// ARCHIVE TRANSITION

function renderStoriesWithTransition(resetPage = true) {
    clearTimeout(storyTransitionTimer);

    if (resetPage) {
        currentPage = 1;
    }

    storyList.classList.add("is-updating");

    storyTransitionTimer = setTimeout(() => {
        renderStories();

        requestAnimationFrame(() => {
            storyList.classList.remove("is-updating");
        });
    }, 220);
}


// UNDEAD QUICK FILTERS

function renderUndeadQuickFilters() {
    undeadQuickGrid.replaceChildren();

    const undeadCharacters = characters.filter(
        character => character.unit === "undead"
    );

    undeadCharacters.forEach(character => {
        const button = makeElement("button", "quick-character-button");

        button.type = "button";

        button.classList.toggle(
            "selected",
            selectedCharacters.includes(character.id)
        );

        button.setAttribute(
            "aria-pressed",
            selectedCharacters.includes(character.id)
        );

        button.setAttribute(
            "aria-label",
            "Filter by " + character.name
        );

        const placeholder = makeElement(
            "div",
            "character-placeholder",
            character.name.charAt(0)
        );

        if (character.image) {
            const image = document.createElement("img");
            image.src = character.image;
            image.alt = character.name;
            image.loading = "lazy";

            image.addEventListener("error", () => {
                image.replaceWith(placeholder);
            });

            button.appendChild(image);
        } else {
            button.appendChild(placeholder);
        }

        const name = makeElement(
            "span",
            "quick-character-name",
            character.name
        );

        button.appendChild(name);

        button.addEventListener("click", () => {
            if (selectedCharacters.includes(character.id)) {
                selectedCharacters = selectedCharacters.filter(
                    id => id !== character.id
                );
            } else {
                selectedCharacters.push(character.id);
            }

            renderUndeadQuickFilters();
            renderCharacters();
            renderStoriesWithTransition();
        });

        undeadQuickGrid.appendChild(button);
    });
}


// LATEST UPDATE

function renderLatestUpdate() {
    latestUpdateContent.replaceChildren();

    const latestStory = stories
        .filter(story => story.latestChapter && story.latestChapter.dateAdded)
        .sort((a, b) =>
            new Date(b.latestChapter.dateAdded) -
            new Date(a.latestChapter.dateAdded) ||
            new Date(b.dateAdded) -
            new Date(a.dateAdded)
        )[0];

    if (!latestStory) {
        latestUpdateContent.textContent = "No updates available yet ✧";
        return;
    }

    const layout = makeElement("div", "latest-update-layout");
    const textContent = makeElement("div", "latest-update-text");

    const storyTitle = makeElement(
        "h4",
        "latest-story-title",
        latestStory.title
    );

    const chapterTitle = makeElement(
        "p",
        "latest-chapter-title",
        latestStory.latestChapter.title
    );

    const characterNames = (latestStory.characters || [])
        .map(id => characters.find(character => character.id === id))
        .filter(Boolean)
        .map(character => character.name);

    const featuredCharacters = makeElement(
        "p",
        "latest-characters",
        "Featuring: " + characterNames.join(", ")
    );

    const link = document.createElement("a");
    link.className = "latest-link";
    link.href = latestStory.latestChapter.url;
    link.textContent = "View latest chapter →";

    const cover = document.createElement("img");
    cover.className = "latest-update-image";
    cover.src = latestStory.image;
    cover.alt = latestStory.title + " cover";
    cover.loading = "lazy";

    cover.addEventListener("error", () => {
        cover.remove();
    });

    textContent.appendChild(storyTitle);
    textContent.appendChild(chapterTitle);
    textContent.appendChild(featuredCharacters);
    textContent.appendChild(link);

    layout.appendChild(textContent);
    layout.appendChild(cover);

    latestUpdateContent.appendChild(layout);
}


// CHARACTER DIRECTORY

function renderCharacters() {
    characterGrid.replaceChildren();
    agencyTabs.replaceChildren();

    const agency = agencies.find(item => item.id === currentAgency);

    agencyHeading.textContent = agency ? agency.name : "";

    agencies.forEach(item => {
        const button = makeElement(
            "button",
            "agency-tab",
            item.name
        );

        button.type = "button";
        button.classList.toggle("active", item.id === currentAgency);
        button.setAttribute("aria-pressed", item.id === currentAgency);

        button.addEventListener("click", () => {
            if (currentAgency === item.id) return;

            characterGrid.classList.add("changing");

            setTimeout(() => {
                currentAgency = item.id;
                renderCharacters();
                characterGrid.classList.remove("changing");
            }, 300);
        });

        agencyTabs.appendChild(button);
    });

    const agencyCharacters = characters.filter(
        character => character.agency === currentAgency
    );

    const units = [...new Set(
        agencyCharacters.map(character => character.unit)
    )];

    const unitOrders = {
        starmaker: ["fine", "trickstar", "ryuseitai", "alkaloid"],
        "cosmic-production": ["eden", "valkyrie", "2wink", "crazyb"],
        "rhythm-link": ["undead", "rabits", "akatsuki", "mellow-dear-us"],
        "new-dimension": ["knights", "switch"]
    };

    const unitOrder = unitOrders[currentAgency] || [];

    units.sort((a, b) => {
        const indexA = unitOrder.indexOf(a);
        const indexB = unitOrder.indexOf(b);

        return (indexA === -1 ? Infinity : indexA) -
            (indexB === -1 ? Infinity : indexB);
    });

    const unitNames = {
        fine: "fine",
        trickstar: "Trickstar",
        ryuseitai: "RYUSEITAI",
        alkaloid: "ALKALOID",
        undead: "UNDEAD",
        rabits: "Ra*bits",
        akatsuki: "AKATSUKI",
        "mellow-dear-us": "MELLOW DEAR US",
        eden: "Eden",
        valkyrie: "Valkyrie",
        "2wink": "2wink",
        crazyb: "Crazy:B",
        knights: "Knights",
        switch: "Switch"
    };

    units.forEach(unit => {
        const unitCharacters = agencyCharacters.filter(
            character => character.unit === unit
        );

        const unitSection = makeElement("div", "unit-section");

        const allSelected = unitCharacters.every(character =>
            selectedCharacters.includes(character.id)
        );

        const unitButton = makeElement(
            "button",
            "unit-heading",
            unitNames[unit] || unit
        );

        unitButton.type = "button";
        unitButton.classList.toggle("selected", allSelected);
        unitButton.setAttribute("aria-pressed", allSelected);

        unitButton.addEventListener("click", () => {
            if (unitCharacters.every(character =>
                selectedCharacters.includes(character.id)
            )) {
                selectedCharacters = selectedCharacters.filter(
                    id => !unitCharacters.some(character =>
                        character.id === id
                    )
                );
            } else {
                unitCharacters.forEach(character => {
                    if (!selectedCharacters.includes(character.id)) {
                        selectedCharacters.push(character.id);
                    }
                });
            }

            renderCharacters();
            renderUndeadQuickFilters();
            renderStoriesWithTransition();
        });

        unitSection.appendChild(unitButton);

        const characterRow = makeElement("div", "unit-characters");

        unitCharacters.forEach(character => {
            const button = makeElement("button", "character-button");

            button.type = "button";

            button.classList.toggle(
                "selected",
                selectedCharacters.includes(character.id)
            );

            button.classList.toggle(
                "unit-selected",
                unitFilter.value === character.unit
            );

            button.setAttribute(
                "aria-pressed",
                selectedCharacters.includes(character.id)
            );

            button.setAttribute(
                "aria-label",
                "Filter by " + character.name
            );

            const placeholder = makeElement(
                "div",
                "character-placeholder",
                character.name.charAt(0)
            );

            if (character.image) {
                const image = document.createElement("img");
                image.src = character.image;
                image.alt = character.name;
                image.loading = "lazy";

                image.addEventListener("error", () => {
                    image.replaceWith(placeholder);
                });

                button.appendChild(image);
            } else {
                button.appendChild(placeholder);
            }

            button.title = character.name;

            button.addEventListener("click", () => {
                if (selectedCharacters.includes(character.id)) {
                    selectedCharacters = selectedCharacters.filter(
                        id => id !== character.id
                    );
                } else {
                    selectedCharacters.push(character.id);
                }

                renderCharacters();
                renderUndeadQuickFilters();
                renderStoriesWithTransition();
            });

            characterRow.appendChild(button);
        });

        unitSection.appendChild(characterRow);
        characterGrid.appendChild(unitSection);
    });

    if (agencyCharacters.length === 0) {
        characterGrid.appendChild(
            makeElement("p", "empty-state", "No characters added yet ✧")
        );
    }
}


// ARCHIVE PAGINATION

function renderArchivePagination(totalStories, totalPages) {
    if (!archivePagination) return;

    archivePagination.replaceChildren();

    if (totalStories <= STORIES_PER_PAGE) return;

    const info = makeElement(
        "p",
        "pagination-info",
        showAllStories
            ? `Showing all ${totalStories} stories`
            : `Showing ${(currentPage - 1) * STORIES_PER_PAGE + 1}–${Math.min(
                currentPage * STORIES_PER_PAGE,
                totalStories
            )} of ${totalStories} stories`
    );

    archivePagination.appendChild(info);

    const controls = makeElement("div", "pagination-controls");

    const allButton = makeElement(
        "button",
        "pagination-button pagination-all",
        showAllStories ? "Paginated View" : "View All Stories"
    );

    allButton.type = "button";

    allButton.addEventListener("click", () => {
        showAllStories = !showAllStories;
        currentPage = 1;
        renderStoriesWithTransition(false);
    });

    controls.appendChild(allButton);

    if (!showAllStories) {
        const previous = makeElement(
            "button",
            "pagination-button",
            "‹ Previous"
        );

        previous.type = "button";
        previous.disabled = currentPage === 1;

        previous.addEventListener("click", () => {
            if (currentPage <= 1) return;

            currentPage--;
            renderStoriesWithTransition(false);
        });

        controls.appendChild(previous);

        for (let page = 1; page <= totalPages; page++) {
            const button = makeElement(
                "button",
                "pagination-button",
                String(page)
            );

            button.type = "button";

            button.classList.toggle(
                "active",
                page === currentPage
            );

            if (page === currentPage) {
                button.setAttribute("aria-current", "page");
            }

            button.addEventListener("click", () => {
                if (currentPage === page) return;

                currentPage = page;
                renderStoriesWithTransition(false);
            });

            controls.appendChild(button);
        }

        const next = makeElement(
            "button",
            "pagination-button",
            "Next ›"
        );

        next.type = "button";
        next.disabled = currentPage === totalPages;

        next.addEventListener("click", () => {
            if (currentPage >= totalPages) return;

            currentPage++;
            renderStoriesWithTransition(false);
        });

        controls.appendChild(next);
    }

    archivePagination.appendChild(controls);
}


// STORY ARCHIVE

function renderStories() {
    const search = searchInput.value.trim().toLowerCase();

    const filteredStories = stories.filter(story => {
        const storyCharacters = (story.characters || [])
            .map(id => characters.find(character => character.id === id))
            .filter(Boolean);

        const searchableText = [
            story.title,
            story.description,
            story.type,
            story.unit,
            ...storyCharacters.map(character => character.name)
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);

        const unitCharacters = unitFilter.value
            ? characters
                .filter(character => character.unit === unitFilter.value)
                .map(character => character.id)
            : [];

        const matchesUnit = unitCharacters.every(id =>
            (story.characters || []).includes(id)
        );

        const matchesType =
            !typeFilter.value || story.type === typeFilter.value;

        const matchesCharacters = selectedCharacters.every(id =>
            (story.characters || []).includes(id)
        );

        const storyStatuses = story.statuses || [];

        const matchesStatuses = selectedStatuses.every(status =>
            storyStatuses.includes(status)
        );

        return (
            matchesSearch &&
            matchesUnit &&
            matchesType &&
            matchesCharacters &&
            matchesStatuses
        );
    });

    storyList.replaceChildren();

    if (archivePagination) {
        archivePagination.replaceChildren();
    }

    resultCount.textContent =
        filteredStories.length +
        (filteredStories.length === 1 ? " story" : " stories");

    if (filteredStories.length === 0) {
        storyList.appendChild(
            makeElement(
                "div",
                "empty-state",
                "No translations found ✧ Try changing your search or filters."
            )
        );

        return;
    }

    filteredStories.sort((a, b) =>
        new Date(b.eventDate || "1900-01-01") -
        new Date(a.eventDate || "1900-01-01")
    );

    const totalStories = filteredStories.length;
    const totalPages = Math.ceil(totalStories / STORIES_PER_PAGE);

    if (!showAllStories) {
        currentPage = Math.min(currentPage, totalPages);
    }

    const storiesToDisplay = showAllStories
        ? filteredStories
        : filteredStories.slice(
            (currentPage - 1) * STORIES_PER_PAGE,
            currentPage * STORIES_PER_PAGE
        );

    storiesToDisplay.forEach(story => {
       const card = makeElement("details", "story-card");

if (story.type === "idol") {
    card.classList.add("idol-story-card");
}

if (story.type === "event") {
    card.classList.add("event-story-card");
}

if (story.type === "scout") {
    card.classList.add("scout-story-card");
}

if (story.id === "backdoor") {
    card.classList.add("backdoor-story-card");
}

        card.addEventListener("toggle", () => {
            card.classList.toggle("is-open", card.open);
        });

        const summary = makeElement("summary", "story-card-summary");

        const thumbnail = makeElement("div", "story-thumbnail");

        if (story.image) {
            const image = document.createElement("img");

            if (story.id === "backdoor") {
                thumbnail.classList.add("backdoor-thumbnail");

                thumbnail.style.setProperty(
                    "--thumbnail-image",
                    `url("${story.image}")`
                );
            }

            image.src = story.image;
            image.alt = story.title;
            image.loading = "lazy";

            image.addEventListener("error", () => {
                image.replaceWith(
                    makeElement("span", "story-image-placeholder", "✧")
                );
            });

            thumbnail.appendChild(image);
        } else {
            thumbnail.appendChild(
                makeElement("span", "story-image-placeholder", "✧")
            );
        }

        summary.appendChild(thumbnail);

        const heading = makeElement("div", "story-heading");

        heading.appendChild(
            makeElement("h3", "story-title", story.title)
        );

        const typeName = (story.type || "story")
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, letter => letter.toUpperCase());

        heading.appendChild(
            makeElement("span", "story-type", typeName)
        );

        const statusContainer = makeElement("div", "story-statuses");

        (story.statuses || []).forEach(status => {
            if (!statusLabels[status]) return;

            const tag = makeElement(
                "span",
                `status-tag status-${status}`,
                statusLabels[status]
            );

            statusContainer.appendChild(tag);
        });

        if (statusContainer.children.length > 0) {
            heading.appendChild(statusContainer);
        }

        summary.appendChild(heading);

        summary.appendChild(
            makeElement("span", "story-chevron", "⌄")
        );

        card.appendChild(summary);

        const expanded = makeElement("div", "story-expanded");

        const storyCharacters = (story.characters || [])
            .map(id => characters.find(character => character.id === id))
            .filter(Boolean);

        if (storyCharacters.length) {
            expanded.appendChild(
                makeElement("h4", "expanded-heading", "Characters")
            );

            const characterRow = makeElement(
                "div",
                "story-character-list"
            );

            storyCharacters.forEach(character => {
                const characterItem = makeElement(
                    "div",
                    "story-character"
                );

                if (character.image) {
                    const image = document.createElement("img");

                    image.src = character.image;
                    image.alt = character.name;
                    image.loading = "lazy";

                    image.addEventListener("error", () => {
                        image.replaceWith(
                            makeElement(
                                "span",
                                "story-character-placeholder",
                                character.name.charAt(0)
                            )
                        );
                    });

                    characterItem.appendChild(image);
                } else {
                    characterItem.appendChild(
                        makeElement(
                            "span",
                            "story-character-placeholder",
                            character.name.charAt(0)
                        )
                    );
                }

               characterItem.title = character.name;

characterRow.appendChild(characterItem);
            });

            expanded.appendChild(characterRow);
        }

        if (story.description) {
            expanded.appendChild(
                makeElement("h4", "expanded-heading", "Summary")
            );

            const description = makeElement("p", "story-description");
            description.innerHTML = story.description;

            expanded.appendChild(description);
        }

        const link = makeElement(
            "a",
            "story-link",
            "Read translation →"
        );

        link.href = story.url;

        link.addEventListener("click", event => {
            event.preventDefault();

            const destination = link.href;

            document.body.classList.add("page-leaving");

            setTimeout(() => {
                window.location.href = destination;
            }, 220);
        });

        expanded.appendChild(link);
        card.appendChild(expanded);

        storyList.appendChild(card);
    });

    renderArchivePagination(totalStories, totalPages);
}


// CLEAR FILTERS

function clearFilters() {
    searchInput.value = "";
    unitFilter.value = "";
    typeFilter.value = "";

    selectedCharacters = [];
    selectedStatuses = [];

    currentPage = 1;
    showAllStories = false;

    document.querySelectorAll(".status-filter").forEach(input => {
        input.checked = false;
    });

    renderCharacters();
    renderUndeadQuickFilters();
    renderStoriesWithTransition();
}

// KAORU'S PICKS — RANDOM STORY GENERATOR

function setupKaoruPicks(allStories) {
    const surpriseButton = document.getElementById("kaoru-surprise");
    const resultContainer = document.getElementById("kaoru-pick-result");

    if (!surpriseButton || !resultContainer || !allStories.length) {
        return;
    }

    let previousPick = null;

    surpriseButton.addEventListener("click", () => {
        let availableStories = allStories;

        // Avoid picking the same story twice in a row.
        if (allStories.length > 1 && previousPick) {
            availableStories = allStories.filter(
                story => story !== previousPick
            );
        }

        const pickedStory = availableStories[
            Math.floor(Math.random() * availableStories.length)
        ];

        previousPick = pickedStory;

        window.location.href = pickedStory.url;
    });
}


// LOAD ARCHIVE DATA

async function loadArchive() {
    try {
        const response = await fetch("./data/stories.json");

        if (!response.ok) {
            throw new Error("Could not load stories.json");
        }

        const data = await response.json();

      
characters = data.characters || [];
stories = data.stories || [];

setupAdonisQuiz();
setupKaoruPicks(stories);

renderCharacters();

        renderUndeadQuickFilters();
        renderLatestUpdate();
        renderStories();

    } catch (error) {
        console.error(error);

        characterGrid.textContent =
            "Could not load character information.";

        storyList.textContent =
            "Could not load the archive. Please check data/stories.json.";
    }
}


// SEARCH

if (searchInput) {
    searchInput.addEventListener("input", () => {
        renderStoriesWithTransition();
    });
}


// UNIT FILTER

if (unitFilter) {
    unitFilter.addEventListener("change", () => {
        renderCharacters();
        renderStoriesWithTransition();
    });
}


// TRANSLATION STATUS FILTERS

document.querySelectorAll(".status-filter").forEach(input => {
    input.addEventListener("change", () => {
        selectedStatuses = Array.from(
            document.querySelectorAll(".status-filter:checked")
        ).map(checkbox => checkbox.value);

        renderStoriesWithTransition();
    });
});


// QUICK FILTER BUTTONS

const quickFilterButtons = document.querySelectorAll(".quick-filter");

function updateQuickFilterButtons() {
    quickFilterButtons.forEach(button => {
        const isActive = button.dataset.type === typeFilter.value;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", isActive);
    });
}

quickFilterButtons.forEach(button => {
    button.addEventListener("click", () => {
        typeFilter.value = button.dataset.type;
        updateQuickFilterButtons();
        renderStoriesWithTransition();
    });
});

if (typeFilter) {
    typeFilter.addEventListener("change", () => {
        updateQuickFilterButtons();
        renderStoriesWithTransition();
    });
}

const clearFiltersButton = document.getElementById("clear-filters");

if (clearFiltersButton) {
    clearFiltersButton.addEventListener("click", () => {
        clearFilters();
        updateQuickFilterButtons();
    });
}

updateQuickFilterButtons();


// THEME TOGGLE

const themeButton = document.getElementById("theme-toggle");

function updateThemeButton() {
    if (!themeButton) return;

    const isDark =
        document.documentElement.dataset.theme === "dark";

    themeButton.textContent = isDark
        ? "☀ Light mode"
        : "☾ Dark mode";
}

if (themeButton) {
    updateThemeButton();

    themeButton.addEventListener("click", () => {
        const isDark =
            document.documentElement.dataset.theme === "dark";

        const nextTheme = isDark ? "light" : "dark";

        document.documentElement.dataset.theme = nextTheme;
        localStorage.setItem("archive-theme", nextTheme);

        updateThemeButton();
    });
}

updateThemeButton();


 // ADONIS' VERY SCIENTIFIC QUIZ

function setupAdonisQuiz() {
    const quizContainer = document.getElementById("adonis-quiz");
    const startButton = document.getElementById("adonis-quiz-start");

    if (!quizContainer || !startButton) return;

    const questions = [
        {
            question: "You find a suspiciously ornate key. What do you do?",
            answers: [
                { text: "Immediately try it on every door.", vibe: "silly" },
                { text: "Keep it. It feels important.", vibe: "dramatic" },
                { text: "Put it somewhere safe and forget where.", vibe: "cozy" },
                { text: "Use it to enter the forbidden basement.", vibe: "spooky" }
            ]
        },
        {
            question: "A vampire offers you tea at 2 AM. Your response?",
            answers: [
                { text: "Ask if there are snacks too.", vibe: "silly" },
                { text: "Accept. This is strangely romantic.", vibe: "dramatic" },
                { text: "Honestly, tea sounds lovely.", vibe: "cozy" },
                { text: "Ask what happened to the last guest.", vibe: "spooky" }
            ]
        },
        {
            question: "Choose your preferred method of causing a minor inconvenience.",
            answers: [
                { text: "Replace every label with a slightly wrong one.", vibe: "silly" },
                { text: "Leave a cryptic note and disappear.", vibe: "dramatic" },
                { text: "Steal someone's blanket. Respectfully.", vibe: "cozy" },
                { text: "Stand silently in a dark hallway.", vibe: "spooky" }
            ]
        },
        {
            question: "You hear a noise in the manor's library. Obviously, you…",
            answers: [
                { text: "Make a noise back. Establish dominance.", vibe: "silly" },
                { text: "Investigate. It could be fate.", vibe: "dramatic" },
                { text: "Bring a little snack for whoever is there.", vibe: "cozy" },
                { text: "Investigate despite knowing better.", vibe: "spooky" }
            ]
        },
        {
            question: "Choose your emotional support object.",
            answers: [
                { text: "A rubber duck with questionable energy.", vibe: "silly" },
                { text: "A handwritten letter never sent.", vibe: "dramatic" },
                { text: "A very soft blanket.", vibe: "cozy" },
                { text: "A tiny antique mirror that may be haunted.", vibe: "spooky" }
            ]
        }
    ];

    const vibeResults = {
        silly: {
            title: "The Manor's Certified Menace",
            message: "Adonis has reviewed your answers. He has several concerns. Your reading selection is ready."
        },
        dramatic: {
            title: "The Tragic Romantic",
            message: "Adonis senses an unnecessary amount of yearning. He has selected a story accordingly."
        },
        cozy: {
            title: "The Gentle Creature",
            message: "Adonis believes you deserve a little comfort. Please enjoy your carefully selected tale."
        },
        spooky: {
            title: "The Midnight Investigator",
            message: "Adonis would like to remind you that entering mysterious rooms is not always wise. Anyway, here's a story."
        }
    };

    const vibeKeywords = {
        silly: [
            "comedy", "funny", "humor", "humour", "gag",
            "parody", "crack", "absurd", "chaos"
        ],
        dramatic: [
            "angst", "drama", "emotional", "romance",
            "romantic", "love", "confession", "heartbreak"
        ],
        cozy: [
            "fluff", "sweet", "cute", "comfort",
            "slice of life", "daily life", "wholesome"
        ],
        spooky: [
            "horror", "vampire", "dark", "mystery",
            "haunted", "supernatural", "eerie"
        ]
    };

    let currentQuestion = 0;
    let answers = [];

    function renderQuestion() {
        quizContainer.replaceChildren();

        const progress = makeElement(
            "p",
            "adonis-quiz-progress",
            `Question ${currentQuestion + 1} of ${questions.length}`
        );

        const questionHeading = makeElement(
            "h3",
            "adonis-quiz-question",
            questions[currentQuestion].question
        );

        const answerList = makeElement(
            "div",
            "adonis-quiz-answers"
        );

        let selectedVibe = null;

        questions[currentQuestion].answers.forEach((answer, index) => {
            const label = makeElement(
                "label",
                "adonis-quiz-answer"
            );

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "adonis-quiz-answer";
            radio.value = answer.vibe;

            radio.addEventListener("change", () => {
                selectedVibe = answer.vibe;
                nextButton.disabled = false;
            });

            const answerText = makeElement(
                "span",
                "",
                answer.text
            );

            label.appendChild(radio);
            label.appendChild(answerText);
            answerList.appendChild(label);
        });

        const nextButton = makeElement(
            "button",
            "adonis-quiz-start",
            currentQuestion === questions.length - 1
                ? "Reveal my story ✧"
                : "Next question →"
        );

        nextButton.type = "button";
        nextButton.disabled = true;

        nextButton.addEventListener("click", () => {
            if (!selectedVibe) return;

            answers.push(selectedVibe);

            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                renderQuestion();
            } else {
                renderResult();
            }
        });

        quizContainer.appendChild(progress);
        quizContainer.appendChild(questionHeading);
        quizContainer.appendChild(answerList);
        quizContainer.appendChild(nextButton);
    }

    function renderResult() {
        quizContainer.replaceChildren();

        const scores = {
            silly: 0,
            dramatic: 0,
            cozy: 0,
            spooky: 0
        };

        answers.forEach(vibe => {
            scores[vibe]++;
        });

        const highestScore = Math.max(...Object.values(scores));

        const winningVibes = Object.keys(scores).filter(
            vibe => scores[vibe] === highestScore
        );

        const winningVibe = winningVibes[
            Math.floor(Math.random() * winningVibes.length)
        ];

        const result = vibeResults[winningVibe];

        const resultHeading = makeElement(
            "h3",
            "adonis-quiz-result-title",
            result.title
        );

        const resultMessage = makeElement(
            "p",
            "adonis-quiz-result-message",
            result.message
        );

        const keywords = vibeKeywords[winningVibe];

        const matchingStories = stories.filter(story => {
            const searchableText = [
                story.title,
                story.description,
                story.type,
                story.unit
            ].join(" ").toLowerCase();

            return keywords.some(keyword =>
                searchableText.includes(keyword)
            );
        });

        const availableStories = matchingStories.length > 0
            ? matchingStories
            : stories;

        if (availableStories.length === 0) {
            quizContainer.appendChild(resultHeading);
            quizContainer.appendChild(resultMessage);

            quizContainer.appendChild(
                makeElement(
                    "p",
                    "",
                    "Adonis couldn't find a story just yet. Please check back later!"
                )
            );

            addRestartButton();
            return;
        }

        const chosenStory = availableStories[
            Math.floor(Math.random() * availableStories.length)
        ];

        const storyTitle = makeElement(
            "h4",
            "adonis-quiz-story-title",
            chosenStory.title
        );

        const storyLink = makeElement(
            "a",
            "story-link",
            "Read your selected story →"
        );

        storyLink.href = chosenStory.url;

        storyLink.addEventListener("click", event => {
            event.preventDefault();

            const destination = storyLink.href;

            document.body.classList.add("page-leaving");

            setTimeout(() => {
                window.location.href = destination;
            }, 220);
        });

        quizContainer.appendChild(resultHeading);
        quizContainer.appendChild(resultMessage);
        quizContainer.appendChild(storyTitle);
        quizContainer.appendChild(storyLink);

        addRestartButton();
    }

    function addRestartButton() {
        const restartButton = makeElement(
            "button",
            "adonis-quiz-start",
            "Take the quiz again ✧"
        );

        restartButton.type = "button";

        restartButton.addEventListener("click", () => {
            currentQuestion = 0;
            answers = [];
            renderQuestion();
        });

        quizContainer.appendChild(restartButton);
    }

    startButton.addEventListener("click", () => {
        currentQuestion = 0;
        answers = [];
        renderQuestion();
    });
}



loadArchive();

async function loadTranslationLedger() {
    try {
        const response = await fetch("./translation-stats.json");

        if (!response.ok) {
            throw new Error("Could not load translation statistics.");
        }

        const stats = await response.json();

        document.getElementById("ledger-total").textContent =
            stats.total.toLocaleString();

        document.getElementById("ledger-rei").textContent =
            (stats.characters.Rei || 0).toLocaleString();

        document.getElementById("ledger-kaoru").textContent =
            (stats.characters.Kaoru || 0).toLocaleString();

        document.getElementById("ledger-koga").textContent =
            (stats.characters.Koga || 0).toLocaleString();

        document.getElementById("ledger-adonis").textContent =
            (stats.characters.Adonis || 0).toLocaleString();

    } catch (error) {
        console.error("Translation ledger error:", error);

        document.getElementById("ledger-total").textContent =
            "Unavailable";
    }
}

loadTranslationLedger();

