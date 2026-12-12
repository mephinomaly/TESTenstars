
/* =========================================
   NATSUME'S TAROT DECK
   78 CARDS — UPRIGHT READINGS ONLY
========================================= */

 
/* MAJOR ARCANA — 22 CARDS */


const majorArcana = [
    {
        id: "the-fool",
        readings: {
            love: "Fufu, maybe you should say yes to that date...",
            general: "Change is scary, but don't let that stop you from trying new things.",
            career: "Looks like somethin' pretty exciting's gonna happen to ya real soon. That's only if you say yes, though.",
            past: "Perhaps you were too hasty in the beginning.",
            present: "You stand at the precipice of something new. Won't you take a look at what life has in store for you?",
            future: "Adventure is waiting for you, if you give it a chance."
        }
    },
    {
        id: "the-magician",
        readings: {
            love: "If you make the first move and throw a wink or two in there, something beautiful's gonna bloom! But, uh, just be wary of people who seem too good to be true...",
            general: "You have everything you need to shape your own future. I believe in you.",
            career: "You might get a chance to show off soon! So keep yer head up and be proud of what you can do!",
            past: "Your keen mind and wit lead you to where you are now.",
            present: "Isn't it high time you put your talents to good use?",
            future: "An opportunity to turn your ambitions into reality lies in your future. Ooo, how exciting! 🎵"
        }
    },
    {
        id: "the-high-priestess",
        readings: {
            love: "Someone's got a crush on you! Listen to your heart and she'll take you exactly where you need to be.",
            general: "Do not rush when it comes to decision making. Something important may reveal itself if given time.",
            career: "Make sure you've got all the information possible before making a decision, alright?! And keep your plans to yourself, you never know who's listenin'...",
            past: "There may have been unspoken feelings or an important truth you failed to recognise. Your intuition may have been trying to tell you something all along...",
            present: "You stand before a mystery yet to be unravelled. Look inward, my dear. The answers you seek may already reside within you.",
            future: "A revelation awaits you. Something once hidden may soon come to light, bringing with it a newfound understanding. Have patience, for all shall be revealed in due time."
        }
    },
    {
        id: "the-empress",
        readings: {
            love: "Ooh, someone's in for a little romance! This card speaks of affection, warmth and a love that has plenty of room to blossom. You may find yourself being cherished by someone special, or perhaps it's time to let someone into your heart. Don't be afraid to spoil yourself a little, either. You deserve to be adored!",
            general: "",
            career: "Looks like your hard work could finally start paying off! Keep workin' at what you're good at, but don't forget t'take care of yourself, either. You won't get anywhere if ya run yourself into the ground!",
            past: "Comfort or affection may have shaped the person you are today. Perhaps someone once gave you the love and care you needed to flourish.",
            present: "You are surrounded by opportunities for growth and happiness. Nurture the things you hold dear as even the smallest seed may blossom into something beautiful.",
            future: "A prosperous and fulfilling period awaits you, if you are patient enough."
        }
    },
    {
        id: "the-emperor",
        readings: {
            love: "Hmm, it seems someone might be looking for something a little more serious! Perhaps someone dependable is waiting to sweep you off your feet. Just be careful not to let your desire for security turn into possessiveness. After all, love should never feel like a cage!",
            general: "You may find yourself in a position where others depend on you. Have confidence in your abilities and don't shy away from responsibility. Remember, true strength means knowing when to protect those around you.",
            career: "Quit messin' around and get your act together! If you wanna get anywhere, you're gonna need a proper plan and the determination to see it through. Don't expect success to just fall into your lap!",
            past: "Past responsibilities taught you the importance of standing on your own two feet.",
            present: "It is time to take command of your circumstances. Do not allow uncertainty to dictate your actions, as a steady hand shall guide you through.",
            future: "Greater responsibility or a position of influence may await you. Through patience, discipline and determination, you shall build something that will stand the test of time."
        }
    },
    {
        id: "the-hierophant",
        readings: {
            love: "You may find yourself drawn to someone who wants something serious and long-lasting. After all, a little romance is wonderful, but having someone who shares your dreams and understands your heart? That's something truly special.",
            general: "Don't be afraid to seek advice from those you trust. You may also find yourself becoming part of something meaningful. Remember to stay true to your beliefs, even when others disagree.",
            career: "You can't expect to get anywhere if you refuse to learn from people who've been doin' this longer than you! Don't think you're too good to ask for advice, alright? But don't just blindly follow orders either, you gotta do what works for you!",
            past: "The values and lessons passed down to you have played an important role in shaping who you are today. Perhaps a teacher or someone you greatly admired once guided you along your path.",
            present: "Seek the wisdom of those who have walked this path before you. Do not let pride prevent you from accepting a helping hand.",
            future: "You may find yourself drawn towards a community or path that shares your deepest beliefs. Sometimes, the oldest traditions hold the answers we seek."
        }
    },
    {
        id: "the-lovers",
        readings: {
            love: "It seems romance might be in the air. Don't be afraid to open your heart and let yourself fall in love. Just remember, a truly wonderful romance needs more than butterflies in your stomach. Trust and a little mutual affection go a long way!",
            general: "You may soon face an important decision, so consider what truly matters to you before choosing your path. A sincere heart will rarely lead you astray.",
            career: "You're gonna find yourself working alongside someone who thinks the same as you. Just make sure you're both on the same page, alright? And if you've gotta make a decision, figure out what YOU actually want.",
            past: "A meaningful relationship or an important decision made with your heart may have shaped the path you walk today. Perhaps someone once entered your life and changed it in ways you never expected.",
            present: "Your heart stands before an important choice. Consider what you truly desire, my dear, and whether the connections you cherish reflect your deepest values. Do not mistake fleeting desire for forever.",
            future: "A meaningful connection or romantic encounter may await you. Yet remember, even fate leaves certain choices in our hands."
        }
    },
    {
        id: "the-chariot",
        readings: {
            love: "Be careful not to force a relationship or try to control the other person's feelings. But if you talk to one another honestly, that'll help a bunch.",
            general: "Take control of your circumstances rather than allowing setbacks to discourage you. You have the strength and determination to overcome challenges.",
            career: "You're making progress! But, oi, don't let this get to your head! 'Cos that'll send you straight back down to the bottom.",
            past: "You may have overcome significant obstacles through persistence.",
            present: "Conflicting priorities or emotions may be pulling you in different directions; find a way to balance them.",
            future: "You may soon find yourself moving toward a goal with renewed confidence and purpose."
        }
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


const tarotDeck = majorArcana.map(card => ({
    ...card,
    image: `../images/tarot/${card.id}.jpg`
}));

console.log("UNDEAD tarot deck loaded:", tarotDeck.length, "cards");



/* CHECK THE DECK */

console.log("Natsume's tarot deck loaded:", tarotDeck.length, "cards");



/* =========================================
   UNDEAD TAROT READING SYSTEM
========================================= */

const tarotResults = document.getElementById("tarot-results");

const readers = {
    kaoru: {
        name: "Kaoru",
        title: "Matters of the Heart",
        readingType: "love",
        introduction: "Hehe~ Leave matters of the heart to me. Let's see what the cards have to say about your love life!"
    },

    adonis: {
        name: "Adonis",
        title: "General Life",
        readingType: "general",
        introduction: "I will do my best to interpret the cards for you. I hope they can offer you some encouragement."
    },

    koga: {
        name: "Koga",
        title: "Career & Ambitions",
        readingType: "career",
        introduction: "OI! Let's see what these cards have to say about your future. Don't expect me to sugarcoat anything!"
    },

    rei: {
        name: "Rei",
        title: "Past, Present & Future",
        readingType: "timeline",
        positions: ["Your Past", "Your Present", "Your Future"],
        introduction: "Fufufu... Let us take a little journey through time, shall we? The cards may reveal more than you expect."
    }
};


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

function createTarotCard(card, position, readingType) {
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
    backText.textContent = "THE UNDEAD DECK";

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

    // Character interpretation

    const reading = document.createElement("div");
    reading.className = "tarot-card-reading";

    const cardName = document.createElement("h3");
    cardName.textContent = card.id
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    const interpretationHeading = document.createElement("h4");
    interpretationHeading.textContent = "Their Interpretation";

    const interpretation = document.createElement("p");
    interpretation.className = "tarot-character-comment";

    const characterMessage = card.readings?.[readingType];

    interpretation.textContent = characterMessage ||
        "This card's message is still being prepared. Perhaps the stars have decided to keep this one a secret for now...";

    reading.append(
        cardName,
        interpretationHeading,
        interpretation
    );

    article.append(positionLabel, cardStage, reading);

    return article;
}


/* DISPLAY A READING */

function drawTarotReading(readerId) {
    const reader = readers[readerId];

    if (!reader || !tarotResults || !tarotDeck.length) {
        return;
    }

    currentReader = readerId;

    const cardCount = readerId === "rei" ? 3 : 1;
    const cards = drawRandomCards(cardCount);

    tarotResults.replaceChildren();

    const heading = document.createElement("h2");
    heading.className = "tarot-result-title";
    heading.textContent = `${reader.name} — ${reader.title}`;

    const introduction = document.createElement("p");
    introduction.className = "tarot-result-introduction";
    introduction.textContent = reader.introduction;

    const cardContainer = document.createElement("div");
    cardContainer.className = "tarot-drawn-cards";

    const positions = readerId === "rei"
        ? reader.positions
        : ["Your Card"];

    const readingType = readerId === "rei"
        ? ["past", "present", "future"]
        : [reader.readingType];

    const drawnCardElements = cards.map((card, index) => {
        const cardElement = createTarotCard(
            card,
            positions[index],
            readingType[index]
        );

        cardContainer.appendChild(cardElement);

        return cardElement;
    });

    const redrawButton = document.createElement("button");
    redrawButton.type = "button";
    redrawButton.className = "tarot-redraw-button";
    redrawButton.textContent = "✧ Ask Again ✧";
    redrawButton.hidden = true;

    redrawButton.addEventListener("click", () => {
        drawTarotReading(currentReader);
    });

    tarotResults.append(
        heading,
        introduction,
        cardContainer,
        redrawButton
    );

    // Reveal cards one by one.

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


/* CONNECT THE FOUR UNDEAD READERS */

let currentReader = null;

document.querySelectorAll(".tarot-spread-button").forEach(button => {
    button.addEventListener("click", () => {
        drawTarotReading(button.dataset.reader);
    });
});
