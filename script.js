'use strict';

/* ============================================================
   TYPE MASTER — script.js
   Vanilla JS typing speed game. No dependencies.
   ============================================================ */

/* ---------------------- Text Database ---------------------- */
const TEXT_DB = {
  general: {
    easy: [
      "The sun was warm and the sky was clear. Birds sang in the trees as people walked by.",
      "She opened the door and smiled. It was a good day to start something new.",
      "We walked to the store and bought bread, milk, and a few apples for the week."
    ],
    medium: [
      "The old library smelled of dust and paper, and every shelf held a story waiting to be found by someone curious enough to look.",
      "After the rain stopped, the streets glistened under the streetlights, and the city felt quieter than it had all day.",
      "He packed his bag slowly, unsure if he was ready to leave the only home he had ever known."
    ],
    hard: [
      "Despite the overwhelming complexity of the negotiations, both parties managed to reach a tentative agreement before the deadline expired at midnight.",
      "The committee's decision, though controversial, reflected a genuine attempt to balance competing interests within an increasingly polarized community.",
      "Navigating unfamiliar terrain without a map required equal parts patience, intuition, and a willingness to accept occasional wrong turns."
    ],
    expert: [
      "The epistemological ramifications of the experiment—particularly its implications for causal inference—prompted a re-examination of previously unquestioned methodological assumptions.",
      "Bureaucratic inertia, compounded by jurisdictional ambiguity, rendered the proposed reforms functionally unenforceable despite near-unanimous legislative support.",
      "Her dissertation interrogated the paradoxical relationship between individual autonomy and the structural determinism inherent in late-capitalist institutions."
    ]
  },
  technology: {
    easy: [
      "I turned on my laptop and opened a new tab. The internet loaded fast today.",
      "My phone battery was low, so I plugged it in before the meeting started.",
      "The app crashed twice, but a quick restart fixed the problem right away."
    ],
    medium: [
      "The new update improved battery life significantly, but a few users reported that their apps opened more slowly than before.",
      "Cloud storage lets you access your files from any device, as long as you have a stable internet connection.",
      "The engineer explained that the bug was caused by a small error in how the server handled requests."
    ],
    hard: [
      "Machine learning models require large, well-labeled datasets to generalize effectively across previously unseen inputs and edge cases.",
      "The migration to a microservices architecture reduced deployment risk but introduced new challenges around distributed system observability.",
      "Encrypting data at rest and in transit is essential, but key management often remains the weakest link in the chain."
    ],
    expert: [
      "Asynchronous, event-driven architectures can dramatically improve throughput, yet they complicate debugging due to nondeterministic execution ordering.",
      "The compiler's aggressive optimization passes occasionally introduced subtle undefined-behavior regressions that were nearly impossible to reproduce.",
      "Byzantine fault-tolerant consensus protocols trade latency for resilience, making them unsuitable for certain low-latency financial applications."
    ]
  },
  business: {
    easy: [
      "The meeting started late, but the team still finished the report before lunch.",
      "Sales were up this month, and everyone on the team felt proud of the result.",
      "She sent the invoice on time and the client paid within a week."
    ],
    medium: [
      "The quarterly report showed steady growth, though the marketing budget needed to be reviewed before the next fiscal year.",
      "Negotiating the contract took longer than expected, but both sides walked away satisfied with the final terms.",
      "A strong brand identity helps a small business stand out in a crowded and competitive market."
    ],
    hard: [
      "The merger promised significant cost synergies, but integrating two distinct corporate cultures proved far more difficult than anticipated.",
      "Diversifying the supply chain reduced dependency risk, though it also increased short-term logistical complexity and overhead costs.",
      "Investors grew cautious as rising interest rates began to erode the company's projected margins for the coming quarter."
    ],
    expert: [
      "The leveraged buyout hinged on aggressive assumptions about post-acquisition synergies that subsequent audits failed to substantiate.",
      "Regulatory arbitrage across jurisdictions allowed the conglomerate to minimize tax liability while nominally complying with disclosure requirements.",
      "Shareholder activism forced the board to reconsider its capital allocation strategy amid mounting pressure from institutional investors."
    ]
  },
  education: {
    easy: [
      "The teacher handed out new books and asked the students to read the first chapter.",
      "Learning to type well takes practice, but a little each day adds up quickly.",
      "The classroom was quiet as everyone worked on their homework before the bell rang."
    ],
    medium: [
      "Effective study habits often matter more than raw talent when it comes to long-term academic success.",
      "The professor encouraged students to ask questions, believing that curiosity was the true foundation of learning.",
      "Online courses have made education more accessible, though they require a great deal of self-discipline."
    ],
    hard: [
      "Standardized testing, while useful for measuring certain skills, often fails to capture the full range of a student's abilities.",
      "The debate over curriculum reform centered on how best to balance foundational knowledge with critical thinking skills.",
      "Research suggests that spaced repetition significantly improves long-term retention compared to cramming before an exam."
    ],
    expert: [
      "Pedagogical frameworks grounded in constructivist theory emphasize learner agency over passive knowledge transmission.",
      "The longitudinal study revealed a persistent achievement gap correlated with socioeconomic disparities in early childhood education.",
      "Metacognitive strategies, when explicitly taught, empower students to regulate their own learning processes more effectively."
    ]
  },
  science: {
    easy: [
      "Plants need sunlight, water, and soil to grow tall and strong over time.",
      "The moon orbits the earth once about every twenty-nine days.",
      "Water boils at a lower temperature high up in the mountains."
    ],
    medium: [
      "Photosynthesis allows plants to convert sunlight into energy, releasing oxygen as a byproduct in the process.",
      "Scientists use controlled experiments to test hypotheses and rule out alternative explanations for their observations.",
      "The human body maintains a stable internal temperature through a process called thermoregulation."
    ],
    hard: [
      "Quantum entanglement suggests that two particles can remain correlated regardless of the distance separating them.",
      "The theory of natural selection explains how species evolve over generations through differential reproductive success.",
      "Climate models rely on complex simulations that incorporate ocean currents, atmospheric chemistry, and solar radiation."
    ],
    expert: [
      "CRISPR-Cas9 gene editing enables precise modification of DNA sequences, raising both therapeutic promise and ethical concern.",
      "The Heisenberg uncertainty principle imposes a fundamental limit on the precision with which certain pairs of properties can be known.",
      "Epigenetic modifications can alter gene expression without changing the underlying DNA sequence itself."
    ]
  },
  nature: {
    easy: [
      "The forest was full of tall trees, and a small river ran through the middle.",
      "A gentle breeze moved through the grass as the sun began to set.",
      "The mountain trail was steep, but the view from the top was worth it."
    ],
    medium: [
      "Migrating birds travel thousands of miles each year, guided by instinct, the stars, and the earth's magnetic field.",
      "Coral reefs support an extraordinary diversity of marine life, despite covering less than one percent of the ocean floor.",
      "Autumn leaves change color as chlorophyll breaks down, revealing the pigments that were there all along."
    ],
    hard: [
      "Deforestation disrupts entire ecosystems, threatening species that depend on the forest canopy for shelter and food.",
      "Wetlands act as natural water filters, trapping pollutants and sediment before they reach larger bodies of water.",
      "The delicate balance between predator and prey populations can shift dramatically after even a small environmental change."
    ],
    expert: [
      "Keystone species exert a disproportionate influence on ecosystem structure relative to their overall biomass.",
      "Mycorrhizal networks facilitate nutrient exchange between trees, blurring the line between individual organism and interconnected community.",
      "Anthropogenic disruption of biogeochemical cycles has accelerated biodiversity loss at a rate unprecedented in the fossil record."
    ]
  },
  motivation: {
    easy: [
      "Every small step forward is still progress, so keep going and do not give up.",
      "Believe in yourself, work hard, and good things will slowly start to happen.",
      "Today is a new chance to try again and do a little better than before."
    ],
    medium: [
      "Success rarely comes from a single moment of brilliance; it is built through countless small, consistent efforts.",
      "The obstacles you face today are often the very things that will make you stronger tomorrow.",
      "Discipline is choosing between what you want now and what you want most in the long run."
    ],
    hard: [
      "Growth begins the moment you step outside your comfort zone and embrace the discomfort of the unfamiliar.",
      "Resilience is not the absence of failure, but the willingness to rise again after every single setback.",
      "The pursuit of mastery demands patience, humility, and an unwavering commitment to gradual improvement."
    ],
    expert: [
      "True perseverance is measured not by the absence of doubt, but by the resolve to act despite it.",
      "Ambition untethered from discipline dissipates into wishful thinking; it is consistency that transforms intention into achievement.",
      "The most formidable obstacle is rarely external circumstance, but rather the self-imposed ceiling of perceived limitation."
    ]
  },
  programming: {
    easy: [
      "A function takes input, does some work, and then returns an output value.",
      "Use a loop when you need to repeat the same action many times.",
      "Variables store data that your program can use and change later."
    ],
    medium: [
      "Debugging is the process of finding and fixing errors in your code so that it behaves the way you expect.",
      "Object-oriented programming organizes code into reusable objects that combine data and behavior together.",
      "Version control lets developers track changes to their code and collaborate without overwriting each other's work."
    ],
    hard: [
      "Recursion solves a problem by having a function call itself with a smaller version of the same problem.",
      "A well-designed API hides implementation details while exposing a clear and predictable interface to other developers.",
      "Efficient algorithms minimize both time complexity and memory usage, especially as input size grows large."
    ],
    expert: [
      "Garbage collection automatically reclaims memory occupied by objects that are no longer reachable from any root reference.",
      "Concurrency introduces race conditions when multiple threads access shared mutable state without proper synchronization.",
      "Type inference allows a compiler to deduce variable types statically, reducing boilerplate without sacrificing type safety."
    ]
  },
  french: {
    easy: [
      "Le soleil brille et le ciel est bleu. Les oiseaux chantent dans les arbres du parc.",
      "Elle ouvre la porte et sourit. C'est une belle journee pour commencer quelque chose de nouveau.",
      "Nous marchons jusqu'au magasin pour acheter du pain, du lait et quelques fruits frais."
    ],
    medium: [
      "La vieille bibliotheque sentait la poussiere et le papier, et chaque etagere racontait une histoire differente.",
      "Apres la pluie, les rues brillaient sous les lampadaires et la ville semblait plus calme que d'habitude.",
      "Il a range son sac lentement, incertain d'etre pret a quitter la seule maison qu'il ait jamais connue."
    ],
    hard: [
      "Malgre la complexite des negociations, les deux parties ont reussi a trouver un accord avant la date limite.",
      "La decision du comite, bien que controversee, refletait une veritable volonte d'equilibrer des interets divergents.",
      "Explorer un territoire inconnu sans carte exige de la patience, de l'intuition et une certaine tolerance a l'erreur."
    ],
    expert: [
      "Les implications epistemologiques de l'experience ont conduit a reexaminer des hypotheses methodologiques longtemps considerees comme acquises.",
      "L'inertie bureaucratique, aggravee par l'ambiguite juridictionnelle, a rendu les reformes proposees pratiquement inapplicables.",
      "Sa these interrogeait la relation paradoxale entre l'autonomie individuelle et le determinisme structurel des institutions modernes."
    ]
  },
  spanish: {
    easy: [
      "El sol brillaba y el cielo estaba despejado. Los pajaros cantaban en los arboles del parque.",
      "Ella abrio la puerta y sonrio. Era un buen dia para empezar algo nuevo.",
      "Caminamos hasta la tienda para comprar pan, leche y algunas frutas frescas."
    ],
    medium: [
      "La vieja biblioteca olia a polvo y papel, y cada estante guardaba una historia distinta esperando ser leida.",
      "Despues de la lluvia, las calles brillaban bajo las farolas y la ciudad se sentia mas tranquila que de costumbre.",
      "Guardo su mochila lentamente, sin saber si estaba listo para dejar el unico hogar que habia conocido."
    ],
    hard: [
      "A pesar de la complejidad de las negociaciones, ambas partes lograron llegar a un acuerdo antes de la fecha limite.",
      "La decision del comite, aunque controvertida, reflejaba un intento genuino de equilibrar intereses en conflicto.",
      "Explorar un territorio desconocido sin mapa requiere paciencia, intuicion y disposicion a aceptar algunos errores."
    ],
    expert: [
      "Las implicaciones epistemologicas del experimento llevaron a reexaminar suposiciones metodologicas nunca antes cuestionadas.",
      "La inercia burocratica, sumada a la ambiguedad jurisdiccional, hizo que las reformas propuestas fueran practicamente inaplicables.",
      "Su tesis cuestionaba la relacion paradojica entre la autonomia individual y el determinismo estructural de las instituciones modernas."
    ]
  }
};
TEXT_DB.random = null; // resolved dynamically at runtime

const CATEGORY_KEYS = Object.keys(TEXT_DB).filter(k => k !== 'random');

/* ---------------------- Persistent State ---------------------- */
const STORAGE_KEYS = {
  best: 'tm_best_stats',
  settings: 'tm_settings',
  leaderboard: 'tm_leaderboard',
  history: 'tm_history'
};

function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

let bestStats = safeGet(STORAGE_KEYS.best, { bestWpm: 0, bestAccuracy: 0, bestScore: 0, bestCpm: 0, gamesPlayed: 0 });
let settings = safeGet(STORAGE_KEYS.settings, {
  theme: 'dark', sound: 'on', keyboard: 'on', motion: 'off',
  mode: 'time', duration: 30, wordcount: 25, difficulty: 'easy', category: 'general'
});
let leaderboard = safeGet(STORAGE_KEYS.leaderboard, []);
let history = safeGet(STORAGE_KEYS.history, []);

/* ---------------------- DOM Shortcuts ---------------------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const screens = {
  home: $('#screen-home'),
  game: $('#screen-game'),
  results: $('#screen-results'),
  leaderboard: $('#screen-leaderboard'),
  race: $('#screen-race'),
  history: $('#screen-history')
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
  window.scrollTo({ top: 0, behavior: 'auto' });
}

/* ---------------------- Sound Engine (Web Audio) ---------------------- */
const SoundEngine = (() => {
  let ctx = null;
  function getCtx() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch (e) { ctx = null; }
    }
    return ctx;
  }
  function tone(freq, duration, type = 'sine', gainVal = 0.06) {
    if (settings.sound !== 'on') return;
    const c = getCtx();
    if (!c) return;
    try {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.value = gainVal;
      osc.connect(gain).connect(c.destination);
      const now = c.currentTime;
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) { /* ignore */ }
  }
  return {
    correct: () => tone(720, 0.05, 'sine', 0.045),
    incorrect: () => tone(160, 0.12, 'square', 0.05),
    countdown: () => tone(440, 0.08, 'triangle', 0.05),
    complete: () => { tone(523, 0.12, 'sine', 0.06); setTimeout(() => tone(784, 0.18, 'sine', 0.06), 120); },
    personalBest: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.18, 'sine', 0.06), i * 110)); }
  };
})();

/* ---------------------- Settings Application ---------------------- */
function applyTheme() {
  document.body.setAttribute('data-theme', settings.theme);
  $('#btn-theme').textContent = settings.theme === 'dark' ? '🌙' : '☀️';
}
function applySound() {
  $('#btn-sound').textContent = settings.sound === 'on' ? '🔊' : '🔇';
}
function applyMotion() {
  document.body.classList.toggle('reduced-motion', settings.motion === 'on');
}
function applySettingsChips() {
  setChipGroup('setting-theme', settings.theme);
  setChipGroup('setting-sound', settings.sound);
  setChipGroup('setting-keyboard', settings.keyboard);
  setChipGroup('setting-motion', settings.motion);
  setChipGroup('duration', String(settings.duration));
  setChipGroup('wordcount', String(settings.wordcount));
  setChipGroup('difficulty', settings.difficulty);
  setChipGroup('category', settings.category);
  $$('.mode-card').forEach(c => c.classList.toggle('active', c.dataset.mode === settings.mode));
  updateModeOptionVisibility();
}
function setChipGroup(group, value) {
  $$(`.chip-group[data-group="${group}"] .chip`).forEach(chip => {
    chip.classList.toggle('active', chip.dataset.value === value);
  });
}
function updateModeOptionVisibility() {
  $('#row-time-options').hidden = settings.mode !== 'time';
  $('#row-word-options').hidden = settings.mode !== 'words';
}
function persistSettings() { safeSet(STORAGE_KEYS.settings, settings); }

/* ---------------------- Home Screen Wiring ---------------------- */
function renderHomeStats() {
  $('#home-best-wpm').textContent = bestStats.bestWpm || 0;
  $('#home-best-acc').textContent = (bestStats.bestAccuracy || 0) + '%';
  $('#home-games-played').textContent = bestStats.gamesPlayed || 0;
}

function buildHeroKeyboard() {
  const wrap = $('#hero-keyboard');
  const cols = 12;
  wrap.innerHTML = '';
  for (let i = 0; i < cols; i++) {
    const key = document.createElement('div');
    key.className = 'kb-key';
    wrap.appendChild(key);
  }
  const keys = $$('.kb-key');
  let idx = 0;
  setInterval(() => {
    keys.forEach(k => k.classList.remove('lit'));
    if (settings.motion !== 'on') {
      keys[idx % keys.length].classList.add('lit');
      keys[(idx + 4) % keys.length].classList.add('lit');
      idx++;
    }
  }, 260);
}

$$('.mode-card').forEach(card => {
  card.addEventListener('click', () => {
    settings.mode = card.dataset.mode;
    applySettingsChips();
    persistSettings();
  });
});

$$('.chip-group').forEach(group => {
  const name = group.dataset.group;
  if (['setting-theme', 'setting-sound', 'setting-keyboard', 'setting-motion', 'duration', 'wordcount', 'difficulty', 'category'].includes(name)) {
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      const value = chip.dataset.value;
      setChipGroup(name, value);
      switch (name) {
        case 'setting-theme': settings.theme = value; applyTheme(); break;
        case 'setting-sound': settings.sound = value; applySound(); break;
        case 'setting-keyboard':
          settings.keyboard = value;
          $('#kb-toggle-state').textContent = value.toUpperCase();
          $('#virtual-keyboard').style.display = value === 'on' ? 'flex' : 'none';
          break;
        case 'setting-motion': settings.motion = value; applyMotion(); break;
        case 'duration': settings.duration = Number(value); break;
        case 'wordcount': settings.wordcount = Number(value); break;
        case 'difficulty': settings.difficulty = value; break;
        case 'category': settings.category = value; break;
      }
      persistSettings();
    });
  }
});

$('#btn-theme').addEventListener('click', () => {
  settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
  applyTheme(); applySettingsChips(); persistSettings();
});
$('#btn-sound').addEventListener('click', () => {
  settings.sound = settings.sound === 'on' ? 'off' : 'on';
  applySound(); applySettingsChips(); persistSettings();
  if (settings.sound === 'on') SoundEngine.correct();
});
$('#btn-settings').addEventListener('click', () => { $('#overlay-settings').hidden = false; });
$('#btn-close-settings').addEventListener('click', () => { $('#overlay-settings').hidden = true; });
$('#btn-leaderboard').addEventListener('click', () => { renderLeaderboard(); showScreen('leaderboard'); });
$('#btn-leaderboard-back').addEventListener('click', () => showScreen('home'));
$('#btn-history').addEventListener('click', () => { renderHistory(); showScreen('history'); });
$('#btn-history-back').addEventListener('click', () => showScreen('home'));
$('#btn-clear-history').addEventListener('click', () => {
  confirmAction('Clear your stats history? This cannot be undone.', () => {
    history = [];
    safeSet(STORAGE_KEYS.history, history);
    renderHistory();
  });
});

/* ---------------------- Virtual Keyboard ---------------------- */
const KB_ROWS = [
  ['1','2','3','4','5','6','7','8','9','0'],
  ['q','w','e','r','t','y','u','i','o','p'],
  ['a','s','d','f','g','h','j','k','l'],
  ['z','x','c','v','b','n','m'],
  ['space']
];
const FINGER_MAP = {
  '1': 'lp', 'q': 'lp', 'a': 'lp', 'z': 'lp',
  '2': 'lr', 'w': 'lr', 's': 'lr', 'x': 'lr',
  '3': 'lm', 'e': 'lm', 'd': 'lm', 'c': 'lm',
  '4': 'li', '5': 'li', 'r': 'li', 'f': 'li', 'v': 'li', 't': 'li', 'g': 'li', 'b': 'li',
  '6': 'ri', '7': 'ri', 'y': 'ri', 'h': 'ri', 'n': 'ri', 'u': 'ri', 'j': 'ri', 'm': 'ri',
  '8': 'rm', 'i': 'rm', 'k': 'rm',
  '9': 'rr', 'o': 'rr', 'l': 'rr',
  '0': 'rp', 'p': 'rp',
  ' ': 'thumb'
};
const FINGER_LEGEND = [
  { cls: 'lp', label: 'L. Pinky', color: '#f2545b' },
  { cls: 'lr', label: 'L. Ring', color: '#f5a623' },
  { cls: 'lm', label: 'L. Middle', color: '#ffd54a' },
  { cls: 'li', label: 'L. Index', color: '#2dd4bf' },
  { cls: 'ri', label: 'R. Index', color: '#4fc3f7' },
  { cls: 'rm', label: 'R. Middle', color: '#7c9bff' },
  { cls: 'rr', label: 'R. Ring', color: '#c792ea' },
  { cls: 'rp', label: 'R. Pinky', color: '#f27ab0' }
];

function buildVirtualKeyboard() {
  const wrap = $('#virtual-keyboard');
  wrap.innerHTML = '';
  KB_ROWS.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.className = 'vk-row';
    row.forEach(k => {
      const keyEl = document.createElement('div');
      const keyChar = k === 'space' ? ' ' : k;
      const finger = FINGER_MAP[keyChar];
      keyEl.className = 'vk-key' + (k === 'space' ? ' wide' : '') + (finger ? ' finger-' + finger : '');
      keyEl.textContent = k === 'space' ? 'space' : k;
      keyEl.dataset.key = keyChar;
      rowEl.appendChild(keyEl);
    });
    wrap.appendChild(rowEl);
  });
  wrap.style.display = settings.keyboard === 'on' ? 'flex' : 'none';

  // legend, built once
  if (!$('.keyboard-legend')) {
    const legend = document.createElement('div');
    legend.className = 'keyboard-legend';
    legend.innerHTML = FINGER_LEGEND.map(f =>
      `<span><span class="dot" style="background:${f.color}"></span>${f.label}</span>`
    ).join('');
    wrap.parentElement.appendChild(legend);
  }
}
function highlightTargetKey(char) {
  $$('.vk-key').forEach(k => k.classList.remove('target'));
  if (!char) return;
  const lower = char.toLowerCase();
  const match = $$('.vk-key').find(k => k.dataset.key === lower);
  if (match) match.classList.add('target');
}
function flashKey(char, correct) {
  const lower = (char || '').toLowerCase();
  const match = $$('.vk-key').find(k => k.dataset.key === lower);
  if (!match) return;
  match.classList.add(correct ? 'pressed-correct' : 'pressed-wrong');
  setTimeout(() => match.classList.remove('pressed-correct', 'pressed-wrong'), 130);
}

/* ---------------------- Game State ---------------------- */
const Game = {
  mode: 'time',
  difficulty: 'easy',
  category: 'general',
  duration: 30,
  wordcount: 25,

  passage: '',
  chars: [], // {char, state: 'pending'|'correct'|'incorrect'}
  typedCount: 0,
  correctCount: 0,
  incorrectCount: 0,
  totalKeystrokes: 0,

  startTime: null,
  elapsedBeforePause: 0,
  timerHandle: null,
  timeRemaining: 0,
  timeElapsedUp: 0, // for practice count-up

  streak: 0,
  bestStreakMsgAt: 0,

  running: false,
  paused: false,
  finished: false,

  lastPassageIndexByCategory: {},
  wpmSamples: []
};

/* ---------------------- Race Mode State ---------------------- */
const Race = {
  active: false,
  player: 1,
  passage: '',
  p1: null,
  p2: null
};

function pickPassage(category, difficulty) {
  let cat = category;
  if (cat === 'random') {
    cat = CATEGORY_KEYS[Math.floor(Math.random() * CATEGORY_KEYS.length)];
  }
  const pool = (TEXT_DB[cat] && TEXT_DB[cat][difficulty]) ? TEXT_DB[cat][difficulty] : TEXT_DB.general.easy;
  let idx = Math.floor(Math.random() * pool.length);
  const lastKey = cat + difficulty;
  if (pool.length > 1 && Game.lastPassageIndexByCategory[lastKey] === idx) {
    idx = (idx + 1) % pool.length;
  }
  Game.lastPassageIndexByCategory[lastKey] = idx;
  return pool[idx];
}

function buildPassageForMode() {
  if (Game.mode === 'words' || Game.mode === 'race') {
    // gather enough words from repeated passages of category/difficulty
    let words = [];
    let guard = 0;
    while (words.length < Game.wordcount && guard < 30) {
      const p = pickPassage(Game.category, Game.difficulty);
      words = words.concat(p.split(/\s+/));
      guard++;
    }
    return words.slice(0, Game.wordcount).join(' ') + '.';
  }
  if (Game.mode === 'practice') {
    return pickPassage(Game.category, Game.difficulty) + ' ' + pickPassage(Game.category, Game.difficulty);
  }
  // time mode: chain a few passages so we don't run out
  let text = pickPassage(Game.category, Game.difficulty);
  while (text.split(' ').length < 220) {
    text += ' ' + pickPassage(Game.category, Game.difficulty);
  }
  return text;
}

/* ---------------------- Start / Setup ---------------------- */
$('#btn-start').addEventListener('click', () => startGame());

function startGame() {
  Game.mode = settings.mode;
  Game.difficulty = settings.difficulty;
  Game.category = settings.category;
  Game.duration = settings.duration;
  Game.wordcount = Game.mode === 'race' ? 40 : settings.wordcount;

  if (Game.mode === 'race') {
    if (Race.player === 1 && !Race.active) {
      Race.active = true;
      Race.player = 1;
      Race.passage = buildPassageForMode();
      Race.p1 = null;
      Race.p2 = null;
    }
    Game.passage = Race.passage;
  } else {
    Race.active = false;
    Game.passage = buildPassageForMode();
  }

  Game.chars = Game.passage.split('').map(c => ({ char: c, state: 'pending' }));
  Game.typedCount = 0;
  Game.correctCount = 0;
  Game.incorrectCount = 0;
  Game.totalKeystrokes = 0;
  Game.streak = 0;
  Game.startTime = null;
  Game.elapsedBeforePause = 0;
  Game.timeRemaining = Game.mode === 'time' ? Game.duration : 0;
  Game.timeElapsedUp = 0;
  Game.running = false;
  Game.paused = false;
  Game.finished = false;
  Game.wpmSamples = [];

  clearInterval(Game.timerHandle);

  renderTextDisplay();
  updateTimerDisplay();
  updateProgressBar();
  resetLiveStats();
  $('#streak-banner').textContent = '';
  $('#wpm-graph-wrap').hidden = false;
  updateWpmGraph();

  const input = $('#typing-input');
  input.value = '';
  input.disabled = false;

  buildVirtualKeyboard();
  highlightTargetKey(Game.chars[0] ? Game.chars[0].char : '');

  showScreen('game');
  setTimeout(() => input.focus(), 50);
}

function resetLiveStats() {
  $('#stat-wpm').textContent = '0';
  $('#stat-accuracy').textContent = '100%';
  $('#stat-cpm').textContent = '0';
  $('#stat-errors').textContent = '0';
  $('#stat-score').textContent = '0';
}

/* ---------------------- Rendering Text ---------------------- */
function renderTextDisplay() {
  const disp = $('#text-display');
  disp.innerHTML = '';
  const frag = document.createDocumentFragment();
  Game.chars.forEach((c, i) => {
    const span = document.createElement('span');
    span.className = 'ch reveal-in' + (i === 0 ? ' current' : '');
    span.textContent = c.char === ' ' ? '\u00A0' : c.char;
    span.style.animationDelay = Math.min(i * 4, 650) + 'ms';
    frag.appendChild(span);
  });
  disp.appendChild(frag);
  applyReadAheadVeil(0);
  // drop the reveal class once the stagger has played so later state
  // changes (correct/incorrect/current) don't retrigger it
  clearTimeout(renderTextDisplay._cleanup);
  renderTextDisplay._cleanup = setTimeout(() => {
    disp.querySelectorAll('.reveal-in').forEach(el => el.classList.remove('reveal-in'));
  }, 950);
}

function updateCharSpan(index) {
  const disp = $('#text-display');
  const span = disp.children[index];
  if (!span) return;
  span.className = 'ch ' + Game.chars[index].state;
}

function updateCurrentPointer(oldIndex, newIndex) {
  const disp = $('#text-display');
  if (disp.children[oldIndex]) disp.children[oldIndex].classList.remove('current');
  if (disp.children[newIndex]) disp.children[newIndex].classList.add('current');
  applyReadAheadVeil(newIndex);
}

// Text ahead of the caret fades and softens the further it is from
// where the player is typing, so upcoming words look like they're
// still resolving rather than sitting fully-formed on the page.
const VEIL_NEAR = 35;
const VEIL_WINDOW = 140; // only touch spans within this range for performance
function applyReadAheadVeil(currentIndex) {
  const disp = $('#text-display');
  const start = Math.max(currentIndex + 1, 0);
  const end = Math.min(Game.chars.length, currentIndex + VEIL_WINDOW);
  for (let i = start; i < end; i++) {
    if (Game.chars[i].state !== 'pending') continue;
    const span = disp.children[i];
    if (!span) continue;
    const dist = i - currentIndex;
    span.classList.remove('veil-mid', 'veil-far');
    if (dist > VEIL_NEAR * 2.4) span.classList.add('veil-far');
    else if (dist > VEIL_NEAR) span.classList.add('veil-mid');
  }
}

/* ---------------------- Timer ---------------------- */
function beginTimerIfNeeded() {
  if (Game.running) return;
  Game.running = true;
  Game.startTime = Date.now() - Game.elapsedBeforePause * 1000;
  Game.timerHandle = setInterval(tick, 1000);
}

function tick() {
  if (Game.paused || Game.finished) return;
  const elapsed = (Date.now() - Game.startTime) / 1000;

  if (Game.mode === 'time') {
    Game.timeRemaining = Math.max(0, Math.ceil(Game.duration - elapsed));
    updateTimerDisplay();
    if (Game.timeRemaining <= 5 && Game.timeRemaining > 0) {
      $('#game-timer').classList.add('warning');
      SoundEngine.countdown();
    }
    if (Game.timeRemaining <= 0) {
      endGame();
      return;
    }
  } else {
    Game.timeElapsedUp = Math.floor(elapsed);
    updateTimerDisplay();
  }
  recomputeLiveStats(elapsed);
  updateProgressBar();
}

function sampleWpmForGraph(wpm) {
  Game.wpmSamples.push(wpm);
  if (Game.wpmSamples.length > 60) Game.wpmSamples.shift();
  updateWpmGraph();
}

function updateWpmGraph() {
  const line = $('#wpm-graph-line');
  if (!line) return;
  const samples = Game.wpmSamples;
  if (samples.length < 2) { line.setAttribute('points', ''); return; }
  const max = Math.max(...samples, 10);
  const w = 300, h = 60, pad = 4;
  const stepX = (w - pad * 2) / (samples.length - 1);
  const points = samples.map((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - (v / max) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  line.setAttribute('points', points);
}

function updateTimerDisplay() {
  const el = $('#game-timer');
  if (Game.mode === 'time') {
    el.textContent = Game.timeRemaining;
  } else {
    const mins = Math.floor(Game.timeElapsedUp / 60);
    const secs = Game.timeElapsedUp % 60;
    el.textContent = `${mins}:${String(secs).padStart(2, '0')}`;
  }
}

function updateProgressBar() {
  let pct = 0;
  if (Game.mode === 'time') {
    const elapsed = Game.duration - Game.timeRemaining;
    pct = Game.duration > 0 ? (elapsed / Game.duration) * 100 : 0;
  } else if (Game.mode === 'words') {
    pct = (Game.typedCount / Game.chars.length) * 100;
  } else {
    pct = (Game.typedCount / Game.chars.length) * 100;
  }
  $('#progress-fill').style.width = Math.min(100, Math.max(0, pct)) + '%';
}

/* ---------------------- Live Stats ---------------------- */
function recomputeLiveStats(elapsedSecOverride) {
  const elapsedSec = elapsedSecOverride != null ? elapsedSecOverride : (Game.startTime ? (Date.now() - Game.startTime) / 1000 : 0);
  const minutes = Math.max(elapsedSec / 60, 1 / 60);
  const wpm = Math.round((Game.correctCount / 5) / minutes) || 0;
  const cpm = Math.round(Game.correctCount / minutes) || 0;
  const totalTyped = Game.correctCount + Game.incorrectCount;
  const accuracy = totalTyped > 0 ? Math.round((Game.correctCount / totalTyped) * 100) : 100;
  const score = computeScore(wpm, accuracy, Game.correctCount, Game.incorrectCount, Game.difficulty, Game.streak);

  bumpStat('#stat-wpm', wpm);
  bumpStat('#stat-accuracy', accuracy + '%');
  bumpStat('#stat-cpm', cpm);
  $('#stat-errors').textContent = Game.incorrectCount;
  bumpStat('#stat-score', score);

  if (elapsedSecOverride != null) sampleWpmForGraph(wpm);
}

function bumpStat(sel, value) {
  const el = $(sel);
  if (el.textContent !== String(value)) {
    el.textContent = value;
    el.classList.add('bump');
    setTimeout(() => el.classList.remove('bump'), 160);
  }
}

const DIFFICULTY_MULTIPLIER = { easy: 1, medium: 1.2, hard: 1.4, expert: 1.6 };
function computeScore(wpm, accuracy, correct, incorrect, difficulty, streak) {
  const base = (wpm * 2) + (correct * 0.5) - (incorrect * 1.5);
  const accuracyFactor = Math.pow(accuracy / 100, 2); // accuracy matters more than raw speed
  const diffMult = DIFFICULTY_MULTIPLIER[difficulty] || 1;
  const streakBonus = Math.min(streak, 50) * 0.8;
  const score = Math.max(0, Math.round((base * accuracyFactor + streakBonus) * diffMult));
  return score;
}

/* ---------------------- Streak Messages ---------------------- */
const STREAK_MESSAGES = [
  { min: 10, text: 'Nice!' },
  { min: 20, text: 'Great!' },
  { min: 35, text: 'Amazing!' },
  { min: 50, text: 'On Fire! 🔥' },
  { min: 75, text: 'Perfect! ⚡' }
];
function maybeAnnounceStreak() {
  const banner = $('#streak-banner');
  const hit = [...STREAK_MESSAGES].reverse().find(m => Game.streak === m.min);
  if (hit) {
    banner.textContent = `Streak x${Game.streak} — ${hit.text}`;
    banner.classList.remove('show');
    void banner.offsetWidth;
    banner.classList.add('show');
  }
}

/* ---------------------- Typing Input Handling ---------------------- */
const inputEl = $('#typing-input');

inputEl.addEventListener('keydown', (e) => {
  if (Game.finished || Game.paused) { e.preventDefault(); return; }
  // block paste shortcut explicitly (paste event also blocked below)
  if ((e.ctrlKey || e.metaKey) && (e.key === 'v' || e.key === 'V')) { e.preventDefault(); return; }
  if (e.key === ' ') {
    // prevent page scroll on space while allowing character entry via input event
  }
});

['paste', 'copy', 'cut'].forEach(evt => {
  inputEl.addEventListener(evt, (e) => e.preventDefault());
  $('#text-display').addEventListener(evt, (e) => e.preventDefault());
});
document.addEventListener('contextmenu', (e) => {
  if (screens.game.classList.contains('active')) e.preventDefault();
});

inputEl.addEventListener('input', () => {
  if (Game.finished) { inputEl.value = ''; return; }
  if (Game.paused) { inputEl.value = ''; return; }

  const typed = inputEl.value;
  beginTimerIfNeeded();

  // Process only the incremental difference simply: rebuild state from typed string
  processTypedString(typed);
});

function processTypedString(typed) {
  const prevIndex = Game.typedCount;

  // Reset states beyond what's typed (handles backspace)
  const len = Math.min(typed.length, Game.chars.length);

  // Recompute correctness for the full typed range (simple & robust)
  let correct = 0, incorrect = 0;
  for (let i = 0; i < len; i++) {
    const expected = Game.chars[i].char;
    const actual = typed[i];
    if (actual === expected) {
      Game.chars[i].state = 'correct';
      correct++;
    } else {
      Game.chars[i].state = 'incorrect';
      incorrect++;
    }
    updateCharSpan(i);
  }
  // Clear states ahead of current typed length (in case of backspace)
  for (let i = len; i < Game.chars.length; i++) {
    if (Game.chars[i].state !== 'pending') {
      Game.chars[i].state = 'pending';
      updateCharSpan(i);
    }
  }

  // streak: count trailing correct run
  let trailingStreak = 0;
  for (let i = len - 1; i >= 0; i--) {
    if (Game.chars[i].state === 'correct') trailingStreak++;
    else break;
  }
  const newlyTypedChar = typed[len - 1];
  const isNewChar = len > prevIndex;
  if (isNewChar) {
    Game.totalKeystrokes++;
    const wasCorrect = Game.chars[len - 1].state === 'correct';
    if (wasCorrect) { SoundEngine.correct(); } else { SoundEngine.incorrect(); }
    flashKey(newlyTypedChar, wasCorrect);
    Game.streak = wasCorrect ? Game.streak + 1 : 0;
    maybeAnnounceStreak();
  } else if (len < prevIndex) {
    // backspace: recompute streak from state
    Game.streak = trailingStreak;
  }

  Game.typedCount = len;
  Game.correctCount = correct;
  Game.incorrectCount = incorrect;

  updateCurrentPointer(prevIndex === Game.chars.length ? prevIndex : Math.min(prevIndex, Game.chars.length - 1), Math.min(len, Game.chars.length - 1));
  highlightTargetKey(Game.chars[len] ? Game.chars[len].char : '');

  updateProgressBar();
  recomputeLiveStats();

  // completion conditions
  if (Game.mode !== 'practice' && len >= Game.chars.length) {
    endGame();
  } else if (Game.mode === 'words' && len >= Game.chars.length) {
    endGame();
  }
}

/* ---------------------- Pause / Resume / Restart / Quit ---------------------- */
function pauseGame() {
  if (Game.finished || !Game.running) return;
  Game.paused = true;
  Game.elapsedBeforePause = Game.startTime ? (Date.now() - Game.startTime) / 1000 : 0;
  clearInterval(Game.timerHandle);
  inputEl.disabled = true;
  $('#overlay-pause').hidden = false;
}
function resumeGame() {
  Game.paused = false;
  Game.startTime = Date.now() - Game.elapsedBeforePause * 1000;
  Game.timerHandle = setInterval(tick, 1000);
  inputEl.disabled = false;
  $('#overlay-pause').hidden = true;
  inputEl.focus();
}
$('#btn-pause').addEventListener('click', pauseGame);
$('#btn-resume').addEventListener('click', resumeGame);
$('#btn-restart-pause').addEventListener('click', () => { $('#overlay-pause').hidden = true; startGame(); });
$('#btn-quit-pause').addEventListener('click', () => { $('#overlay-pause').hidden = true; quitToHome(); });
$('#btn-quit').addEventListener('click', () => confirmAction('Quit this session and return home?', quitToHome));

function quitToHome() {
  clearInterval(Game.timerHandle);
  Game.finished = true;
  showScreen('home');
}

$('#btn-toggle-kb').addEventListener('click', () => {
  settings.keyboard = settings.keyboard === 'on' ? 'off' : 'on';
  $('#kb-toggle-state').textContent = settings.keyboard.toUpperCase();
  $('#virtual-keyboard').style.display = settings.keyboard === 'on' ? 'flex' : 'none';
  persistSettings();
});

/* ---------------------- End Game / Results ---------------------- */
function endGame() {
  if (Game.finished) return;
  Game.finished = true;
  Game.running = false;
  clearInterval(Game.timerHandle);
  inputEl.disabled = true;

  const elapsedSec = Game.startTime ? (Date.now() - Game.startTime) / 1000 : 0.01;
  const minutes = Math.max(elapsedSec / 60, 1 / 60);
  const wpm = Math.round((Game.correctCount / 5) / minutes) || 0;
  const cpm = Math.round(Game.correctCount / minutes) || 0;
  const totalTyped = Game.correctCount + Game.incorrectCount;
  const accuracy = totalTyped > 0 ? Math.round((Game.correctCount / totalTyped) * 100) : 100;
  const score = computeScore(wpm, accuracy, Game.correctCount, Game.incorrectCount, Game.difficulty, Game.streak);

  SoundEngine.complete();

  const isNewBest = wpm > (bestStats.bestWpm || 0);
  bestStats.gamesPlayed = (bestStats.gamesPlayed || 0) + 1;
  bestStats.bestWpm = Math.max(bestStats.bestWpm || 0, wpm);
  bestStats.bestAccuracy = Math.max(bestStats.bestAccuracy || 0, accuracy);
  bestStats.bestScore = Math.max(bestStats.bestScore || 0, score);
  bestStats.bestCpm = Math.max(bestStats.bestCpm || 0, cpm);
  safeSet(STORAGE_KEYS.best, bestStats);

  if (isNewBest) SoundEngine.personalBest();

  history.push({
    date: new Date().toLocaleDateString(),
    mode: Game.mode,
    difficulty: Game.difficulty,
    wpm, accuracy, score, cpm
  });
  if (history.length > 50) history = history.slice(history.length - 50);
  safeSet(STORAGE_KEYS.history, history);

  if (Game.mode === 'race') {
    handleRaceCompletion({ wpm, cpm, accuracy, score });
    return;
  }

  showResults({ wpm, cpm, accuracy, score, elapsedSec, isNewBest });
}

function handleRaceCompletion(result) {
  if (Race.player === 1) {
    Race.p1 = result;
    Race.player = 2;
    $('#race-final').hidden = true;
    $('#race-handoff').hidden = false;
    $('#race-next-player').textContent = '2';
    $('#race-continue-label').textContent = '2';
    $('#race-handoff-blurb').textContent = "Hand the keyboard to Player 2. Same passage, same difficulty — let's see who's faster.";
    showScreen('race');
  } else {
    Race.p2 = result;
    showRaceResults();
  }
}

function showRaceResults() {
  $('#race-handoff').hidden = true;
  $('#race-final').hidden = false;

  $('#race-p1-wpm').textContent = Race.p1.wpm;
  $('#race-p1-acc').textContent = Race.p1.accuracy + '%';
  $('#race-p1-score').textContent = Race.p1.score;
  $('#race-p2-wpm').textContent = Race.p2.wpm;
  $('#race-p2-acc').textContent = Race.p2.accuracy + '%';
  $('#race-p2-score').textContent = Race.p2.score;

  const col1 = $('#race-col-1'), col2 = $('#race-col-2');
  col1.classList.remove('winner'); col2.classList.remove('winner');

  let winnerText;
  if (Race.p1.score > Race.p2.score) {
    col1.classList.add('winner');
    winnerText = '🏆 Player 1 wins!';
    triggerConfetti();
  } else if (Race.p2.score > Race.p1.score) {
    col2.classList.add('winner');
    winnerText = '🏆 Player 2 wins!';
    triggerConfetti();
  } else {
    winnerText = "It's a tie!";
  }
  $('#race-winner-text').textContent = winnerText;

  Race.active = false;
  Race.player = 1;
  showScreen('race');
}

$('#btn-race-continue').addEventListener('click', () => startGame());
$('#btn-race-again').addEventListener('click', () => { Race.player = 1; Race.active = false; startGame(); });
$('#btn-race-home').addEventListener('click', () => { Race.player = 1; Race.active = false; showScreen('home'); });

function ratingFor(wpm, accuracy) {
  if (wpm >= 90 && accuracy >= 97) return 'Typing Master';
  if (wpm >= 70 && accuracy >= 94) return 'Expert';
  if (wpm >= 50 && accuracy >= 90) return 'Fast';
  if (wpm >= 35) return 'Good';
  if (wpm >= 20) return 'Improving';
  return 'Beginner';
}

let lastResult = null;

function showResults({ wpm, cpm, accuracy, score, elapsedSec, isNewBest }) {
  lastResult = { wpm, cpm, accuracy, score, difficulty: Game.difficulty };

  $('#pb-banner').hidden = !isNewBest;
  if (isNewBest) triggerConfetti();
  $('#performance-rating').textContent = ratingFor(wpm, accuracy);
  $('#res-wpm').textContent = wpm;
  $('#res-accuracy').textContent = accuracy + '%';
  $('#res-cpm').textContent = cpm;
  $('#res-score').textContent = score;
  $('#res-correct').textContent = Game.correctCount;
  $('#res-incorrect').textContent = Game.incorrectCount;
  $('#res-errors').textContent = Game.incorrectCount;
  $('#res-time').textContent = Math.round(elapsedSec) + 's';
  $('#res-difficulty').textContent = Game.difficulty[0].toUpperCase() + Game.difficulty.slice(1);
  $('#player-name').value = '';

  showScreen('results');
}

$('#btn-try-again').addEventListener('click', () => startGame());
$('#btn-change-mode').addEventListener('click', () => showScreen('home'));
$('#btn-back-home').addEventListener('click', () => showScreen('home'));

$('#btn-save-score').addEventListener('click', () => {
  if (!lastResult) return;
  const name = ($('#player-name').value || 'Anonymous').trim().slice(0, 16) || 'Anonymous';
  leaderboard.push({
    name,
    wpm: lastResult.wpm,
    accuracy: lastResult.accuracy,
    score: lastResult.score,
    date: new Date().toLocaleDateString()
  });
  leaderboard.sort((a, b) => b.score - a.score);
  leaderboard = leaderboard.slice(0, 20);
  safeSet(STORAGE_KEYS.leaderboard, leaderboard);
  $('#btn-save-score').textContent = 'Saved ✓';
  setTimeout(() => { $('#btn-save-score').textContent = 'Save'; }, 1500);
});

/* ---------------------- Leaderboard Screen ---------------------- */
function renderLeaderboard() {
  const body = $('#leaderboard-body');
  body.innerHTML = '';
  $('#leaderboard-empty').hidden = leaderboard.length > 0;
  leaderboard.forEach((entry, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${escapeHtml(entry.name)}</td>
      <td>${entry.wpm}</td>
      <td>${entry.accuracy}%</td>
      <td>${entry.score}</td>
      <td>${entry.date}</td>`;
    body.appendChild(tr);
  });
}
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

$('#btn-clear-leaderboard').addEventListener('click', () => {
  confirmAction('Clear the entire leaderboard? This cannot be undone.', () => {
    leaderboard = [];
    safeSet(STORAGE_KEYS.leaderboard, leaderboard);
    renderLeaderboard();
  });
});

/* ---------------------- History Screen ---------------------- */
function renderHistory() {
  const body = $('#history-body');
  body.innerHTML = '';
  $('#history-empty').hidden = history.length > 0;

  // most recent first in table
  [...history].reverse().forEach(entry => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${entry.date}</td>
      <td>${capitalize(entry.mode)}</td>
      <td>${capitalize(entry.difficulty)}</td>
      <td>${entry.wpm}</td>
      <td>${entry.accuracy}%</td>
      <td>${entry.score}</td>`;
    body.appendChild(tr);
  });

  drawHistoryChart();
}
function capitalize(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }

function drawHistoryChart() {
  const line = $('#history-chart-line');
  if (!line) return;
  if (history.length < 2) { line.setAttribute('points', ''); return; }
  const samples = history.slice(-30).map(h => h.wpm);
  const max = Math.max(...samples, 10);
  const w = 600, h = 200, pad = 10;
  const stepX = (w - pad * 2) / (samples.length - 1);
  const points = samples.map((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - (v / max) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  line.setAttribute('points', points);
}

/* ---------------------- Confetti ---------------------- */
function triggerConfetti() {
  if (settings.motion === 'on') return; // respect reduced motion
  const canvas = $('#confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';

  const colors = ['#f5a623', '#2dd4bf', '#f2545b', '#4fc3f7', '#c792ea'];
  const particles = Array.from({ length: 120 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 200,
    y: canvas.height * 0.3,
    vx: (Math.random() - 0.5) * 8,
    vy: Math.random() * -6 - 4,
    size: Math.random() * 6 + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    vr: (Math.random() - 0.5) * 12,
    gravity: 0.25
  }));

  let frame = 0;
  const maxFrames = 130;
  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    frame++;
    if (frame < maxFrames) {
      requestAnimationFrame(step);
    } else {
      canvas.style.display = 'none';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(step);
}

/* ---------------------- Confirm Toast ---------------------- */
let pendingConfirm = null;
function confirmAction(text, onYes) {
  $('#confirm-toast-text').textContent = text;
  $('#confirm-toast').hidden = false;
  pendingConfirm = onYes;
}
$('#confirm-yes').addEventListener('click', () => {
  $('#confirm-toast').hidden = true;
  if (pendingConfirm) pendingConfirm();
  pendingConfirm = null;
});
$('#confirm-no').addEventListener('click', () => {
  $('#confirm-toast').hidden = true;
  pendingConfirm = null;
});

/* ---------------------- Init ---------------------- */
function init() {
  applyTheme();
  applySound();
  applyMotion();
  applySettingsChips();
  renderHomeStats();
  buildHeroKeyboard();
  buildVirtualKeyboard();
}
init();
