/* =====================================================
SPYWITHTHELITTLEEYE
Main JavaScript
===================================================== */
// SPYWITHTHELITTLEEYE
// Interactive website functionality

const games = {
"other-woman": {
    name: "The Other Woman",
    description: "After eleven years of marriage, Amara begins questioning everything she thought she knew about her husband Jordan. What starts as a seemingly innocent discovery unfolds into a tangled investigation of hidden messages, unexplained encounters, and carefully buried secrets.",
    clue: "You are the investigator for this case. Use the evidence given to you to find out what is truly happening.",
    hints: {
        easy: "Follow the evidence and question the people closest to Amara.",
        medium: "Find out who the mystery person is.",
        hard: "Get to the bottom of what actually took place."
    }
},

"family-business": {
name: "The Family Business",
description: "A family gathers after the reading of a will. One document appears to be missing, and everyone has a different explanation.",
clue: "The family lawyer confirms that a revised will was signed three days before the family gathering.",
hints: {
easy: "Find out who knew about the revised will.",
medium: "Compare the signing date with the dates of the family members' statements.",
hard: "The person who benefits most from the revision is not automatically responsible."
}
},

"everybody-knows": {
name: "Everybody Knows",
description: "A private group conversation has been leaked. Five friends deny sharing it. Someone is lying.",
clue: "The screenshot contains a message timestamp that does not match the timeline provided by the group.",
hints: {
easy: "Look carefully at the screenshot timestamp.",
medium: "Compare the screenshot with everyone's account of when they left the group.",
hard: "Consider whether the screenshot could have been edited before it was shared."
}
},

"gone-without-trace": {
name: "Gone Without a Trace",
description: "A person disappears after attending an evening event. Your job is to reconstruct the final known timeline.",
clue: "A witness remembers seeing the missing person leave at 9:15 PM. A receipt places them somewhere else at 9:27 PM.",
hints: {
easy: "Start with the two known times.",
medium: "Determine how far apart the two locations are.",
hard: "Do not assume the witness saw the person leave alone."
}
},

"digital-dirt": {
name: "Digital Dirt",
description: "An anonymous account has been posting private information about a fictional group. Investigate the digital trail.",
clue: "The anonymous account published information that was only shared in a private online conversation.",
hints: {
easy: "Identify everyone who had access to the private conversation.",
medium: "Check when the information was originally shared.",
hard: "Access to information does not prove who published it."
}
}
};

// CATEGORY FILTERS

const filterButtons = document.querySelectorAll(".filter-button");
const gameCards = document.querySelectorAll(".game-card");

filterButtons.forEach(button => {
button.addEventListener("click", () => {
const selectedCategory = button.dataset.filter;

filterButtons.forEach(item => item.classList.remove("active"));
button.classList.add("active");

gameCards.forEach(card => {
const category = card.dataset.category;

if (
selectedCategory === "all" ||
category === selectedCategory
) {
card.classList.remove("hidden");
} else {
card.classList.add("hidden");
}
});
});
});

// GAME MODAL

const modal = document.getElementById("game-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalClue = document.getElementById("modal-clue");
const modalCase = document.getElementById("modal-case");
const extraClue = document.getElementById("extra-clue");
const startInvestigationLink = document.getElementById("start-investigation");

let currentGame = null;
let previouslyFocusedElement = null;

document.querySelectorAll(".play-game").forEach(button => {
button.addEventListener("click", () => {
const gameID = button.dataset.game;
currentGame = games[gameID];

if (!currentGame) return;

modalTitle.textContent = currentGame.name;
modalDescription.textContent = currentGame.description;
modalClue.textContent = currentGame.clue;
modalCase.textContent = "CONFIDENTIAL CASE FILE";
startInvestigationLink.hidden = gameID !== "other-woman";

extraClue.textContent = "";
previouslyFocusedElement = button;
modal.classList.add("open");
modal.setAttribute("aria-hidden", "false");
document.body.classList.add("modal-open");
closeModalButton?.focus();
});
});

// CLOSE MODAL

function closeModal() {
modal.classList.remove("open");
modal.setAttribute("aria-hidden", "true");
document.body.classList.remove("modal-open");
if (previouslyFocusedElement) {
previouslyFocusedElement.focus();
previouslyFocusedElement = null;
}
}

const closeModalButton = document.querySelector(".close-modal");
if (closeModalButton) {
closeModalButton.addEventListener("click", closeModal);
}

if (modal) {
modal.addEventListener("click", event => {
if (event.target === modal) {
closeModal();
}
});
}

document.addEventListener("keydown", event => {
if (event.key === "Escape") {
closeModal();
}
});

// CLUE DIFFICULTY

const difficultySelect = document.getElementById("difficulty");
const revealClueButton = document.getElementById("reveal-clue");

if (revealClueButton && difficultySelect && extraClue) {
revealClueButton.addEventListener("click", () => {
if (!currentGame) return;

const difficulty = difficultySelect.value;
const hint = currentGame.hints?.[difficulty];

extraClue.textContent = hint || "No additional clue is available.";
});
}