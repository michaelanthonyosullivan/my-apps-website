const APPS = [
  {
    name: "Countdown",
    url: "https://cdmos.vercel.app/",
    icon: "🔢",
    accent: "#7c3aed",
    tags: ["Brain", "Word"],
    categories: ["brain", "word"],
    description:
      "A take on the classic TV game show. Tackle Letters rounds to build the longest word, Numbers rounds to hit the target, and the Conundrum finale to crack the nine-letter anagram — against the clock."
  },
  {
    name: "Word Stack",
    url: "https://word-stack-web.vercel.app/",
    icon: "🧱",
    accent: "#0ea5e9",
    tags: ["Word"],
    categories: ["word"],
    description:
      "An online word-building board game. Stack letter tiles up to five high to form new words and score big based on height. Play solo against AI opponents, challenge friends online, and get coach analysis to sharpen your strategy."
  },
  {
    name: "Wordle Social",
    url: "https://wordle-social.vercel.app/",
    icon: "🟩",
    accent: "#22c55e",
    tags: ["Word"],
    categories: ["word"],
    description:
      "The daily word-guessing favourite with a social twist. Guess the hidden five-letter word in six tries, with green, yellow and grey clues — and compare your results with friends."
  },
  {
    name: "Waffle",
    url: "https://waffle-mos.vercel.app/",
    icon: "🧇",
    accent: "#f59e0b",
    tags: ["Word", "Puzzle"],
    categories: ["word", "puzzle"],
    description:
      "A clone of the beloved Waffle word-sliding game. Swap the coloured letters around the grid to solve all the words in as few moves as possible — each swap changes your star rating."
  },
  {
    name: "Word Match",
    url: "https://wordmatch-web.vercel.app/",
    icon: "🔤",
    accent: "#ec4899",
    tags: ["Word", "Puzzle"],
    categories: ["word", "puzzle"],
    description:
      "A fast, addictive word-matching challenge. Pair up letters and words against the clock, clear the board and chase your best score."
  },
  {
    name: "Memory Pairs",
    url: "https://memorisepairsgame.netlify.app/",
    icon: "🃏",
    accent: "#8b5cf6",
    tags: ["Kids", "Puzzle"],
    categories: ["kids", "puzzle"],
    description:
      "A classic memory card game. Flip two cards at a time to find matching pairs, remember where everything is and clear the whole board in as few moves as you can."
  },
  {
    name: "Jigsaw Puzzle",
    url: "https://jigsaw-puzzle-web.netlify.app/",
    icon: "🧩",
    accent: "#ef4444",
    tags: ["Puzzle"],
    categories: ["puzzle"],
    description:
      "A premium jigsaw experience in your browser. Drag, drop and snap pieces together to complete colourful pictures, with adjustable difficulty for a relaxing or challenging solve."
  },
  {
    name: "Farmyard Puzzle",
    url: "https://puzzle-palooza.vercel.app/",
    icon: "🐮",
    accent: "#10b981",
    tags: ["Kids", "Puzzle"],
    categories: ["kids", "puzzle"],
    description:
      "A fun and colourful farmyard jigsaw made for children. Drag and drop the chunky pieces to finish each cheerful picture — simple, friendly and perfect for little hands."
  },
  {
    name: "Alex's Race Game",
    url: "https://rc3-alex.vercel.app/",
    icon: "🏎️",
    accent: "#f97316",
    tags: ["Kids"],
    categories: ["kids"],
    description:
      "A friendly racing game for little drivers. Simple controls, bright scenery and fun races against cute computer cars — easy to pick up and play on any device."
  },
  {
    name: "Where Was I?",
    url: "https://geopuzzle-web.vercel.app/",
    icon: "🗺️",
    accent: "#14b8a6",
    tags: ["Brain", "Puzzle"],
    categories: ["brain", "puzzle"],
    description:
      "A solver and map for the Sunday Times 'Where Was I?' cryptic location puzzle. Paste in a puzzle and watch every clue come to life on an accurate interactive map as you work out the mystery location."
  }
];

const grid = document.getElementById("appGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".chip");
const surpriseBtn = document.getElementById("surpriseBtn");

let activeFilter = "all";

function render() {
  const query = searchInput.value.trim().toLowerCase();

  grid.innerHTML = "";
  let visible = 0;

  APPS.forEach((app) => {
    const matchesFilter =
      activeFilter === "all" || app.categories.includes(activeFilter);
    const matchesSearch =
      query === "" ||
      app.name.toLowerCase().includes(query) ||
      app.description.toLowerCase().includes(query) ||
      app.tags.some((t) => t.toLowerCase().includes(query));

    if (!matchesFilter || !matchesSearch) return;
    visible++;

    const card = document.createElement("article");
    card.className = "card";
    card.style.setProperty("--accent", app.accent);

    const tags = app.tags
      .map((t) => `<span class="tag">${t}</span>`)
      .join("");

    card.innerHTML = `
      <div class="card-icon" aria-hidden="true">${app.icon}</div>
      <div class="card-tags">${tags}</div>
      <h2>${app.name}</h2>
      <p>${app.description}</p>
      <a class="card-link" href="${app.url}" target="_blank" rel="noopener noreferrer"
         aria-label="Open ${app.name} in a new window">
        Play now <span aria-hidden="true">↗</span>
      </a>
    `;

    grid.appendChild(card);
  });

  emptyState.hidden = visible !== 0;
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    render();
  });
});

searchInput.addEventListener("input", render);

let toastTimer;
function showToast(app) {
  const toast = document.getElementById("toast");
  toast.textContent = "🎲 Opening " + app.name + " in a new window…";
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2500);
}

surpriseBtn.addEventListener("click", () => {
  const pick = APPS[Math.floor(Math.random() * APPS.length)];
  showToast(pick);
  // A synthetic anchor click is treated as a user gesture by every browser,
  // unlike window.open(), so popup blockers don't swallow it.
  const link = document.createElement("a");
  link.href = pick.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
});

document.getElementById("year").textContent = new Date().getFullYear();

render();
