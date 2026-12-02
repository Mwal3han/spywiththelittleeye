/* =====================================================
SPY WITH THE LITTLE EYE
CASE: THE OTHER WOMAN
Interactive Mystery Investigation
===================================================== */

const caseData = {
title: "The Other Woman",
subtitle: "Every Marriage Has Secrets, Not every Secret is an Affair",

introduction: `
Amara never thought she would find herself investigating her own marriage. But lately, Jordan has been acting differently.

The late nights. The unexplained expenses. The sudden need for privacy. And then, the photograph.

A photograph of Jordan standing beside a woman Amara has never seen before. It was tucked inside his jacket, folded carefully as if someone wanted it kept hidden.

Amara does not know who she is. Amara does not know what she wants. And Amara does not know how long Jordan has been keeping secrets. Amara only knows that she needs to find out the truth. It's your job to Investigate the situation, gather evidence, and determine whether Jordan is being unfaithful or if there is another explanation for his behavior.
`,
suspects: [
{
name: "Jordan",
role: "Husband",
description: `
Amara's husband of eleven years.

Recently secretive, increasingly difficult to reach,
and strangely defensive whenever Miami is mentioned.

He insists there is nothing wrong with their marriage.
`,
motive: "He has the most to lose if the truth comes out.",
status: "Primary person of interest"
},
{
name: "The Woman in the Photo",
role: "Unknown Connection",
description: `
An unidentified woman photographed with Jordan outside
a Miami hotel.

Her relationship with Jordan remains unknown.

The photograph suggests that their connection began
before Amara ever discovered it.
`,
motive: "Her connection to Jordan has not been established.",
status: "Identity unknown"
},
{
name: "Danielle",
role: "Jordan's Longtime Friend",
description: `
Danielle has known Jordan for years.

She appears uncomfortable whenever his recent travels
are discussed.

Her reaction to the photograph raises more questions
than answers.
`,
motive: `She may know more about Jordan's whereabouts than
she is willing to admit.`,
status: "Potential witness"
},
{
name: "Marcus",
role: "Business Associate",
description: `
Marcus works closely with Jordan and has access to
company travel records and expenses.

He may be able to explain how Jordan paid for his
mysterious trip to Miami.
`,
motive: "He may have helped conceal business expenses.",
status: "Potential witness"
}
],

chapters: [
{
title: "The Photograph",
date: "Thursday",
time: "8:42 PM",
location: "Master Bedroom",

story: `
The house is quiet.

Amara is putting away laundry when she notices a small
envelope tucked beneath a stack of papers on Jordan's
side of the dresser.

Inside is a photograph.

Jordan is standing outside a hotel in Miami. His arm
rests casually around a woman whose face Amara does
not recognize.

The photograph looks recent.

Amara turns it over.

Written in dark ink are the words:

"Same time next month. Don't be late."

Her stomach drops.

Jordan had told her that his Miami business trip
had been canceled.

She looks at the photograph again. The date printed
in the corner confirms it was taken during the exact
week he claimed to be working from home.

This is not a misunderstanding.

Someone has been lying.
`,

question: "What should Amara investigate first?",

choices: [
{
text: "Examine the photograph for details.",
result: `
Amara studies the photograph more carefully.

The hotel sign is visible in the background.
The date matches the week Jordan claimed to
be home.

Most importantly, the handwritten message
suggests this was not a one-time meeting.

Someone is expecting Jordan to return.
`,
evidence: "The Photograph"
},
{
text: "Confront Jordan immediately.",
result: `
Amara considers confronting him, but stops.

She has a photograph and a suspicion.
She does not yet have the full story.

If Jordan is hiding something, confronting
him now could give him time to destroy
whatever evidence remains.

For now, she decides to investigate quietly.
`,
evidence: "Jordan's Inconsistent Explanation"
},
{
text: "Search for records of the Miami trip.",
result: `
Amara remembers that Jordan mentioned
canceling a business trip.

If the trip really happened, there should
be some kind of record.

Flights, hotel reservations, or expenses
could help establish where he went.
`,
evidence: "The Canceled Miami Trip"
}
],

evidence: [
"The Photograph",
"The handwritten message: Same time next month. Don't be late.",
"The date contradicting Jordan's explanation"
]
},

{
title: "The Missing Trip",
date: "Friday",
time: "9:15 AM",
location: "Home Office",

story: `
The following morning, Amara enters the home office.

Jordan has already left for work.

She remembers that their shared calendar once
contained his business travel arrangements.

She opens it.

The calendar shows a Pittsburgh business trip.

But an old airline confirmation sitting in the
email account tells a different story.

The reservation lists a flight to Miami.

Departure: Tuesday.

Return: Thursday.

The dates match the photograph.

Jordan had told Amara that he worked from home
those three days.

Yet the records suggest he was hundreds of miles away.

Someone deliberately changed the story.
`,

question: "Which record should Amara preserve?",

choices: [
{
text: "Save the airline confirmation.",
result: `
Amara saves a copy of the airline confirmation.

It establishes that Jordan had a flight
booked to Miami during the week he claimed
to be home.

The reservation gives her something
concrete to compare against the photograph.
`,
evidence: "Miami Airline Confirmation"
},
{
text: "Compare the shared calendar with the flight.",
result: `
The two records do not match.

The calendar lists Pittsburgh, but the
airline confirmation lists Miami.

The contradiction is too specific to ignore.

Someone changed the travel details.
`,
evidence: "Conflicting Travel Records"
},
{
text: "Check whether the flight was canceled.",
result: `
Amara reviews the booking details.

The reservation was not canceled when
Jordan claimed the trip had been called off.

The dates align with the photograph.

His explanation is becoming harder to believe.
`,
evidence: "Uncanceled Flight Reservation"
}
],

evidence: [
"Miami Airline Confirmation",
"Conflicting Travel Records",
"Tuesday-to-Thursday travel dates"
]
},

{
title: "The Hotel Receipt",
date: "Friday",
time: "11:38 AM",
location: "Home Office",

story: `
Amara continues looking through the travel records.

An email receipt catches her attention.

It is from a hotel in Miami.

The reservation lists two guests and a three-night stay.

The payment was made through a business account
associated with Jordan.

The reservation date is particularly interesting.

It was made two months before Jordan supposedly
canceled the trip.

Amara checks the dates again.

The hotel stay overlaps with the airline confirmation
and the date printed on the photograph.

This was planned well in advance.

But why were there two guests?
`,

question: "What detail matters most?",

choices: [
{
text: "The reservation lists two guests.",
result: `
Amara focuses on the guest count.

Jordan did not simply travel to Miami alone.

The reservation was made for two people.

She still does not know who the second guest
was, but the photograph may hold the answer.
`,
evidence: "Two-Guest Hotel Reservation"
},
{
text: "The reservation was made two months earlier.",
result: `
The booking date changes everything.

Jordan did not make a last-minute decision
to travel.

The trip was planned well before he told
Amara it had been canceled.
`,
evidence: "Advance Hotel Booking"
},
{
text: "The hotel was paid through a business account.",
result: `
Amara notices the payment source.

The hotel was charged to a business account.

If Jordan used company money for a personal
reason, someone at work may know about it.
`,
evidence: "Business Account Payment"
}
],

evidence: [
"Two-Guest Hotel Reservation",
"Three-night Miami stay",
"Advance Hotel Booking",
"Business Account Payment"
]
},

{
title: "Danielle's Story",
date: "Friday",
time: "2:20 PM",
location: "Coffee Shop",

story: `
Amara decides to speak with Danielle.

They meet at a coffee shop.

At first, the conversation is ordinary.

Amara casually mentions Jordan's recent business
schedule and asks whether Danielle has seen him lately.

Danielle says she has not.

Amara then mentions Miami.

Danielle pauses.

Amara places the photograph on the table.

Danielle's expression changes immediately.

She recognizes something.

"I thought he had already told you," Danielle says.

Amara asks what she means.

Danielle looks away.

"I shouldn't have said anything."

She gathers her things and leaves.

Amara is left sitting with a photograph and a
sentence that makes no sense.

What exactly was Jordan supposed to have told her?
`,

question: "How should Amara respond to Danielle?",

choices: [
{
text: "Ask what Jordan was supposed to have told her.",
result: `
Danielle hesitates.

She says the situation is more complicated
than Amara realizes.

But she refuses to explain further.

Her reaction confirms that she knows something
about the Miami trip.
`,
evidence: "Danielle's Suspicious Reaction"
},
{
text: "Ask whether she knew about the woman.",
result: `
Danielle avoids the question.

She says she knows nothing about an affair.

Amara notices that Danielle is quick to deny
something Amara has not actually accused
Jordan of.

The conversation ends awkwardly.
`,
evidence: "Danielle's Unprompted Denial"
},
{
text: "Let Danielle leave and investigate further.",
result: `
Amara decides not to push.

Danielle has already revealed more through
her reaction than she intended.

There is clearly something she is afraid
to discuss.
`,
evidence: "Danielle's Refusal to Explain"
}
],

evidence: [
"Danielle's Suspicious Reaction",
"The statement: I thought he had already told you.",
"Danielle's refusal to explain"
]
},

{
title: "The Phone Call",
date: "Saturday",
time: "7:06 PM",
location: "Living Room",

story: `
Saturday evening.

Jordan is home.

He is sitting in the living room when his phone
lights up on the coffee table.

Amara catches a glimpse of the message.

The sender is an unknown number.

The message reads:

"We need to talk about what happened in Miami.
I can't keep covering for you."

Before Amara can read anything else, Jordan
grabs the phone.

His expression changes.

He tells Amara it is work-related.

A moment later, he walks into another room
and makes a phone call.

Amara hears him say:

"You said this wouldn't come back on us."

Then the door closes.
`,

question: "What should Amara pay attention to?",

choices: [
{
text: "The message mentions covering for Jordan.",
result: `
Amara remembers the exact wording.

Someone has been helping Jordan conceal
something connected to Miami.

This may involve more than one person.
`,
evidence: "Unknown Number's Message"
},
{
text: "Jordan immediately hid his phone.",
result: `
Jordan's reaction was immediate.

He did not ask what Amara saw.
He did not offer an explanation.

He simply took the phone and walked away.

His behavior suggests he knows the message
would raise serious questions.
`,
evidence: "Jordan's Phone Behavior"
},
{
text: "Listen carefully to what Jordan says.",
result: `
Amara hears Jordan say:

"You said this wouldn't come back on us."

The words suggest that another person
is involved.

Jordan is not handling this alone.
`,
evidence: "Jordan's Private Phone Conversation"
}
],

evidence: [
"Unknown Number's Message",
"Jordan's Phone Behavior",
"The phrase: You said this wouldn't come back on us."
]
},

{
title: "The Financial Trail",
date: "Sunday",
time: "10:30 AM",
location: "Kitchen",

story: `
By Sunday morning, Amara has a growing collection
of unanswered questions.

She returns to the financial records.

A transfer catches her attention.

An unfamiliar account was used to pay a private
event company in Miami.

The payment date matches the week of Jordan's trip.

The amount is significant.

Amara compares the transaction with the hotel
reservation and airline confirmation.

The dates line up.

Whatever happened in Miami required planning
and money.

And someone may have helped pay for it.
`,

question: "Which financial detail should Amara trace?",

choices: [
{
text: "The unfamiliar account transfer.",
result: `
Amara records the account details.

The transfer appears connected to the
Miami expenses.

She now has a financial trail that may
connect Jordan to someone else.
`,
evidence: "Unfamiliar Account Transfer"
},
{
text: "The private event company payment.",
result: `
The company specializes in private events.

The payment date matches the Miami trip.

Amara cannot yet determine what the event
was for, but the expense was not listed
as an ordinary hotel charge.
`,
evidence: "Miami Private Event Payment"
},
{
text: "Compare the payment dates with the hotel.",
result: `
The dates overlap.

The hotel, flight, and event payment
all point to the same trip.

Amara is no longer looking at isolated
coincidences.

She is looking at a coordinated plan.
`,
evidence: "Matching Miami Expense Dates"
}
],

evidence: [
"Unfamiliar Account Transfer",
"Miami Private Event Payment",
"Matching Miami Expense Dates"
]
},

{
title: "Marcus Breaks His Silence",
date: "Monday",
time: "1:45 PM",
location: "Marcus's Office",

story: `
Amara decides it is time to speak with Marcus.

He works closely with Jordan and has access to
the company's travel and expense records.

At first, Marcus insists that everything was
handled properly.

Amara mentions the Miami hotel and the payment
made through the business account.

Marcus becomes uncomfortable.

Eventually, he admits that he approved expenses
under a category labeled client entertainment.

Jordan had specifically asked him to keep the
Miami trip off the public travel calendar.

Marcus says he thought Jordan was arranging
a surprise for Amara.

But when Amara asks why Jordan needed a second
hotel guest, Marcus has no answer.

He looks down at his desk.

"I didn't know what was really happening."
`,

question: "What should Amara ask Marcus?",

choices: [
{
text: "Why did Jordan ask him to hide the trip?",
result: `
Marcus explains that Jordan said the trip
was private and should not appear on the
regular company calendar.

Marcus admits he agreed without asking
enough questions.

He now realizes that the request was
suspicious.
`,
evidence: "Hidden Company Travel"
},
{
text: "Who authorized the Miami expenses?",
result: `
Marcus confirms that he approved the
expenses under client entertainment.

The records show that the charges were
connected to Jordan's trip.

Marcus may have helped conceal the
financial trail.
`,
evidence: "Marcus's Expense Approval"
},
{
text: "Did he know about the woman in the photo?",
result: `
Marcus says he never met the woman.

He claims Jordan told him the trip was
connected to a surprise for Amara.

Marcus admits he never questioned the
explanation.
`,
evidence: "Marcus's Explanation"
}
],

evidence: [
"Hidden Company Travel",
"Marcus's Expense Approval",
"Client Entertainment Expense Records"
]
},

{
title: "The Second Photograph",
date: "Tuesday",
time: "6:18 PM",
location: "Family Storage Room",

story: `
Tuesday evening.

Amara is searching through an old storage room
when she finds another envelope.

Inside is a second photograph.

This time, the woman is standing outside a building
called Harbor House.

Amara recognizes the name.

Harbor House is a private family support center
in Miami.

The photograph is dated shortly after the first
trip.

On the back is another handwritten message:

"The truth can't stay hidden forever."

Amara turns the photograph over again.

The woman is not posing with Jordan this time.

She is standing alone, holding a folder.

Amara begins to wonder whether she has misunderstood
the entire situation.

But why would Jordan hide a connection to a
family support center?
`,

question: "What is the most important new lead?",

choices: [
{
text: "Investigate Harbor House.",
result: `
Amara searches the name.

Harbor House is associated with private
family matters and confidential support.

The discovery suggests that the woman
may be connected to something personal
rather than a romantic relationship.
`,
evidence: "Harbor House Photograph"
},
{
text: "Compare both photographs.",
result: `
Amara places the photographs side by side.

The first shows Jordan with the woman.
The second shows the woman outside Harbor House.

The two images suggest a connection
that extends beyond one hotel visit.
`,
evidence: "Photograph Timeline"
},
{
text: "Examine the handwritten message.",
result: `
The message feels deliberate.

"The truth can't stay hidden forever."

Someone knows that Jordan has concealed
something important.

And they may be running out of patience.
`,
evidence: "Second Handwritten Message"
}
],

evidence: [
"Harbor House Photograph",
"Photograph Timeline",
"Second Handwritten Message"
]
},

{
title: "The Final Conversation",
date: "Wednesday",
time: "9:00 PM",
location: "Dining Room",

story: `
Wednesday night.

Amara has spent days collecting photographs,
travel records, receipts, and financial documents.

There is nowhere left for Jordan to hide.

She places everything on the dining room table.

The photograph.

The hotel receipt.

The airline confirmation.

The financial records.

Jordan looks at the evidence and finally sits down.

He admits that the Miami trip was planned.

He admits that Danielle knew more than she said.

He admits that Marcus helped keep the expenses
off the regular company records.

But Jordan insists that the woman in the photo
was not his mistress.

Amara asks him what he has been hiding.

Jordan reaches into his jacket and places a
sealed envelope on the table.

"You deserve to know the whole truth," he says.

"But I was trying to find the right time to tell you."
`,

question: "Should Amara open the envelope?",

choices: [
{
text: "Open the envelope immediately.",
result: `
Amara takes the envelope.

For eleven years, she believed she knew
the man sitting across from her.

Now she is about to discover what he
has been hiding.

She opens it.
`,
evidence: "Jordan's Sealed Envelope"
},
{
text: "Demand an explanation before opening it.",
result: `
Amara asks Jordan to explain everything.

Jordan admits that the truth involves
a private family matter.

He says he was afraid of how Amara
would react.

But fear does not excuse the lies.
`,
evidence: "Jordan's Admission"
},
{
text: "Ask why Danielle and Marcus were involved.",
result: `
Jordan explains that Danielle knew
about the family situation.

Marcus became involved because of the
expenses connected to the Miami trip.

Both helped him keep the situation
hidden from Amara.

Jordan still has to explain why.
`,
evidence: "Danielle and Marcus's Involvement"
}
],

evidence: [
"Jordan's Sealed Envelope",
"Jordan's Admission",
"Danielle's Involvement",
"Marcus's Involvement"
]
},

{
title: "What Was Really Happening",
date: "Wednesday",
time: "9:24 PM",
location: "Dining Room",

story: `
Amara opens the envelope.

Inside are legal documents, a handwritten letter,
and a family photograph.

The documents reveal that the woman in the photo
is connected to a private family matter Jordan
had been handling in Miami.

The trip was not what Amara initially believed.

There was no confirmed affair.

But that does not mean Jordan was innocent.

He had lied about his whereabouts.

He had hidden hotel reservations.

He had used company funds in ways he could
not properly explain.

Danielle knew about the situation and helped
keep it from Amara.

Marcus approved expenses without knowing
the full truth.

And the note from the first photograph?

"Same time next month. Don't be late."

It referred to another scheduled meeting
in Miami.

Jordan had planned to return.

The woman in the photograph was not simply
a stranger.

She was part of a truth that Jordan believed
he could keep hidden.

Amara looks at the documents again.

The mystery has been solved.

But the marriage is no longer the same.

The question is no longer who the other woman is.

The question is whether Jordan can ever be trusted
again.
`,

evidence: [
"Legal Documents",
"Jordan's Letter",
"Family Photograph",
"Explanation of the Miami Trip",
"Evidence of Misused Company Funds",
"The Planned Return to Miami"
]
}
]
};


/* =====================================================
GAME STATE
===================================================== */

let currentChapter = 0;
let selectedChoices = {};
let discoveredEvidence = [];
let investigationStarted = false;

let currentView = "introduction";
let previousView = "chapter";

const gameRoot = document.getElementById("game-container");


/* =====================================================
HELPER FUNCTIONS
===================================================== */

function escapeHTML(text) {
return String(text).replace(/[&<>"']/g, function (character) {
const entities = {
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;",
"'": "&#039;"
};

return entities[character];
});
}


function formatText(text) {
return text
.trim()
.split(/\n\s*\n/)
.map(paragraph => {
return `<p>${escapeHTML(paragraph.trim()).replace(/\n/g, "<br>")}</p>`;
})
.join("");
}


function addEvidence(items) {
items.forEach(item => {
if (!discoveredEvidence.includes(item)) {
discoveredEvidence.push(item);
}
});
}


function updateProgress() {
const progress = ((currentChapter + 1) / caseData.chapters.length) * 100;
const progressBar = document.getElementById("progress-bar");

if (progressBar) {
progressBar.style.width = `${progress}%`;
}
}


function getChapterEvidence() {
const evidence = [];

caseData.chapters.forEach((chapter, index) => {
if (index <= currentChapter) {
chapter.evidence.forEach(item => {
if (!evidence.includes(item)) {
evidence.push(item);
}
});
}
});

return evidence;
}


/* =====================================================
INTRODUCTION
===================================================== */

function renderIntroduction() {
currentView = "introduction";

gameRoot.innerHTML = `
<div class="investigation-screen">

<div class="case-label">CASE FILE NO. 001</div>

<h2>${caseData.title}</h2>

<p class="story-subtitle">
${caseData.subtitle}
</p>

<div class="story-box">
${formatText(caseData.introduction)}
</div>

<div class="warning-box">
<strong>YOUR OBJECTIVE</strong>

<p>
Examine the evidence, question the people involved,
and uncover the truth behind Jordan's mysterious
Miami trip.
</p>
</div>

<button class="primary-button" data-action="start">
Begin Investigation →
</button>

</div>
`;
}


/* =====================================================
START INVESTIGATION
===================================================== */

function startInvestigation() {
investigationStarted = true;
currentChapter = 0;
selectedChoices = {};
discoveredEvidence = [];

renderChapter();
}


/* =====================================================
CHAPTER RENDERING
===================================================== */

function renderChapter() {
currentView = "chapter";

const chapter = caseData.chapters[currentChapter];
const savedChoice = selectedChoices[currentChapter];

addEvidence(chapter.evidence);

const progress = ((currentChapter + 1) / caseData.chapters.length) * 100;

let choicesHTML = "";

if (chapter.choices) {
choicesHTML = `
<div class="decision-box">

<h3>${chapter.question}</h3>

<div class="choice-options">

${chapter.choices.map((choice, index) => `
<button
class="choice-button ${savedChoice === index ? "selected-choice" : ""}"
data-action="choose"
data-choice="${index}"
>
${escapeHTML(choice.text)}
</button>
`).join("")}

</div>

</div>
`;
}

let resultHTML = "";

if (savedChoice !== undefined && chapter.choices) {
resultHTML = `
<div class="result-box">
<h3>Amara's Findings</h3>

${formatText(chapter.choices[savedChoice].result)}

<p class="evidence-found">
<strong>Evidence recorded:</strong>
${escapeHTML(chapter.choices[savedChoice].evidence)}
</p>
</div>
`;
}

gameRoot.innerHTML = `
<div class="investigation-screen">

<div class="progress-container">
<div class="progress-label">
<span>INVESTIGATION PROGRESS</span>
<span>${currentChapter + 1} / ${caseData.chapters.length}</span>
</div>

<div class="progress-track">
<div
class="progress-bar"
id="progress-bar"
style="width: ${progress}%"
></div>
</div>
</div>

<div class="chapter-information">

<p class="case-label">
CHAPTER ${String(currentChapter + 1).padStart(2, "0")}
</p>

<h2>${chapter.title}</h2>

<div class="chapter-details">
<span>${chapter.date}</span>
<span>${chapter.time}</span>
<span>${chapter.location}</span>
</div>

</div>

<div class="story-box">
${formatText(chapter.story)}
</div>

${choicesHTML}

${resultHTML}

<div class="chapter-controls">

<button
class="secondary-button"
data-action="back"
${currentChapter === 0 ? "disabled" : ""}
>
← Previous Chapter
</button>

${
chapter.choices
? `
<button
class="primary-button"
data-action="next"
${savedChoice === undefined ? "disabled" : ""}
>
${currentChapter === caseData.chapters.length - 1
? "Reveal the Truth →"
: "Continue Investigation →"}
</button>
`
: `
<button
class="primary-button"
data-action="next"
>
Reveal the Truth →
</button>
`
}

</div>

</div>
`;

updateProgress();
}


/* =====================================================
PLAYER CHOICES
===================================================== */

function chooseOption(choiceIndex) {
const chapter = caseData.chapters[currentChapter];

if (!chapter.choices || !chapter.choices[choiceIndex]) {
return;
}

selectedChoices[currentChapter] = choiceIndex;

addEvidence([
chapter.choices[choiceIndex].evidence
]);

renderChapter();
}


/* =====================================================
NEXT CHAPTER
===================================================== */

function nextChapter() {
const chapter = caseData.chapters[currentChapter];

if (chapter.choices && selectedChoices[currentChapter] === undefined) {
return;
}

if (currentChapter < caseData.chapters.length - 1) {
currentChapter++;
renderChapter();
} else {
renderEnding();
}
}


/* =====================================================
BACK NAVIGATION
===================================================== */

function goBack() {
if (currentView === "introduction") {
return;
}

if (currentView === "ending") {
currentChapter = caseData.chapters.length - 1;
renderChapter();
return;
}

if (currentView === "suspects" || currentView === "evidence") {
returnToPreviousScreen();
return;
}

if (currentChapter > 0) {
currentChapter--;
renderChapter();
} else {
renderIntroduction();
}
}


/* =====================================================
SUSPECT REVIEW
===================================================== */

function reviewSuspects() {
previousView = currentView;
currentView = "suspects";

gameRoot.innerHTML = `
<div class="investigation-screen">

<p class="case-label">INVESTIGATION FILE</p>

<h2>Suspect Board</h2>

<p class="story-subtitle">
Review the individuals connected to the case.
</p>

<div class="suspect-grid">

${caseData.suspects.map((suspect, index) => `
<div class="suspect-card">

<span class="suspect-number">
SUSPECT ${String(index + 1).padStart(2, "0")}
</span>

<h3>${escapeHTML(suspect.name)}</h3>

<p class="suspect-role">
${escapeHTML(suspect.role)}
</p>

${formatText(suspect.description)}

<p>
<strong>Possible connection:</strong>
${escapeHTML(suspect.motive)}
</p>

<span class="suspect-status">
${escapeHTML(suspect.status)}
</span>

</div>
`).join("")}

</div>

<button class="primary-button" data-action="return">
← Return to Investigation
</button>

</div>
`;
}


/* =====================================================
EVIDENCE LOCKER
===================================================== */

function reviewEvidence() {
previousView = currentView;
currentView = "evidence";

const evidence = getChapterEvidence();

const evidenceHTML = evidence.length
? evidence.map((item, index) => `
<div class="evidence-card">

<span class="evidence-number">
EVIDENCE ${String(index + 1).padStart(2, "0")}
</span>

<h3>${escapeHTML(item)}</h3>

<p>
This item has been recorded in Amara's
investigation file.
</p>

</div>
`).join("")
: `
<p>
No evidence has been collected yet.
Begin the investigation to uncover clues.
</p>
`;

gameRoot.innerHTML = `
<div class="investigation-screen">

<p class="case-label">CASE FILE NO. 001</p>

<h2>Evidence Locker</h2>

<p class="story-subtitle">
Every clue matters. Review the evidence
Amara has uncovered so far.
</p>

<div class="evidence-grid">
${evidenceHTML}
</div>

<button class="primary-button" data-action="return">
← Return to Investigation
</button>

</div>
`;
}


/* =====================================================
RETURN FROM REVIEW SCREENS
===================================================== */

function returnToPreviousScreen() {
if (previousView === "introduction") {
renderIntroduction();
} else if (previousView === "ending") {
renderEnding();
} else {
renderChapter();
}
}


/* =====================================================
FINAL REVEAL
===================================================== */

function renderEnding() {
currentView = "ending";

gameRoot.innerHTML = `
<div class="investigation-screen ending-screen">

<p class="case-label">CASE FILE NO. 001</p>

<h2>Case Closed</h2>

<p class="story-subtitle">
The truth was never what it appeared to be.
</p>

<div class="story-box">
${formatText(caseData.chapters[9].story)}
</div>

<div class="result-box">

<h3>Investigation Summary</h3>

<p>
<strong>Case:</strong> The Other Woman
</p>

<p>
<strong>Lead Investigator:</strong> Amara
</p>

<p>
<strong>Primary Person of Interest:</strong> Jordan
</p>

<p>
<strong>Evidence Collected:</strong>
${getChapterEvidence().length} items
</p>

<p>
<strong>Outcome:</strong>
The Miami trip and hidden family matter
have been uncovered.
</p>

</div>

<div class="chapter-controls">

<button class="secondary-button" data-action="back">
← Review Final Chapter
</button>

<button class="primary-button" data-action="restart">
Investigate Again
</button>

</div>

</div>
`;
}


/* =====================================================
RESTART INVESTIGATION
===================================================== */

function restartInvestigation() {
currentChapter = 0;
selectedChoices = {};
discoveredEvidence = [];
investigationStarted = false;

renderIntroduction();
}


/* =====================================================
BUTTON EVENT HANDLING
===================================================== */

function handleGameClick(event) {
const button = event.target.closest("[data-action]");

if (!button || (!gameRoot.contains(button) && !button.closest(".game-navigation"))) {
return;
}

const action = button.dataset.action;

switch (action) {
case "start":
startInvestigation();
break;

case "choose":
chooseOption(Number(button.dataset.choice));
break;

case "next":
nextChapter();
break;

case "back":
goBack();
break;

case "return":
returnToPreviousScreen();
break;

case "restart":
restartInvestigation();
break;

case "suspects":
reviewSuspects();
break;

case "evidence":
reviewEvidence();
break;
}
}


/* =====================================================
GLOBAL NAVIGATION BUTTONS
These connect to buttons in other-woman.html.
===================================================== */

window.startInvestigation = startInvestigation;
window.goBack = goBack;
window.reviewSuspects = reviewSuspects;
window.reviewEvidence = reviewEvidence;
window.nextChapter = nextChapter;
window.restartInvestigation = restartInvestigation;


/* =====================================================
INITIALIZE GAME
===================================================== */

function initializeOtherWoman() {
if (!gameRoot) {
console.error(
'The Other Woman could not start: #game-container was not found.'
);
return;
}

document.removeEventListener("click", handleGameClick);
document.addEventListener("click", handleGameClick);

renderIntroduction();
}


if (document.readyState === "loading") {
document.addEventListener(
"DOMContentLoaded",
initializeOtherWoman
);
} else {
initializeOtherWoman();
}