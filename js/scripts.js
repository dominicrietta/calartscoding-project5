const probabilities = [

  // Health

  {
    category: "Health",
    title: "Developing cancer during a lifetime",
    group: "people in the US",
    probability: 0.389,
    population: "US men and women, 2018–2021 (excluding 2020).",
    source: "National Cancer Institute, SEER Cancer Stat Facts: Cancer of Any Site",
    sourceUrl: "https://seer.cancer.gov/statfacts/html/all.html"
  },

  {
    category: "Health",
    title: "Developing diabetes during a lifetime",
    group: "adults in the US",
    probability: 0.4,
    population: "US adults, 2000–2011.",
    source: "Gregg et al., The Lancet Diabetes & Endocrinology (2014)",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/25128274/"
  },

  {
    category: "Health",
    title: "Having a migraine or severe headache in the last three months",
    group: "adults",
    probability: 0.159,
    population: "US adults, 2018.",
    source: "Burch, Rizzoli & Loder, Headache (2021), using CDC National Health Interview Survey data",
    sourceUrl: "https://pubmed.ncbi.nlm.nih.gov/33349955/"
  },

  {
    category: "Health",
    title: "Having a food allergy",
    group: "adults",
    probability: 0.108,
    population: "US adults, 2015–2016.",
    source: "Gupta et al., JAMA Network Open (2019)",
    sourceUrl: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2720064"
  },

  {
    category: "Health",
    title: "Getting the flu in a typical season",
    group: "people",
    probability: 0.08,
    population: "US population, 2010–2016 flu seasons.",
    source: "CDC, About Influenza; Tokars, Olsen & Reed, Clinical Infectious Diseases (2018)",
    sourceUrl: "https://www.cdc.gov/flu/about/"
  },

  // Life

  {
    category: "Life",
    title: "Living to age 80",
    group: "people born in the US today",
    probability: 0.59,
    population: "US population, 2024 death rates.",
    source: "CDC National Center for Health Statistics, United States Life Tables, 2024",
    sourceUrl: "https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-05.pdf"
  },

  {
    category: "Life",
    title: "Moving within a year",
    group: "people",
    probability: 0.121,
    population: "US residents aged 1 and over, 2023.",
    source: "U.S. Census Bureau, America Counts (April 2025)",
    sourceUrl: "https://www.census.gov/library/stories/2025/04/state-newcomers.html"
  },

  {
    category: "Life",
    title: "Having married by age 40",
    group: "people who are 40",
    probability: 0.75,
    population: "US 40-year-olds, 2021.",
    source: "Pew Research Center (2023), using Census Bureau data",
    sourceUrl: "https://www.pewresearch.org/short-reads/2023/06/28/a-record-high-share-of-40-year-olds-in-the-us-have-never-been-married/"
  },

  {
    category: "Life",
    title: "Owning a home",
    group: "households in the US",
    probability: 0.652,
    population: "US households, 2025.",
    source: "U.S. Census Bureau, Housing Vacancies and Homeownership (via FRED)",
    sourceUrl: "https://fred.stlouisfed.org/series/USHOWN"
  },

  {
    category: "Life",
    title: "Becoming a mother by age 50",
    group: "women in their late 40s",
    probability: 0.851,
    population: "US women ages 45 to 50, 2024.",
    source: "U.S. Census Bureau, Current Population Survey Fertility Supplement (2025)",
    sourceUrl: "https://www.census.gov/library/stories/2025/09/older-mothers.html"
  },

  // Money

  {
    category: "Money",
    title: "Being unable to cover a $400 emergency with cash",
    group: "adults in the US",
    probability: 0.37,
    population: "US adults, October 2024.",
    source: "Federal Reserve, Economic Well-Being of U.S. Households in 2024",
    sourceUrl: "https://www.federalreserve.gov/publications/2025-economic-well-being-of-us-households-in-2024-executive-summary.htm"
  },

  {
    category: "Money",
    title: "Being unable to pay a $400 emergency at all",
    group: "adults in the US",
    probability: 0.12,
    population: "US adults, October 2024.",
    source: "Federal Reserve, Economic Well-Being of U.S. Households in 2024",
    sourceUrl: "https://www.federalreserve.gov/publications/2025-economic-well-being-of-us-households-in-2024-executive-summary.htm"
  },

  {
    category: "Money",
    title: "Having a retirement savings account",
    group: "adults in the US",
    probability: 0.61,
    population: "US adults, October 2024.",
    source: "Federal Reserve, Economic Well-Being of U.S. Households in 2024: Savings and Investments",
    sourceUrl: "https://www.federalreserve.gov/publications/2025-economic-well-being-of-us-households-in-2024-savings-and-investments.htm"
  },

  {
    category: "Money",
    title: "Carrying a credit card balance in the past year",
    group: "people in the US with a credit card",
    probability: 0.45,
    population: "US adults with a credit card, October 2025.",
    source: "Federal Reserve, Economic Well-Being of U.S. Households in 2025: Credit",
    sourceUrl: "https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-credit.htm"
  },

  {
    category: "Money",
    title: "Receiving a tax refund",
    group: "US tax returns",
    probability: 0.64,
    population: "US individual tax returns, 2024 filing season.",
    source: "IRS, 2024 Filing Season Statistics",
    sourceUrl: "https://www.irs.gov/newsroom/filing-season-statistics-for-week-ending-dec-27-2024"
  },

  // Social

  {
    category: "Social",
    title: "Feeling lonely on a given day",
    group: "adults",
    probability: 0.2,
    population: "US adults, August–September 2024.",
    source: "Gallup (2024)",
    sourceUrl: "https://news.gallup.com/poll/651881/daily-loneliness-afflicts-one-five.aspx"
  },

  {
    category: "Social",
    title: "Having a close friend",
    group: "adults",
    probability: 0.92,
    population: "US adults, July 2023.",
    source: "Pew Research Center (2023)",
    sourceUrl: "https://www.pewresearch.org/short-reads/2023/10/12/what-does-friendship-look-like-in-america/"
  },

  {
    category: "Social",
    title: "A first marriage ending within 20 years",
    group: "first marriages",
    probability: 0.5,
    population: "First marriages in the US.",
    source: "Pew Research Center (2015), using CDC National Survey of Family Growth data",
    sourceUrl: "https://www.pewresearch.org/short-reads/2015/12/04/education-and-marriage/"
  },

  {
    category: "Social",
    title: "Living alone",
    group: "adults",
    probability: 0.15,
    population: "US adults 18 and over, 2021.",
    source: "U.S. Census Bureau, Families and Living Arrangements (2021)",
    sourceUrl: "https://www.census.gov/newsroom/press-releases/2021/families-and-living-arrangements.html"
  },

  {
    category: "Social",
    title: "Volunteering in the past year",
    group: "people",
    probability: 0.283,
    population: "US residents ages 16 and over, September 2023.",
    source: "AmeriCorps and U.S. Census Bureau, Volunteering and Civic Life in America (2023)",
    sourceUrl: "https://americorps.gov/newsroom/press-release/more-757-million-people-volunteered-america-americorps-reports"
  }

];

/* State and elements */

const categories = ["Health", "Life", "Money", "Social"];

let activeCategory = "All";
let currentProbability = null;
let guess = null;
let revealed = false;

const $ = id => document.getElementById(id);

const topicButtons = document.querySelectorAll(".topic-button");
const grid = $("grid");
const guessInput = $("guess-input");
const revealButton = $("reveal-button");
const lessButton = $("less-button");
const moreButton = $("more-button");

/* Formatting */

const outOf100 = probability => Math.round(probability * 100);

const formatPercentage = probability => `${outOf100(probability)}%`;

const FRIENDLY_TOTALS = [2, 3, 4, 5, 10, 6, 7, 8, 9, 11, 12];

function formatOdds(probability) {
  const oneIn = () => `1 in ${Math.round(1 / probability)}`;
  if (probability < 0.2) return oneIn();

  for (const total of FRIENDLY_TOTALS) {
    const count = Math.round(probability * total);
    const allowed = total === 2 ? 0.05 : 0.03;
    if (count >= 1 && count < total && Math.abs(count / total - probability) <= allowed + 1e-9) {
      return `${count} in ${total}`;
    }
  }

  return oneIn();
}

/* Selection */

const getPool = () => probabilities.filter(item =>
  activeCategory === "All" || item.category === activeCategory
);

function getPosition() {
  const sorted = getPool().sort((a, b) => a.probability - b.probability);
  return { sorted, index: sorted.indexOf(currentProbability) };
}

function selectRandomProbability() {
  const pool = getPool();

  let selected;
  do {
    selected = pool[Math.floor(Math.random() * pool.length)];
  } while (pool.length > 1 && selected === currentProbability);

  displayProbability(selected);
}

function navigateProbability(direction) {
  const { sorted, index } = getPosition();
  const next = sorted[index + direction];
  if (next) displayProbability(next);
}

const scrollToStory = () =>
  $("story").scrollIntoView({ block: "start" });

/* Dot grids */

function createPerson(className) {
  const svgNS = "http://www.w3.org/2000/svg";
  const person = document.createElementNS(svgNS, "svg");
  const use = document.createElementNS(svgNS, "use");
  use.setAttribute("href", "#person");
  person.setAttribute("viewBox", "0 0 20 20");
  if (className) person.setAttribute("class", className);
  person.append(use);
  return person;
}

function buildGrid(element) {
  element.replaceChildren(...Array.from({ length: 100 }, (_, i) => {
    const person = createPerson("dot");
    person.style.setProperty("--i", i);
    return person;
  }));
}

function buildIntroPeople() {
  const pattern = ["health", "life", "", "money", "social", "life", "", "health", "money", "", "social"];
  const strip = $("intro-people");
  for (let i = 0; i < 31; i++) {
    const category = pattern[i % pattern.length];
    strip.append(createPerson(category || "is-empty"));
  }
}

function fillGrid(element, className, count) {
  [...element.children].forEach((dot, i) =>
    dot.classList.toggle(className, i < count)
  );
}

/* Step 1: guessing */

function setGuess(value) {
  guess = Math.max(1, Math.min(100, value));
  guessInput.value = guess;
  guessInput.style.setProperty("--fill", `${guess}%`);
  $("guess-output").textContent = guess;
  fillGrid(grid, "is-guess", guess);
  revealButton.disabled = false;
  revealButton.textContent = "Reveal";
}

guessInput.addEventListener("input", () => {
  if (Number(guessInput.value) === 0) return resetGuess();
  setGuess(Number(guessInput.value));
});

function personAtPointer(event) {
  const rect = grid.getBoundingClientRect();
  const col = Math.floor((event.clientX - rect.left) / rect.width * 10);
  const row = Math.floor((event.clientY - rect.top) / rect.height * 10);
  if (col < 0 || col > 9 || row < 0 || row > 9) return null;
  return row * 10 + col + 1;
}

function guessFromPointer(event) {
  const person = personAtPointer(event);
  if (person) setGuess(person);
}

grid.addEventListener("pointerdown", event => {
  if (revealed) return;
  grid.setPointerCapture(event.pointerId);
  fillGrid(grid, "is-preview", 0);
  guessFromPointer(event);
});

grid.addEventListener("pointermove", event => {
  if (revealed) return;
  if (grid.hasPointerCapture(event.pointerId)) return guessFromPointer(event);
  if (event.pointerType === "mouse") fillGrid(grid, "is-preview", personAtPointer(event) ?? 0);
});

grid.addEventListener("pointerleave", () => fillGrid(grid, "is-preview", 0));

function resetGuess() {
  guess = null;
  guessInput.value = 0;
  guessInput.style.setProperty("--fill", "0%");
  $("guess-output").textContent = "—";
  fillGrid(grid, "is-guess", 0);
  fillGrid(grid, "is-preview", 0);
  revealButton.disabled = true;
  revealButton.textContent = "Make a guess";
}

/* Step 2: the reveal */

function reveal() {
  const item = currentProbability;
  const actual = outOf100(item.probability);
  revealed = true;

  grid.classList.add("is-locked");
  fillGrid(grid, "is-preview", 0);
  fillGrid(grid, "is-actual", actual);
  requestAnimationFrame(() => grid.classList.add("is-revealed"));

  $("guess").hidden = true;
  $("grid-legend").hidden = guess === null;
  $("answer").hidden = false;

  $("answer-count").textContent = actual;
  const odds = Object.assign(document.createElement("span"), {
    className: "answer__odds-number",
    textContent: formatOdds(item.probability)
  });
  $("answer-odds").replaceChildren("That’s about ", odds, ` ${item.group}.`);
  $("legend-actual").textContent = actual;
  $("legend-guess").textContent = guess ?? "";
}

revealButton.addEventListener("click", reveal);

/* Display an event */

function displayProbability(item) {
  currentProbability = item;
  revealed = false;

  document.documentElement.className = item.category.toLowerCase();

  $("event-question").textContent = item.title;

  grid.classList.remove("is-revealed", "is-locked");
  fillGrid(grid, "is-actual", 0);
  resetGuess();
  $("guess").hidden = false;
  $("grid-legend").hidden = true;
  $("answer").hidden = true;

  $("fact-population").textContent = item.population;
  $("fact-source").textContent = item.source;
  $("fact-source").href = item.sourceUrl;

  const { sorted, index } = getPosition();
  const less = sorted[index - 1];
  const more = sorted[index + 1];
  lessButton.disabled = !less;
  moreButton.disabled = !more;
  lessButton.title = less ? less.title : "";
  moreButton.title = more ? more.title : "";
}

/* Footer source list */

function createSourceList() {
  categories.forEach(category => probabilities
    .filter(item => item.category === category)
    .sort((a, b) => a.probability - b.probability)
    .forEach(item => {
      const entry = Object.assign(document.createElement("span"), {
        className: "footer__entry",
        textContent: `${item.title} (${formatPercentage(item.probability)})`
      });

      const link = Object.assign(document.createElement("a"), {
        href: item.sourceUrl,
        textContent: item.source,
        target: "_blank",
        rel: "noopener"
      });

      const row = document.createElement("li");
      row.append(entry, ` — ${item.population} Source: `, link);
      $("source-list").append(row);
    })
  );
}

/* Events and start-up */

topicButtons.forEach(button => button.addEventListener("click", () => {
  activeCategory = button.value;
  topicButtons.forEach(other => other.classList.toggle("active", other === button));
  selectRandomProbability();
  scrollToStory();
}));

$("random-button").addEventListener("click", () => {
  selectRandomProbability();
  scrollToStory();
});

lessButton.addEventListener("click", () => {
  navigateProbability(-1);
  scrollToStory();
});

moreButton.addEventListener("click", () => {
  navigateProbability(1);
  scrollToStory();
});

buildGrid(grid);
buildIntroPeople();
selectRandomProbability();
createSourceList();
