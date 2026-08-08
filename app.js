const TRAITS = {
  make: {
    label: "Make",
    blurb: "You stabilize when your hands are busy and something real gets finished.",
  },
  mind: {
    label: "Mind",
    blurb: "Your head wants a puzzle — learning, fixing systems, figuring things out.",
  },
  care: {
    label: "Care",
    blurb: "You’ve been through hell, and something in you wants that to count for someone else.",
  },
  move: {
    label: "Move",
    blurb: "Sitting still with your thoughts is hard — your body needs a job too.",
  },
  stage: {
    label: "Express",
    blurb: "You need an outlet that isn’t numbing — a way to say what happened and who you’re becoming.",
  },
  order: {
    label: "Order",
    blurb: "Chaos nearly killed you. Structure, routine, and clear next steps feel like safety.",
  },
};

const QUESTIONS = [
  {
    text: "On a hard day in recovery, what kind of tired would feel earned — not empty?",
    options: [
      { label: "Hands dirty, something finished in front of me", scores: { make: 2, move: 1 } },
      { label: "Brain used up from learning or solving something", scores: { mind: 2 } },
      { label: "Spent from showing up for another person", scores: { care: 2 } },
      { label: "Body spent after moving, training, or being outside", scores: { move: 2, stage: 1 } },
    ],
  },
  {
    text: "Empty time is dangerous. What would you rather fill it with?",
    options: [
      { label: "Building, cooking, fixing, or making something", scores: { make: 2 } },
      { label: "A walk, gym, ride, hike, or any physical outlet", scores: { move: 2 } },
      { label: "A class, book, puzzle, or skill I’m grinding on", scores: { mind: 2 } },
      { label: "Writing, music, art, or telling a story somehow", scores: { stage: 2 } },
    ],
  },
  {
    text: "In a group — meeting, job, class — you naturally end up…",
    options: [
      { label: "Keeping the plan straight so nobody falls through", scores: { order: 2, care: 1 } },
      { label: "Doing the hands-on work while others talk", scores: { make: 2 } },
      { label: "Asking the hard questions / spotting what’s off", scores: { mind: 2 } },
      { label: "Talking, encouraging, or keeping the room going", scores: { stage: 2, care: 1 } },
    ],
  },
  {
    text: "Which sentence feels closest right now?",
    options: [
      { label: "I want my pain to become useful to somebody.", scores: { care: 2 } },
      { label: "I want to understand how I got here — and how systems work.", scores: { mind: 2 } },
      { label: "I want to build a life I can point at and be proud of.", scores: { make: 2, order: 1 } },
      { label: "I need work that doesn’t leave me alone with my head all day.", scores: { move: 2, stage: 1 } },
    ],
  },
  {
    text: "When the craving or restlessness hits, what usually helps most?",
    options: [
      { label: "Calling someone / getting around safe people", scores: { care: 2, stage: 1 } },
      { label: "A checklist, routine, or clear next action", scores: { order: 2 } },
      { label: "Moving my body until the wave passes", scores: { move: 2 } },
      { label: "Working on a project until my hands settle", scores: { make: 2, mind: 1 } },
    ],
  },
  {
    text: "You’re most drawn to problems that are…",
    options: [
      { label: "Human — someone else is hurting and needs a hand", scores: { care: 2 } },
      { label: "Mental — there’s a puzzle, pattern, or skill to crack", scores: { mind: 2, order: 1 } },
      { label: "Creative — I need to get something out of me", scores: { stage: 2, make: 1 } },
      { label: "Practical — something broken in the real world needs fixing", scores: { make: 2, move: 1 } },
    ],
  },
  {
    text: "What would make a job feel worth protecting your recovery for?",
    options: [
      { label: "Clear progress I can see at the end of a shift", scores: { make: 1, order: 2 } },
      { label: "Learning a trade or skill that can actually pay bills", scores: { mind: 2, make: 1 } },
      { label: "A crew / team that gets it and expects me to show up", scores: { care: 2 } },
      { label: "Room to use my story, voice, or creativity for good", scores: { stage: 2 } },
    ],
  },
  {
    text: "If money stress were lighter, you’d spend more sober hours…",
    options: [
      { label: "Helping people newer in the struggle than I am", scores: { care: 2 } },
      { label: "Learning skills that rebuild my future options", scores: { mind: 2, order: 1 } },
      { label: "Making things — food, objects, gardens, spaces", scores: { make: 2 } },
      { label: "Outside, training, or doing anything with my whole body", scores: { move: 2, stage: 1 } },
    ],
  },
];

const PATHS = {
  make: {
    careers: [
      {
        title: "Trade apprentice (welding, carpentry, HVAC, electrical)",
        why: "Paid to learn with your hands. Many shops hire people rebuilding — progress is visible every day.",
      },
      {
        title: "Auto tech / tire & lube / small engine repair",
        why: "Structured shop hours, tangible fixes, and a skill people always need.",
      },
      {
        title: "Bakery, commissary, or institutional kitchen cook",
        why: "Food craft with routine — often steadier and less bar-adjacent than nightlife restaurants.",
      },
      {
        title: "Construction laborer → skilled trade track",
        why: "Early entry, physical work, and a ladder if you keep showing up clean.",
      },
    ],
    hobbies: [
      { title: "Woodshop, pottery, or fix-it projects", why: "Occupies the hands when the head gets loud." },
      { title: "Meal prep / sober cooking nights", why: "Useful ritual that replaces old evening patterns." },
      { title: "Bike or gear repair for friends", why: "Helping + making without needing a perfect past." },
    ],
    experiment:
      "This week, finish one physical thing start-to-end — mend clothes, cook a real meal, build a shelf. When the urge hits, go back to the unfinished piece instead of your phone.",
  },
  mind: {
    careers: [
      {
        title: "IT help desk / CompTIA or Google IT cert path",
        why: "Short training ramp, remote-friendly later, and your brain stays busy on problems that aren’t you.",
      },
      {
        title: "Pharmacy tech or lab assistant training",
        why: "Clear rules, useful work, certificate programs that don’t require a four-year restart.",
      },
      {
        title: "Bookkeeping / QuickBooks certificate",
        why: "Quiet focus work with a clean skill signal for employers who care about reliability.",
      },
      {
        title: "CDL learner → local delivery / logistics planning later",
        why: "Structured training; many employers care more about clean time and punctuality than a perfect résumé.",
      },
    ],
    hobbies: [
      { title: "FreeCodeCamp / short online skill sprints", why: "Gives empty hours a mission without needing money first." },
      { title: "Chess club or puzzle nights (sober venues)", why: "Dopamine from solving — not from escaping." },
      { title: "Library deep-dives with a notebook", why: "Curiosity without the chaos of old hangouts." },
    ],
    experiment:
      "Pick one free certificate module (IT, bookkeeping, or a trade theory class). Do 45 minutes today. Tomorrow, do 45 more. You’re testing whether learning feels like fuel.",
  },
  care: {
    careers: [
      {
        title: "Peer recovery specialist / recovery coach",
        why: "Your lived experience is the credential. Training programs exist in most states — start as a participant, grow into the role.",
      },
      {
        title: "CNA or behavioral health tech",
        why: "Short training, shift structure, and work that makes today’s pain useful to someone else.",
      },
      {
        title: "Shelter, detox, or sober-living staff",
        why: "Entry roles that value showing up more than a fancy degree — and you already know the language.",
      },
      {
        title: "Case aide / community health worker track",
        why: "Help people navigate systems you’ve already survived. Often hire for heart + reliability.",
      },
    ],
    hobbies: [
      { title: "Sponsorship / mentoring when you’re ready", why: "Purpose without making it your whole identity overnight." },
      { title: "Volunteer at an animal shelter", why: "Care that doesn’t require explaining your story." },
      { title: "Sober social / recovery meetup hosting help", why: "Practice showing up for people in safer rooms." },
    ],
    experiment:
      "Ask one person newer than you how they’re really doing — then listen without fixing. Afterward, notice: did that connection steady you?",
  },
  move: {
    careers: [
      {
        title: "Landscaping / groundskeeping crew",
        why: "Outside, physical, early hours — hard to spiral when you’re moving all day.",
      },
      {
        title: "Warehouse, fulfillment, or moving company work",
        why: "Immediate hire potential, body tired at night, clear expectations.",
      },
      {
        title: "Fitness floor staff → personal training cert",
        why: "Channel restless energy into a skill; many gyms hire attitude and consistency first.",
      },
      {
        title: "Park maintenance, trail crew, or conservation corps",
        why: "Sweat + nature + a crew — strong combo when indoor quiet feels unsafe.",
      },
    ],
    hobbies: [
      { title: "Daily walk / run streak (no hero goals)", why: "A craving-breaker you can do broke and alone." },
      { title: "Pickup sports or martial arts class", why: "Tribe + exhaustion without the bar afterward." },
      { title: "Hiking group through a recovery or Meetup circle", why: "New scenery, new people, same Saturday that used to be dangerous." },
    ],
    experiment:
      "When restlessness hits, leave the room for a 20-minute walk before you decide anything else. Do that for seven days. Track only one thing: did the wave pass?",
  },
  stage: {
    careers: [
      {
        title: "Recovery speaker / meeting facilitator track",
        why: "Your voice becomes service. Start by sharing honestly in rooms — paid facilitator paths come later.",
      },
      {
        title: "Barber, beauty, or tattoo apprenticeship",
        why: "Creative, social, skilled work with a clear apprenticeship model and second-chance culture in many shops.",
      },
      {
        title: "Content or storytelling for nonprofits / recovery orgs",
        why: "Turn expression into useful work — websites, social, testimonials — without needing influencer fame.",
      },
      {
        title: "Activities aide in treatment, senior, or community centers",
        why: "You keep a room alive for people who need it. Heart matters as much as polish.",
      },
    ],
    hobbies: [
      { title: "Journaling or open-mic (sober nights only)", why: "Get the story out so it doesn’t live only in your chest." },
      { title: "Guitar / beat-making / art hour", why: "A ritual that replaces the old ‘how I unwind’ script." },
      { title: "Photography walks", why: "Looking outward when rumination wants you inward." },
    ],
    experiment:
      "Write one page about who you’re becoming — not who you were. Read it to one safe person, or don’t. The win is getting it out of your head.",
  },
  order: {
    careers: [
      {
        title: "Inventory, stock, or receiving clerk",
        why: "Clear systems, countable progress, and employers who reward reliability over charm.",
      },
      {
        title: "Dispatch, scheduling, or office ops assistant",
        why: "You keep chaos from winning — a skill recovery already taught you the hard way.",
      },
      {
        title: "Janitorial → facilities supervisor track",
        why: "Honest work, visible order, and a ladder if you stay consistent.",
      },
      {
        title: "Mailroom / records / government or hospital support roles",
        why: "Routine-heavy jobs that can become stable careers; many post second-chance openings.",
      },
    ],
    hobbies: [
      { title: "Morning routine + simple habit tracker", why: "Order in the small things makes the big urges less loud." },
      { title: "Budgeting club or debt payoff challenge with a buddy", why: "Structure that rebuilds adult life without shame spirals alone." },
      { title: "Volunteer event setup for meetings or community orgs", why: "Practice running a room before you run a career." },
    ],
    experiment:
      "Pick one messy corner — backpack, phone apps, or bill pile. Spend 30 minutes making a system you’ll reuse tomorrow. Structure is a sobriety tool, not busywork.",
  },
};

const COMBOS = {
  "make+mind": {
    title: "Builder-thinker",
    summary:
      "You need work that uses your hands and your head. Trades with a technical side, repair paths, or cert-plus-craft routes beat vague ‘follow your passion’ advice — especially while you’re rebuilding.",
  },
  "make+care": {
    title: "Useful hands",
    summary:
      "You heal by making things better for people. Food service with structure, facilities work in care settings, or hands-on help roles can turn survival skills into a paycheck.",
  },
  "make+move": {
    title: "Field maker",
    summary:
      "Desk-and-alone will get itchy fast. Look at construction, landscaping, shop work, or any crew job where your body clocks out tired and proud.",
  },
  "make+stage": {
    title: "Craft storyteller",
    summary:
      "You want to make and be seen. Barbering, culinary craft, maker work with a face to it, or creative roles in recovery spaces can honor both without needing a perfect past.",
  },
  "make+order": {
    title: "Practical architect",
    summary:
      "You like finishing things the right way. Inventory-to-trades pipelines, facilities, and build roles with clear standards will feel safer than chaotic hustle culture.",
  },
  "mind+care": {
    title: "Thoughtful guide",
    summary:
      "You think in order to help. Peer specialist training, behavioral health tech work, or learning a helping credential piece by piece may fit better than either pure analysis or pure emotional labor.",
  },
  "mind+move": {
    title: "Embodied analyst",
    summary:
      "Your best thinking shows up after you move. Field tech roles, CDL + logistics, warehouse lead tracks, or outdoor maintenance with a skill ladder keep both sides fed.",
  },
  "mind+stage": {
    title: "Idea translator",
    summary:
      "You can explain hard things in human language. Recovery education, nonprofit storytelling, tutoring, or facilitator paths let your mind and voice work together.",
  },
  "mind+order": {
    title: "Systems mind",
    summary:
      "You want structure that makes sense. Cert paths (IT, bookkeeping, pharmacy tech) and ops roles reward the same consistency that keeps recovery intact.",
  },
  "care+move": {
    title: "Present helper",
    summary:
      "Care, for you, is often physical and here-now. Behavioral health tech, shelter floor staff, outdoor recovery programs, or fitness-with-purpose roles beat remote emotional burnout.",
  },
  "care+stage": {
    title: "Warm spotlight",
    summary:
      "You can hold a room and hold a person. Meeting facilitation, peer speaking, activities aide work, and recovery community roles turn presence into purpose.",
  },
  "care+order": {
    title: "Steady supporter",
    summary:
      "You help by creating reliability. Case aide work, sober-living ops, scheduling in care settings — the quiet backbone jobs — may feel quietly right.",
  },
  "move+stage": {
    title: "Living signal",
    summary:
      "Your body wants to communicate. Training others, leading hikes/groups, activities programming, or any role where energy is contagious can replace the old ways you used to feel alive.",
  },
  "move+order": {
    title: "Operational athlete",
    summary:
      "You like motion with a plan. Warehouse leads, landscaping crew boss tracks, dispatch-adjacent field work — tired body, clear checklist, fewer open hours to fill with trouble.",
  },
  "stage+order": {
    title: "Directed voice",
    summary:
      "You want expression with a backbone. Running meetings, coordinating events, nonprofit comms with deadlines — creativity that still has a container.",
  },
};

const els = {
  quiz: document.getElementById("quiz"),
  results: document.getElementById("results"),
  how: document.getElementById("how"),
  meta: document.getElementById("quiz-meta"),
  title: document.getElementById("quiz-title"),
  options: document.getElementById("quiz-options"),
  progress: document.getElementById("progress-bar"),
  resultsTitle: document.getElementById("results-title"),
  resultsSummary: document.getElementById("results-summary"),
  traits: document.getElementById("traits"),
  careers: document.getElementById("careers-list"),
  hobbies: document.getElementById("hobbies-list"),
  experiment: document.getElementById("experiment-text"),
  toast: document.getElementById("toast"),
  shareBtn: document.getElementById("share-btn"),
};

let index = 0;
const scores = Object.fromEntries(Object.keys(TRAITS).map((k) => [k, 0]));
let lastShareText = "";

function resetScores() {
  for (const key of Object.keys(scores)) scores[key] = 0;
}

function startQuiz() {
  index = 0;
  resetScores();
  els.results.hidden = true;
  els.how.hidden = true;
  els.quiz.hidden = false;
  renderQuestion();
  els.quiz.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetAll() {
  index = 0;
  resetScores();
  els.quiz.hidden = true;
  els.results.hidden = true;
  els.how.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const q = QUESTIONS[index];
  const total = QUESTIONS.length;
  els.meta.textContent = `Question ${index + 1} of ${total}`;
  els.progress.style.width = `${(index / total) * 100}%`;
  els.title.textContent = q.text;
  els.options.innerHTML = "";

  q.options.forEach((option, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.textContent = option.label;
    btn.style.animationDelay = `${i * 0.05}s`;
    btn.addEventListener("click", () => choose(option.scores));
    els.options.appendChild(btn);
  });
}

function choose(optionScores) {
  for (const [key, value] of Object.entries(optionScores)) {
    scores[key] += value;
  }
  index += 1;
  if (index < QUESTIONS.length) {
    renderQuestion();
    return;
  }
  showResults();
}

function rankedTraits() {
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([key, value]) => ({ key, value }));
}

function comboKey(a, b) {
  return [a, b].sort().join("+");
}

function uniqueByTitle(items, limit) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    if (seen.has(item.title)) continue;
    seen.add(item.title);
    out.push(item);
    if (out.length >= limit) break;
  }
  return out;
}

function showResults() {
  const ranked = rankedTraits();
  const top = ranked[0];
  const second = ranked[1];
  const combo = COMBOS[comboKey(top.key, second.key)];
  const primary = PATHS[top.key];
  const secondary = PATHS[second.key];

  const title = combo?.title ?? `${TRAITS[top.key].label} path`;
  const summary =
    combo?.summary ??
    `${TRAITS[top.key].blurb} A secondary pull toward ${TRAITS[second.key].label.toLowerCase()} gives you a useful second door to try.`;

  els.resultsTitle.textContent = title;
  els.resultsSummary.textContent = summary;

  els.traits.innerHTML = "";
  ranked.slice(0, 3).forEach(({ key }) => {
    const chip = document.createElement("span");
    chip.className = "trait";
    chip.textContent = TRAITS[key].label;
    els.traits.appendChild(chip);
  });

  const careers = uniqueByTitle([...primary.careers, ...secondary.careers], 4);
  const hobbies = uniqueByTitle([...primary.hobbies, ...secondary.hobbies], 4);

  els.careers.innerHTML = careers
    .map(
      (c) => `<li><strong>${c.title}</strong><span>${c.why}</span></li>`
    )
    .join("");
  els.hobbies.innerHTML = hobbies
    .map(
      (h) => `<li><strong>${h.title}</strong><span>${h.why}</span></li>`
    )
    .join("");

  els.experiment.textContent = primary.experiment;

  lastShareText = [
    `My Wayfind rebuild map: ${title}`,
    summary,
    "",
    "Work paths to try:",
    ...careers.map((c) => `• ${c.title}`),
    "",
    "Sober hobbies:",
    ...hobbies.map((h) => `• ${h.title}`),
    "",
    `First experiment: ${primary.experiment}`,
  ].join("\n");

  els.quiz.hidden = true;
  els.results.hidden = false;
  els.progress.style.width = "100%";
  els.results.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function copyResults() {
  if (!lastShareText) return;
  try {
    await navigator.clipboard.writeText(lastShareText);
    els.toast.hidden = false;
    setTimeout(() => {
      els.toast.hidden = true;
    }, 1800);
  } catch {
    window.prompt("Copy your results:", lastShareText);
  }
}

document.querySelectorAll("[data-start]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    startQuiz();
  });
});

document.querySelectorAll("[data-reset]").forEach((el) => {
  el.addEventListener("click", (e) => {
    if (el.tagName === "A") e.preventDefault();
    resetAll();
  });
});

els.shareBtn.addEventListener("click", copyResults);
