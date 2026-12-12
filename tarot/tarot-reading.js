
/* =========================================
   NATSUME'S TAROT DECK
   78 CARDS — UPRIGHT READINGS ONLY
========================================= */

 
/* MAJOR ARCANA — 22 CARDS */

const majorArcana = [

    {
        id: "the-fool",
        meaning: "A new beginning, an unexpected opportunity, and the courage to take a leap into the unknown.",
        comment: "Fufufu~! A new adventure awaits! Whether you are ready for it is another matter entirely."
    },
    {
        id: "the-magician",
        meaning: "You already possess the skills and resources you need. It is time to put them to use.",
        comment: "The tools are in your hands. Surely you can manage something with them... surely?"
    },
    {
        id: "the-high-priestess",
        meaning: "Trust your intuition. Not everything needs to be understood immediately.",
        comment: "There are secrets yet to be revealed. Perhaps you should stop asking questions and listen to your instincts."
    },
    {
        id: "the-empress",
        meaning: "Creativity, comfort, abundance, and the importance of caring for yourself and others.",
        comment: "You deserve a little luxury. I suggest accepting this gracious permission to indulge yourself."
    },
    {
        id: "the-emperor",
        meaning: "Structure, stability, responsibility, and taking control of a situation.",
        comment: "Someone must take charge. If nobody else volunteers, perhaps it shall have to be you."
    },
    {
        id: "the-hierophant",
        meaning: "Tradition, learning, guidance, and discovering wisdom through established knowledge.",
        comment: "Perhaps there is something to be learned from those who came before you. How dreadfully sensible."
    },
    {
        id: "the-lovers",
        meaning: "Connection, affection, important choices, and the values that bring people together.",
        comment: "Ah, love! Or perhaps simply the difficult task of deciding what you actually want."
    },
    {
        id: "the-chariot",
        meaning: "Determination, ambition, and pushing forward despite obstacles.",
        comment: "Forward! Forward! Do not let a little inconvenience stop you now."
    },
    {
        id: "strength",
        meaning: "Patience, compassion, inner courage, and learning to manage difficult emotions.",
        comment: "True strength is not always loud. Though I suppose you may still complain a little."
    },
    {
        id: "the-hermit",
        meaning: "Reflection, solitude, and taking time away from distractions to find your own answers.",
        comment: "A little time alone may do you good. Try not to disappear for several weeks, though."
    },
    {
        id: "wheel-of-fortune",
        meaning: "A change in circumstances, unexpected opportunities, and the unpredictable nature of fate.",
        comment: "The wheel turns! Whether it turns in your favour remains to be seen. How exciting."
    },
    {
        id: "justice",
        meaning: "Honesty, fairness, accountability, and facing the consequences of your decisions.",
        comment: "The truth has a habit of appearing eventually. I do hope you have been behaving yourself."
    },
    {
        id: "the-hanged-man",
        meaning: "A pause, a change in perspective, and accepting that some things cannot be rushed.",
        comment: "Perhaps you should stop struggling against the situation. Have you considered simply waiting?"
    },
    {
        id: "death",
        meaning: "The end of one chapter and the beginning of another. Transformation and necessary change.",
        comment: "Do not look so frightened! This is about change, not your untimely demise. Probably."
    },
    {
        id: "temperance",
        meaning: "Balance, moderation, patience, and finding a peaceful middle ground.",
        comment: "A little restraint would not hurt. Though I cannot promise that I practise what I preach."
    },
    {
        id: "the-devil",
        meaning: "Temptation, unhealthy attachments, indulgence, and recognising what holds you back.",
        comment: "Oh? Something has caught your attention, has it? I wonder whether it is good for you."
    },
    {
        id: "the-tower",
        meaning: "Sudden disruption, unexpected revelations, and the collapse of something unstable.",
        comment: "Fufufu~! Something may come crashing down. Perhaps keep your favourite possessions somewhere safe."
    },
    {
        id: "the-star",
        meaning: "Hope, renewal, inspiration, and finding reasons to believe in a brighter future.",
        comment: "Look up! Even the darkest night has its stars. How wonderfully sentimental."
    },
    {
        id: "the-moon",
        meaning: "Uncertainty, imagination, hidden fears, and situations that are not quite what they seem.",
        comment: "Not everything is as it appears. Then again, perhaps you simply need more sleep."
    },
    {
        id: "the-sun",
        meaning: "Joy, success, confidence, warmth, and a period of happiness or clarity.",
        comment: "How dazzling! It seems the universe has decided to be rather nice to you for once."
    },
    {
        id: "judgement",
        meaning: "Self-reflection, awakening, forgiveness, and an opportunity to move forward.",
        comment: "It is time to answer the call! Preferably after you have finished whatever you are doing."
    },
    {
        id: "the-world",
        meaning: "Completion, achievement, fulfilment, and reaching the end of an important journey.",
        comment: "What a splendid conclusion! Take a moment to appreciate how far you have come."
    }

];


/* MINOR ARCANA — 56 CARDS */


/* WANDS */

const wands = [
    ["ace", "A fresh spark of inspiration or ambition. An exciting opportunity may be waiting for you.", "A new passion! Do be careful not to set anything on fire with your enthusiasm."],
    ["two", "Planning for the future and considering which direction you want your ambitions to take.", "The world is full of possibilities. Unfortunately, you must choose one."],
    ["three", "Your plans are beginning to develop. Look ahead and remain open to new opportunities.", "Your efforts are starting to travel further than expected. How very impressive."],
    ["four", "Celebration, friendship, stability, and enjoying a happy milestone with others.", "A celebration is in order! I expect refreshments, naturally."],
    ["five", "Competition, disagreements, and clashing opinions. A little conflict may be unavoidable.", "Oh dear, everyone wants to be right. How exhausting. Perhaps let them argue without you."],
    ["six", "Recognition, achievement, and receiving appreciation for your hard work.", "At last, the applause you deserve! Try not to let it go to your head."],
    ["seven", "Standing your ground, defending your beliefs, and refusing to give up under pressure.", "Do not let them push you around! Though perhaps choose your battles wisely."],
    ["eight", "Swift developments, exciting news, and events moving faster than expected.", "Things are moving rather quickly! Try to keep up, won't you?"],
    ["nine", "Resilience, perseverance, and protecting what you have worked hard to achieve.", "You are rather tired, aren't you? One final push, and then you may rest."],
    ["ten", "Heavy responsibilities and the danger of taking on more than you can manage.", "Good grief! Must you carry everything yourself? Delegate something, please."],
    ["page", "Curiosity, exploration, and the excitement of discovering a new interest.", "A fascinating new idea! I wonder how long it will hold your attention."],
    ["knight", "Bold action, enthusiasm, adventure, and following your passions without hesitation.", "What a dramatic entrance! Try not to charge into every situation quite so recklessly."],
    ["queen", "Confidence, independence, warmth, and inspiring others through your enthusiasm.", "How radiant! You should have a little more faith in your own abilities."],
    ["king", "Leadership, vision, ambition, and the confidence to turn ideas into reality.", "A grand vision indeed. Now, let us see whether you can actually accomplish it."]
];


/* CUPS */

const cups = [
    ["ace", "An emotional new beginning, affection, compassion, and the possibility of a meaningful connection.", "Oh my~! It seems your heart may have something to tell you. Do try listening."],
    ["two", "Mutual affection, partnership, understanding, and a connection built on equal respect.", "How sweet! It appears someone may be rather fond of you. How interesting."],
    ["three", "Friendship, celebration, companionship, and enjoying the people around you.", "Gather your favourite people! Surely there is something worth celebrating."],
    ["four", "Emotional withdrawal, boredom, and overlooking an opportunity because you are dissatisfied.", "You seem rather difficult to please today. Perhaps consider what is already in front of you."],
    ["five", "Disappointment, regret, and focusing on what has been lost instead of what remains.", "Oh dear. Not everything has gone as planned. But all is not lost, you know."],
    ["six", "Nostalgia, childhood memories, kindness, and reconnecting with the past.", "Ah, reminiscing! Perhaps someone from your past will wander into your thoughts."],
    ["seven", "Many possibilities, daydreaming, and the difficulty of separating wishes from reality.", "So many choices! Though I suspect half of them exist only in your imagination."],
    ["eight", "Leaving behind something emotionally unfulfilling and searching for deeper meaning.", "Sometimes walking away is the bravest choice. Even if it is a little inconvenient."],
    ["nine", "Contentment, satisfaction, and enjoying the rewards of something you wished for.", "A wish may be closer than you think. How fortunate for you!"],
    ["ten", "Emotional fulfilment, harmony, belonging, and lasting happiness with others.", "How lovely! Perhaps happiness is not quite as complicated as you thought."],
    ["page", "Emotional curiosity, creative inspiration, and a gentle invitation to open your heart.", "A little message may arrive. I wonder who could be thinking of you~?"],
    ["knight", "Romance, charm, idealism, and following your heart toward something meaningful.", "How romantic! Just remember that pretty words and sincere actions are not always the same."],
    ["queen", "Emotional intelligence, empathy, intuition, and caring deeply for others.", "You understand more than you let on. How mysterious of you."],
    ["king", "Emotional maturity, compassion, calm judgement, and maintaining balance in relationships.", "A steady heart is a valuable thing. Try not to let others disturb your peace."]
];


/* SWORDS */

const swords = [
    ["ace", "Clarity, truth, fresh ideas, and the courage to confront a difficult question.", "At last, a clear answer! Now comes the rather unpleasant task of acting on it."],
    ["two", "Indecision, avoiding a difficult choice, and struggling to see the full picture.", "You cannot avoid choosing forever. Though I admire your commitment to procrastination."],
    ["three", "Heartbreak, disappointment, painful truths, and the process of emotional healing.", "Oh dear. The truth may sting a little. Be gentle with yourself, yes?"],
    ["four", "Rest, recovery, reflection, and taking a necessary break from mental strain.", "You need a break. No, really. Put everything down and go have a nap."],
    ["five", "Conflict, tension, and the possibility of winning an argument but losing something more important.", "Congratulations, you won the argument! Was it worth all that trouble, though?"],
    ["six", "Moving away from difficulties and gradually finding calmer circumstances.", "A change of scenery may be exactly what you need. Leave the troublesome things behind."],
    ["seven", "Strategy, secrecy, careful planning, and considering whether you are being entirely honest.", "Something is being kept under wraps. I wonder whether it is your secret or someone else's."],
    ["eight", "Feeling trapped by fear, self-doubt, or assumptions that may not reflect reality.", "You may have more freedom than you realise. Perhaps take another look at those imaginary walls."],
    ["nine", "Anxiety, overthinking, sleepless nights, and worries that grow larger in the dark.", "Oh, the things you think about at night! Perhaps stop imagining the worst for a moment."],
    ["ten", "A painful ending, reaching a limit, and the possibility of beginning again after hardship.", "Well, that was rather dramatic. Fortunately, an ending also makes room for a beginning."],
    ["page", "Curiosity, new ideas, observation, and a desire to discover the truth.", "Keep your eyes open! There may be something interesting hiding in plain sight."],
    ["knight", "Ambition, decisive action, strong opinions, and rushing toward a goal.", "Straight ahead at full speed! Do remember that thinking before acting is allowed."],
    ["queen", "Clear judgement, independence, honesty, and setting firm personal boundaries.", "How sharp your mind is! Do not be afraid to speak plainly when necessary."],
    ["king", "Intellect, authority, logic, and making difficult decisions with a clear head.", "A most rational approach. Though a little kindness would not go amiss."]
];


/* PENTACLES */

const pentacles = [
    ["ace", "A promising material opportunity, financial beginnings, or a chance to build something lasting.", "A little seed of opportunity! Tend to it carefully and see what grows."],
    ["two", "Balancing responsibilities, managing changing circumstances, and adapting to competing demands.", "So many things to juggle! Try not to drop anything important."],
    ["three", "Teamwork, skill development, collaboration, and recognition for careful work.", "A fine achievement! It seems working together has its advantages after all."],
    ["four", "Security, saving resources, and the danger of holding on too tightly.", "It is good to be careful with what you have. Just do not become too attached."],
    ["five", "Financial or practical hardship, insecurity, and the importance of accepting support.", "Things may feel rather difficult. Remember that you need not face every problem alone."],
    ["six", "Generosity, receiving help, sharing resources, and creating a fair exchange.", "Give a little, receive a little. A rather pleasant arrangement, wouldn't you agree?"],
    ["seven", "Patience, long-term investment, and assessing whether your efforts are paying off.", "Good things take time. Unfortunately, patience is not always the most entertaining activity."],
    ["eight", "Practice, dedication, craftsmanship, and improving through consistent effort.", "Practice makes perfect! Or at least makes you considerably less terrible."],
    ["nine", "Independence, comfort, self-sufficiency, and enjoying the rewards of your efforts.", "Look at you, doing rather well for yourself! I hope you remember to enjoy it."],
    ["ten", "Long-term stability, family, inheritance, and building something that will endure.", "A comfortable future! Perhaps you should start thinking about what kind of legacy you want."],
    ["page", "Learning practical skills, curiosity about opportunities, and planning for the future.", "A new skill to learn! How fortunate that you have so much potential."],
    ["knight", "Reliability, steady progress, responsibility, and achieving goals through persistence.", "Not particularly exciting, perhaps, but consistency has its charms."],
    ["queen", "Practical wisdom, generosity, comfort, and creating a secure environment.", "You have a talent for making things feel safe and welcoming. Do appreciate that."],
    ["king", "Financial stability, discipline, material success, and responsible leadership.", "A splendid position to be in! Just remember that wealth is not the only measure of success."]
];


/* BUILD THE COMPLETE 78-CARD DECK */

const minorSuitData = {
    wands: {
        name: "Wands",
        cards: wands
    },
    cups: {
        name: "Cups",
        cards: cups
    },
    swords: {
        name: "Swords",
        cards: swords
    },
    pentacles: {
        name: "Pentacles",
        cards: pentacles
    }
};

const minorArcana = Object.entries(minorSuitData).flatMap(
    ([suitId, suit]) => {

        return suit.cards.map(([rank, meaning, comment]) => ({
            id: `${rank}-of-${suitId}`,
            suit: suit.name,
            meaning,
            comment
        }));

    }
);


/* COMBINE BOTH PARTS OF THE DECK */

const tarotDeck = [
    ...majorArcana,
    ...minorArcana
].map(card => ({
    ...card,
    image: `../images/tarot/${card.id}.jpg`
}));


/* CHECK THE DECK */

console.log("Natsume's tarot deck loaded:", tarotDeck.length, "cards");


/* =========================================
   TAROT READING SYSTEM
========================================= */

const tarotResults = document.getElementById("tarot-results");

const spreadSettings = {
    single: {
        title: "A Message from Fate",
        positions: ["Your Card"],
        introduction: "The cards have a message for you..."
    },

    three: {
        title: "Past, Present & Future",
        positions: ["Your Past", "Your Present", "Your Future"],
        introduction: "Let us see how your journey has unfolded, where you stand, and what may lie ahead..."
    },

    heart: {
        title: "Matters of the Heart",
        positions: ["Your Heart's Message"],
        introduction: "Ohoho~ Let us see what the cards have to say about matters of the heart..."
    },

    guidance: {
        title: "A Little Guidance",
        positions: ["Your Guidance"],
        introduction: "Perhaps the cards can offer a little wisdom..."
    }
};

let currentSpread = null;


/* RANDOM CARD DRAWING */

function drawRandomCards(amount) {
    const shuffledDeck = [...tarotDeck];

    for (let i = shuffledDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffledDeck[i], shuffledDeck[j]] =
            [shuffledDeck[j], shuffledDeck[i]];
    }

    return shuffledDeck.slice(0, amount);
}


/* CREATE A TAROT CARD */

function createTarotCard(card, position) {
    const article = document.createElement("article");
    article.className = "tarot-drawn-card";

    const positionLabel = document.createElement("p");
    positionLabel.className = "tarot-card-position";
    positionLabel.textContent = position;

    const cardStage = document.createElement("div");
    cardStage.className = "tarot-card-stage";

    const cardInner = document.createElement("div");
    cardInner.className = "tarot-card-inner";

    // Card back

    const cardBack = document.createElement("div");
    cardBack.className = "tarot-card-back";
    cardBack.setAttribute("aria-label", "Face-down tarot card");

    const backOrnament = document.createElement("span");
    backOrnament.textContent = "✧";
    backOrnament.setAttribute("aria-hidden", "true");

    const backText = document.createElement("span");
    backText.textContent = "THE WITCH'S DECK";

    cardBack.append(backOrnament, backText);

    // Card front

    const cardFront = document.createElement("div");
    cardFront.className = "tarot-card-front";

    const image = document.createElement("img");
    image.src = card.image;
    image.alt = card.id.replaceAll("-", " ");
    image.loading = "eager";

    image.addEventListener("error", () => {
        image.alt = "Tarot card image unavailable";
        image.style.display = "none";

        const fallback = document.createElement("span");
        fallback.className = "tarot-image-fallback";
        fallback.textContent = card.id.replaceAll("-", " ");

        cardFront.appendChild(fallback);
    }, { once: true });

    cardFront.appendChild(image);

    cardInner.append(cardBack, cardFront);
    cardStage.appendChild(cardInner);

    // Card interpretation

    const reading = document.createElement("div");
    reading.className = "tarot-card-reading";

    const cardName = document.createElement("h3");
    cardName.textContent = card.id
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    const cardSuit = document.createElement("p");
    cardSuit.className = "tarot-card-suit";
    cardSuit.textContent = card.suit
        ? `MINOR ARCANA · ${card.suit.toUpperCase()}`
        : "MAJOR ARCANA";

    const meaningHeading = document.createElement("h4");
    meaningHeading.textContent = "The Meaning";

    const meaning = document.createElement("p");
    meaning.textContent = card.meaning;

    const natsumeHeading = document.createElement("h4");
    natsumeHeading.textContent = "Natsume's Interpretation";

    const commentary = document.createElement("p");
    commentary.className = "tarot-natsume-comment";
    commentary.textContent = `“${card.comment}”`;

    reading.append(
        cardName,
        cardSuit,
        meaningHeading,
        meaning,
        natsumeHeading,
        commentary
    );

    article.append(positionLabel, cardStage, reading);

    return article;
}


/* DISPLAY A READING */

function drawTarotReading(spreadType) {
    const settings = spreadSettings[spreadType];

    if (!settings || !tarotResults) return;

    currentSpread = spreadType;

    const cards = drawRandomCards(settings.positions.length);

    tarotResults.replaceChildren();

    const heading = document.createElement("h2");
    heading.className = "tarot-result-title";
    heading.textContent = settings.title;

    const introduction = document.createElement("p");
    introduction.className = "tarot-result-introduction";
    introduction.textContent = settings.introduction;

    const cardContainer = document.createElement("div");
    cardContainer.className = "tarot-drawn-cards";

    const drawnCardElements = cards.map((card, index) => {
        const cardElement = createTarotCard(
            card,
            settings.positions[index]
        );

        cardContainer.appendChild(cardElement);

        return cardElement;
    });

    const redrawButton = document.createElement("button");
    redrawButton.type = "button";
    redrawButton.className = "tarot-redraw-button";
    redrawButton.textContent = "✧ Consult Natsume Again ✧";
    redrawButton.hidden = true;

    redrawButton.addEventListener("click", () => {
        drawTarotReading(currentSpread);
    });

    tarotResults.append(
        heading,
        introduction,
        cardContainer,
        redrawButton
    );

    // Reveal the cards one by one.

    const revealDelay = 850;

    drawnCardElements.forEach((cardElement, index) => {
        window.setTimeout(() => {
            cardElement.classList.add("is-revealed");
        }, 500 + index * revealDelay);
    });

    window.setTimeout(() => {
        redrawButton.hidden = false;
    }, 500 + drawnCardElements.length * revealDelay);
}


/* CONNECT THE READING BUTTONS */

document.querySelectorAll(".tarot-spread-button").forEach(button => {
    button.addEventListener("click", () => {
        const spreadType = button.dataset.spread;

        drawTarotReading(spreadType);
    });
});

