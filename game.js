'use strict';

const $ = id => document.getElementById(id);
const BASE_NAMES = ['You', 'Ted', 'Robin', 'Barney'];
const ABILITIES = ['Second Chance', 'Professor Infosaurus', 'Bow hunt instructor', "Daddy's home"];
const POINTS = [100, 60, 30, 0];
const HOST_NAME = 'Marshmallow';
const COHOST_NAME = 'Lilypad';
const WHEEL_LABELS = [['Our','Demise'],['Diaper','Daily Double'],['Birds &','Bees'],['Tooth Fairy','Santa &','Bigfoot'],['Bedtime','Story'],['Learning','to Drive'],['Discipline'],['Potty','Training'],['First','Words'],['Heartbreak'],['First Day','of School'],['Friendship']];
const DIFFICULTY = {
  Easy: [.43, 45],
  Normal: [.59, 30],
  Hard: [.73, 20],
  Legendary: [.85, 15]
};
const ROLE_KEYS = ['player', 'ted', 'robin', 'barney'];

let g = null;
let timer = null;
let spinTimer = null;
let rotation = 0;
let audio = null;
let sound = true;

const shuffle = arr => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const read = (k, d) => {
  try { return JSON.parse(localStorage.getItem('marvin.' + k)) ?? d; }
  catch { return d; }
};
const write = (k, v) => {
  try { localStorage.setItem('marvin.' + k, JSON.stringify(v)); return true; }
  catch { return false; }
};

let stats = read('stats', { games: 0, wins: 0, best: 0, awards: [] });
sound = read('sound', true);

function tone(type = 'click') {
  if (!sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    const notes =
      type === 'win' ? [523, 659, 784, 1047] :
      type === 'bad' ? [180, 130] :
      type === 'reveal' ? [392, 523] : [440];
    notes.forEach((f, i) => {
      const o = audio.createOscillator();
      const v = audio.createGain();
      const t = audio.currentTime + i * .12;
      o.frequency.value = f;
      v.gain.setValueAtTime(.07, t);
      v.gain.exponentialRampToValueAtTime(.001, t + .18);
      o.connect(v); v.connect(audio.destination);
      o.start(t); o.stop(t + .19);
    });
  } catch {}
}

function setSound() { $('sound').textContent = 'Sound: ' + (sound ? 'on' : 'off'); }
$('sound').onclick = () => { sound = !sound; write('sound', sound); setSound(); tone(); };
setSound();

function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function seatName(i) { return i === 0 ? (g?.name || 'You') : BASE_NAMES[i]; }

function svgURI(svg) {
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function avatarURI(kind, label) {
  if(kind === "lilypad") return svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#aa826b"/><path d="M21 39Q17 14 46 12Q76 8 80 37L78 62Q78 75 84 83L16 83Q24 68 21 39" fill="#733a28"/><path d="M8 100Q15 79 38 74H62Q85 79 92 100" fill="#79435d"/><path d="M41 62L40 76 50 84 60 76 59 62" fill="#dfac91"/><path d="M30 30Q50 17 70 30L71 48Q68 65 50 73Q32 65 29 48Z" fill="#efc4a8"/><path d="M29 47Q19 31 30 21Q39 11 51 17Q67 10 76 29Q81 47 71 65L68 76Q71 51 67 32Q53 31 46 22Q40 32 31 36L29 60Q23 77 19 80Q24 61 29 47Z" fill="#9a4c32"/><path d="M52 20Q68 22 71 37M30 25Q24 36 26 48M75 48Q75 65 69 76" fill="none" stroke="#c77c52" stroke-width="2.3" stroke-linecap="round"/><path d="M34 41Q39 37 45 40M55 40Q61 37 66 41" stroke="#874733" stroke-width="1.8" fill="none"/><path d="M34 46Q40 42 45 46M55 46Q61 42 66 46" stroke="#362b29" stroke-width="1.8" fill="none"/><circle cx="40" cy="46" r="2.3" fill="#56765c"/><circle cx="60" cy="46" r="2.3" fill="#56765c"/><path d="M49 46L47 54 51 55" stroke="#b47c65" stroke-width="1.5" fill="none"/><path d="M42 60Q50 64 59 60Q51 70 42 60" fill="#b35c58"/></svg>`);
  if(kind === "marshmallow") return svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#8b8970"/><path d="M5 100Q12 76 37 71H63Q88 76 95 100" fill="#545f78"/><path d="M39 64V76L50 87 61 76V64" fill="#d5a180"/><path d="M35 74L50 86 65 74 68 100H32Z" fill="#bcc4d0"/><path d="M49 85L45 100H55L51 85" fill="#63404b"/><path d="M27 39Q20 36 24 50Q26 57 32 56M73 39Q80 36 76 50Q74 57 68 56" fill="#dfa987"/><path d="M29 30Q50 18 71 30L72 49Q70 64 59 72Q50 78 41 72Q30 64 28 49Z" fill="#edc2a3"/><path d="M28 43Q22 28 31 19Q39 12 51 15Q64 12 72 22Q78 30 71 43L68 30Q54 28 44 24Q38 32 31 33Z" fill="#70503a"/><path d="M34 22Q48 17 61 21" stroke="#997151" stroke-width="2" fill="none"/><path d="M35 41Q40 38 46 41M54 41Q60 38 65 41" stroke="#70503a" stroke-width="2.5" fill="none"/><ellipse cx="41" cy="46" rx="2.5" ry="2.2" fill="#53666b"/><ellipse cx="59" cy="46" rx="2.5" ry="2.2" fill="#53666b"/><path d="M49 46L47 55 51 56M40 60Q50 69 60 60" stroke="#a86d55" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>`);
  if (kind === 'player') return svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="50" fill="#71529b"/><circle cx="50" cy="35" r="17" fill="#e6d9f6"/><path d="M16 91Q19 57 50 57T84 91" fill="#e6d9f6"/></svg>`);
  if (kind === 'ted' || kind === 'robin' || kind === 'barney') {
    const portrait = kind === 'ted' ? `<rect width="100" height="100" fill="#687b85"/>
    <path d="M9 100L13 85Q25 72 42 70H58Q77 73 88 86L92 100" fill="#724c39"/>
    <path d="M40 65L40 75 50 88 61 75 60 65" fill="#dba888"/><path d="M37 74L50 87 63 74 66 100H34Z" fill="#b7a99a"/><path d="M37 73L25 79 38 94 43 84ZM63 73L75 79 62 94 57 84Z" fill="#97694c"/>
    <path d="M29 40Q24 35 25 48Q26 57 32 56M71 40Q77 35 76 48Q74 57 68 56" fill="#e1ae8d"/>
    <path d="M30 30Q50 17 70 30L70 50Q68 63 58 70Q50 75 42 70Q32 63 30 50Z" fill="#edc1a0"/>
    <path d="M29 43Q24 35 27 25L24 22 33 21 30 16 42 18 47 12 54 16 62 14 67 20 73 23Q78 33 70 45L67 31Q59 34 48 25Q42 33 33 32Z" fill="#382c25"/>
    <path d="M34 22Q43 18 48 20M53 19Q64 20 69 26" stroke="#665044" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M35 41Q40 38 45 41M55 41Q60 38 65 41" stroke="#49352b" stroke-width="2.6" fill="none"/>
    <ellipse cx="41" cy="46" rx="2.4" ry="2.2" fill="#3a332a"/><ellipse cx="59" cy="46" rx="2.4" ry="2.2" fill="#3a332a"/>
    <path d="M49 46L47 55 51 56M43 61Q50 65 58 60" stroke="#a56d55" stroke-width="1.7" fill="none" stroke-linecap="round"/>`
    : kind === 'robin' ? `<rect width="100" height="100" fill="#986b80"/>
    <path d="M22 39Q19 14 46 12Q76 8 80 37L78 62Q78 75 86 83L64 88 36 88 15 83Q24 69 22 39Z" fill="#39251e"/>
    <path d="M8 100Q15 79 38 74H62Q85 79 92 100" fill="#285d58"/>
    <path d="M41 62L40 76 50 84 60 76 59 62" fill="#dfac91"/>
    <path d="M30 30Q50 17 70 30L71 48Q68 65 50 73Q32 65 29 48Z" fill="#efc4a8"/>
    <path d="M29 47Q19 31 30 21Q39 11 51 17Q67 10 76 29Q81 47 71 65L67 75Q70 51 67 32Q53 31 46 22Q40 32 31 36L29 60Q23 77 19 80Q24 61 29 47Z" fill="#493026"/>
    <path d="M52 20Q68 22 71 37M30 25Q24 36 26 48M75 48Q75 65 69 76" fill="none" stroke="#80533e" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M34 41Q39 37 45 40M55 40Q61 37 66 41" stroke="#624335" stroke-width="1.8" fill="none"/>
    <path d="M34 46Q40 42 45 46M55 46Q61 42 66 46" stroke="#362b29" stroke-width="1.8" fill="none"/>
    <circle cx="40" cy="46" r="2.3" fill="#47716d"/><circle cx="60" cy="46" r="2.3" fill="#47716d"/>
    <path d="M49 46L47 54 51 55" stroke="#b47c65" stroke-width="1.5" fill="none"/><path d="M43 61Q50 65 58 60Q51 69 43 61" fill="#a95050"/><circle cx="30" cy="59" r="1.8" fill="#e9c78b"/><circle cx="70" cy="59" r="1.8" fill="#e9c78b"/>`
    : `<rect width="100" height="100" fill="#76739a"/>
    <path d="M10 100L15 84Q28 72 43 70H57Q74 72 86 84L90 100" fill="#23252c"/>
    <path d="M42 64L42 76 50 86 58 76 58 64" fill="#e1b292"/><path d="M37 74L50 86 63 74 66 100H34Z" fill="#f0f0f0"/><path d="M49 73h2l4 13-5 9-5-9z" fill="#9b2127"/>
    <path d="M29 39Q24 34 25 47Q26 56 32 55M71 39Q76 34 75 47Q74 56 68 55" fill="#e1b08e"/>
    <path d="M30 30Q50 17 70 30L70 49Q68 63 58 70Q50 75 42 70Q32 63 30 49Z" fill="#efc3a3"/>
    <path d="M27 38Q28 23 40 17Q54 11 70 20Q74 23 75 31Q65 25 53 25Q41 25 30 31Z" fill="#d4b16c"/>
    <path d="M34 22Q43 18 50 18Q60 18 68 24" stroke="#ead6a1" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M35 41Q40 38 45 41M55 41Q60 38 65 41" stroke="#6a4b37" stroke-width="2.2" fill="none"/>
    <ellipse cx="41" cy="46" rx="2.35" ry="2.2" fill="#383028"/><ellipse cx="59" cy="46" rx="2.35" ry="2.2" fill="#383028"/>
    <path d="M49 46L47 54 51 55M43 61Q50 65 58 60" stroke="#ab745a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    return svgURI(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${portrait}</svg>`);
  }
  const defs = {
    player: {
      bg1:'#7a58aa', bg2:'#271b34', skin:'#efc9a9', hair:'#5a3722', shirt:'#456fa6',
      face:'<path d="M24 38c3-15 14-24 27-24 14 0 26 8 30 22-10-7-20-9-29-9s-18 2-28 11z" fill="#5a3722"/>'
    },
    ted: {
      bg1:'#6880ab', bg2:'#231c30', skin:'#efcaac', hair:'#6a4b35', shirt:'#385b84',
      face:'<path d="M23 38c2-14 14-23 28-23 11 0 21 5 27 15-6-2-12-3-16-3-3 0-8-4-15-4-11 0-18 6-21 15-1-1-2-1-3 0z" fill="#6a4b35"/><path d="M37 47h8M55 47h8" stroke="#5c3a2f" stroke-width="1.8" stroke-linecap="round"/>'
    },
    robin: {
      bg1:'#93536b', bg2:'#221824', skin:'#efc5a7', hair:'#472521', shirt:'#2d6c63',
      face:'<path d="M21 37c3-16 14-25 29-25 14 0 25 9 29 24-3-4-7-7-10-8-1 15-11 32-19 40H38c-8-7-18-24-17-39-4 2-7 4-10 8z" fill="#472521"/>'
    },
    barney: {
      bg1:'#7c7395', bg2:'#241c30', skin:'#f0c9a7', hair:'#ceb16f', shirt:'#24252d',
      face:'<path d="M23 38c2-15 14-24 29-24 13 0 24 8 28 22-8-5-17-7-28-7-10 0-20 2-29 9z" fill="#c7a35b"/><path d="M36 18c5-4 10-6 16-6 7 0 13 2 18 7-5-1-12-1-18-1-5 0-11 0-16 0z" fill="#e2c98d" opacity=".65"/>'
    }
  }[kind];

  const outfit = kind === 'barney'
    ? '<path d="M23 100c4-18 14-29 29-29 14 0 24 11 28 29" fill="#24252d"/><path d="M42 72h16l6 28H36z" fill="#ffffff"/><path d="M49 72h2l5 14-6 11-6-11z" fill="#8d1f24"/>'
    : kind === 'robin'
    ? '<path d="M22 100c5-18 15-29 29-29 12 0 22 11 27 29" fill="#2d6c63"/><path d="M33 74h34l5 26H28z" fill="#355950"/>'
    : kind === 'ted'
    ? '<path d="M22 100c4-18 15-29 29-29 13 0 23 11 27 29" fill="#385b84"/><path d="M38 74h26l5 26H33z" fill="#dbe7f2" opacity=".22"/>'
    : '<path d="M22 100c4-18 15-29 29-29 13 0 23 11 27 29" fill="#456fa6"/><path d="M38 74h26l5 26H33z" fill="#dbe7f2" opacity=".18"/>';

  return svgURI(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="${label}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${defs.bg1}"/>
          <stop offset="1" stop-color="${defs.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="50" fill="url(#g)"/>
      <ellipse cx="50" cy="94" rx="34" ry="12" fill="#00000020"/>
      ${outfit}
      <ellipse cx="50" cy="47" rx="20.5" ry="24" fill="${defs.skin}"/>
      <circle cx="43" cy="47" r="2.25" fill="#261b18"/>
      <circle cx="57" cy="47" r="2.25" fill="#261b18"/>
      <path d="M41 58c4 3 14 3 18 0" stroke="#9d614e" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M44 54h12" stroke="#dca189" stroke-width="1.1" opacity=".65" stroke-linecap="round"/>
      ${defs.face}
      <circle cx="82" cy="82" r="12" fill="#00000026"/>
      <text x="82" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#fff8eb">${label}</text>
    </svg>
  `);
}
function buildWheel() {
  const n = CATEGORIES.length, step = 360/n, colors = ['#9f3e47','#a56d20','#355a8f','#36735a','#7d4f88','#aa5535','#2f6f77','#615181','#a34663','#416e95','#8b6539','#477c55'];
  const point = a => [200+190*Math.sin(a*Math.PI/180),200-190*Math.cos(a*Math.PI/180)].join(' ');
  $('wheel').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%" aria-label="Category wheel">${WHEEL_LABELS.map((lines,i)=>`<g><path d="M200 200 L${point(i*step-step/2)} A190 190 0 0 1 ${point(i*step+step/2)} Z" fill="${colors[i]}" stroke="#e9c779" stroke-width="1.5"/><g transform="rotate(${i*step} 200 200)"><text x="200" y="${64-(lines.length-1)*7}" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="12" font-weight="700">${lines.map((l,k)=>`<tspan x="200" dy="${k?14:0}">${l.replace(/&/g,'&amp;')}</tspan>`).join('')}</text></g></g>`).join('')}<circle cx="200" cy="200" r="190" fill="none" stroke="#d7ad5a" stroke-width="10"/></svg>`;
}
buildWheel();

function save() { return write('save', g); }
function screen(id) { ['setup', 'game', 'end'].forEach(s => $(s).hidden = s !== id); }

function menu() {
  clearInterval(timer);
  clearTimeout(spinTimer);
  screen('setup');
  $('resume').hidden = !read('save', null);
  $('stats').textContent = `Games: ${stats.games} • Wins: ${stats.wins} • Best: ${stats.best} points` +
    (stats.awards.length ? ` • Achievements: ${stats.awards.join(', ')}` : '');
}

function start() {
  g = {
    name: $('name').value.trim() || 'You',
    difficulty: $('difficulty').value,
    length: Number($('length').value),
    round: 0,
    scores: [0, 0, 0, 0],
    used: [false, false, false, false],
    seen: [],
    phase: 'wheel',
    starter: Math.floor(Math.random() * 4),
    perfect: true,
    lightningLast: false,
    results: [],
    tieCount: 0,
    timedOut: false
  };
  screen('game');
  prepare();
}

function prepare() {
  clearInterval(timer);
  g.round++;
  g.selected = null;
  g.revised = false;
  g.q = null;
  g.results = [];
  g.phase = g.round <= g.length ? 'wheel' : 'ready';
  if (g.round === g.length + 1) {
    g.lightningLast = g.scores[0] === Math.min(...g.scores) && g.scores[0] < Math.max(...g.scores);
  }
  if (g.round === g.length + 1) { g.phase = 'lightningIntro'; tone('win'); save(); render(); return; }
  if (g.phase === 'ready') { chooseQuestion(null, 2); return; }
  save();
  render();
}

function pick(cat) {
  let available = BANK.map((q, i) => ({ q, i })).filter(x => x.i < LIGHTNING_START && !g.seen.includes(x.i) && (cat === null || x.q[0] === cat));
  if (!available.length && cat !== null) available = BANK.map((q,i)=>({q,i})).filter(x=>x.q[0]===cat);
  if (!available.length) available = BANK.map((q, i) => ({ q, i })).filter(x => !g.seen.includes(x.i));
  if (!available.length) { g.seen = []; return pick(cat); }
  return available[Math.floor(Math.random() * available.length)];
}

function chooseQuestion(cat, mult) {
  const rapid = g.round > g.length && g.round <= g.length + 5;
  const pool = BANK.map((q,i)=>({q,i})).filter(x=>x.i>=LIGHTNING_START && !g.seen.includes(x.i));
  const p = rapid && pool.length ? pool[Math.floor(Math.random()*pool.length)] : pick(cat === 1 ? null : cat);
  g.seen.push(p.i);
  g.q = p.i;
  g.category = cat === 1 ? 1 : p.q[0];
  g.mult = mult;
  g.order = shuffle([0, 1, 2, 3]);
  g.phase = 'answer';
  g.selected = null;
  g.remaining = g.round > g.length ? 10 : DIFFICULTY[g.difficulty][1];
  g.botChoices = [1, 2, 3].map(i => botChoice(i, p.q[0]));
  save();
  render();
  clock();
}

function botChoice(i, category) {
  const base = DIFFICULTY[g.difficulty][0];
  const bonus = i === 1
    ? ([0, 3, 4].includes(category) ? .12 : -.02)
    : i === 2
    ? ([5, 6].includes(category) ? .16 : -.03)
    : ([2, 4].includes(category) ? .12 : -.13);
  const p = Math.max(.12, Math.min(.94, base + bonus));
  const weights = [p, (1-p)*.55, (1-p)*.27, (1-p)*.18];
  const voices = ANSWER_VOICES[g.q];
  if (voices) { const preferred = voices.indexOf(ROLE_KEYS[i]); if (preferred >= 0) weights[preferred] *= 1.65; }
  let r = Math.random() * weights.reduce((a,b)=>a+b,0);
  for (let rank=0;rank<4;rank++) { r-=weights[rank]; if (r<0) return rank; }
  return 3;
}

function spin() {
  if (g.phase !== 'wheel') return;
  const cat = Math.floor(Math.random() * CATEGORIES.length);
  g.phase = 'spinning';
  g.pending = cat;
  save();
  render();
  rotation = (Math.floor(rotation / 360) + 4) * 360 + ((CATEGORIES.length - cat) % CATEGORIES.length) * (360 / CATEGORIES.length);
  $('wheel').style.transform = `rotate(${rotation}deg)`;
  tone();
  spinTimer = setTimeout(() => chooseQuestion(cat, cat === 1 ? 2 : 1), 2300);
}

function clock() {
  clearInterval(timer);
  if (g.phase !== 'answer') return;
  const deadline = Date.now() + g.remaining * 1000;
  timer = setInterval(() => {
    g.remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    $('timer').textContent = g.remaining + 's';
    if (!g.remaining) {
      clearInterval(timer);
      g.selected = 3;
      g.timedOut = true;
      reveal();
    } else {
      save();
    }
  }, 200);
}

function select(rank) {
  if (g.phase !== 'answer') return;
  g.selected = rank;
  g.phase = 'locked';
  clearInterval(timer);
  tone();
  save();
  if (g.round > g.length) reveal();
  else render();
}

function secondChance() {
  if (g.phase !== 'locked' || g.used[0] || g.round > g.length) return;
  g.used[0] = true;
  g.revised = true;
  g.phase = 'answer';
  g.selected = null;
  g.remaining = Math.max(5, g.remaining);
  save();
  render();
  clock();
}

const QUOTES = {
  ted: [
    'That feels like the most thoughtful way to handle it.',
    'I feel pretty good about that one.',
    'Okay, maybe I made that more complicated than it needed to be.',
    'Yeah... that answer really did not come together.'
  ],
  robin: [
    'Practical, calm, and effective. That is the move.',
    'Not perfect, but it gets the job done.',
    'A little blunt, maybe, but I stand by it.',
    'All right, that one got away from me.'
  ],
  barney: [
    'Boom. Responsible and impressive. That is range.',
    'Solid answer. Respectable, even.',
    'Risky? Sure. But I still kind of like it.',
    'In my defense, it sounded much better in my head.'
  ]
};

function quoteFor(i, rank) {
  if (i === 0) return g.timedOut ? 'You ran out of time.' : 'Your answer is locked in.';
  return QUOTES[ROLE_KEYS[i]][rank];
}

function lilyLine() {
  const playerRank = g.results?.[0]?.rank ?? 3;
  if (g.timedOut) return 'Time was not on your side there. The best answer was the calm, thoughtful one.';
  if (playerRank === 0) return 'That was warm, grounded, and very Marvin-friendly.';
  if (playerRank === 1) return 'Good instincts. Not the strongest answer, but still a solid one.';
  if (playerRank === 2) return 'There is something workable in there, even if it needs a little more thought.';
  return 'Okay, not quite what we had in mind. I’d go with: ' + BANK[g.q][2];
}

function reveal() {
  if (!['locked', 'answer'].includes(g.phase)) return;
  clearInterval(timer);
  const choices = [g.selected ?? 3, ...g.botChoices];
  const before = [...g.scores];

  g.results = choices.map((choice, i) => {
    let rank = choice;
    let ability = '';
    let mult = g.mult;

    if (i && g.round <= g.length && !g.used[i]) {
      if (i === 1 && rank === 0 && Math.random() < .30) { mult *= 2; ability = ABILITIES[i]; }
      if (i === 2 && before[i] === Math.min(...before) && rank <= 1 && Math.random() < .55) { mult *= 2; ability = ABILITIES[i]; }
      if (i === 3 && rank >= 2 && Math.random() < .65) { rank = botChoice(i, BANK[g.q][0]); ability = ABILITIES[i]; }
      if (ability) g.used[i] = true;
    }

    const score = POINTS[rank] * mult;
    g.scores[i] += score;
    return { rank, score, ability };
  });

  g.perfect = g.perfect && choices[0] === 0;
  g.phase = 'reveal';
  tone((g.results[0]?.rank ?? 3) === 0 ? 'reveal' : 'bad');
  save();
  render();
}

function next() {
  if (g.phase === 'lightningIntro') { chooseQuestion(null, 2); return; }
  if (g.phase !== 'reveal') return;
  if (g.round >= g.length + 5) {
    const max = Math.max(...g.scores);
    if (g.scores.filter(s => s === max).length === 1) { finish(); return; }
    if (g.tieCount >= 10) { finish(); return; }
    g.tieCount++;
  }
  g.timedOut = false;
  prepare();
}

function finish() {
  clearInterval(timer);
  const max = Math.max(...g.scores);
  const winners = g.scores.map((s, i) => s === max ? i : -1).filter(i => i >= 0);
  const won = winners.length === 1 && winners[0] === 0;

  stats.games++;
  if (won) stats.wins++;
  stats.best = Math.max(stats.best, g.scores[0]);

  const newAwards = [];
  const award = (condition, label) => {
    if (condition && !stats.awards.includes(label)) {
      stats.awards.push(label);
      newAwards.push(label);
    }
  };

  award(won && g.difficulty === 'Legendary', 'Legendary');
  award(g.scores[0] > g.scores[1], 'Have You Met Ted?');
  award(won && g.lightningLast, 'Challenge Accepted');
  award(g.perfect, 'The Perfect Godparent');
  award(won && g.scores[0] - g.scores[2] >= 500, 'Nobody Asked You, Patrice!');
  award(stats.wins >= 10, 'The Playbook');
  award(won && g.tieCount > 0, 'Slap Bet');
  award(stats.games >= 50, 'The MacLaren’s Regular');
  award(won, 'The Gang');

  write('stats', stats);
  write('save', null);
  screen('end');

  $('winner').textContent = winners.length > 1
    ? 'Joint winners: ' + winners.map(i => seatName(i)).join(' & ')
    : seatName(winners[0]) + ' is Marvin’s godparent!';

  $('ranking').replaceChildren();
  g.scores.map((s, i) => ({ s, i })).sort((a, b) => b.s - a.s).forEach(({ s, i }, j) => {
    const d = document.createElement('div');
    d.className = 'result';
    d.textContent = `${j + 1}. ${seatName(i)} — ${s} points`;
    $('ranking').append(d);
  });

  $('awards').textContent = newAwards.length
    ? 'Achievements unlocked: ' + newAwards.join(', ')
    : won ? 'Congratulations!' : 'Challenge accepted? Try again!';
  tone('win');
}

function seatStatus(i) {
  if (!g) return '';
  const spinner = (g.starter + g.round - 1) % 4;
  if (['wheel', 'spinning'].includes(g.phase)) {
    if (i === spinner) return g.phase === 'spinning' ? 'Spinning the wheel' : 'At the wheel';
    return 'Watching';
  }
  if (g.phase === 'answer' || g.phase === 'locked') {
    if (i === 0) return g.phase === 'locked' ? 'Locked in' : 'Choosing';
    return 'Thinking';
  }
  if (g.phase === 'reveal' && g.results[i]) return `Round result: +${g.results[i].score}`;
  return g.used[i] ? 'Ability used' : 'Ready';
}

function renderSeats() {
  const spinner = g && ['wheel', 'spinning'].includes(g.phase) ? (g.starter + g.round - 1) % 4 : -1;
  for (let i = 0; i < 4; i++) {
    const seat = $(`seat${i}`);
    seat.classList.toggle('active', i === spinner);
    const initial = seatName(i).trim().charAt(0).toUpperCase() || BASE_NAMES[i][0];
    seat.innerHTML = `
      <img class="avatar" src="${avatarURI(ROLE_KEYS[i], initial)}" alt="${escapeHTML(seatName(i))} avatar">
      <div class="seat-meta">
        <strong>${escapeHTML(seatName(i))}</strong>
        <span class="score">${g.scores[i]}</span>
        <span class="ability">${g.used[i] ? `${ABILITIES[i]} used` : ABILITIES[i]}</span>
        <span class="status">${seatStatus(i)}</span>
      </div>
    `;
  }
}

function render() {
  renderSeats();
  $('marshAvatar').src = avatarURI('marshmallow');
  $('lilyAvatar').src = avatarURI('lilypad');
  $('speakerAvatar').src = avatarURI('marshmallow');
  const finale = g.round > g.length;
  $('game').classList.toggle('finale', finale);
  $('game').classList.toggle('judging', g.phase === 'reveal');
  $('lightningTable').hidden = !finale;
  $('lightningProgress').textContent = g.round > g.length+5 ? 'Tie-break' : `${Math.max(0,g.round-g.length)} / 5`;
  $('wheelArea').querySelector('.wheelwrap').hidden = finale;

  const regular = g.round <= g.length;
  $('round').textContent = regular
    ? `Round ${g.round} / ${g.length}`
    : g.round <= g.length + 5
    ? `Lightning ${g.round - g.length} / 5`
    : `Sudden death ${g.tieCount}`;

  $('timer').textContent = g.phase === 'answer' ? g.remaining + 's' : '';

  const showWheel = ['wheel', 'spinning'].includes(g.phase);
  $('wheelArea').hidden = false;
  if (!showWheel && regular) { const step = 360 / CATEGORIES.length; $('wheel').style.transform = `rotate(${Math.floor(rotation/360)*360 + ((CATEGORIES.length-g.category)%CATEGORIES.length)*step}deg)`; }
  $('spin').hidden = !showWheel;
  $('spin').disabled = g.phase === 'spinning';
  $('show').hidden = g.phase !== 'locked';
  $('change').hidden = g.phase !== 'locked' || g.used[0] || !regular;
  $('next').hidden = !['reveal','lightningIntro'].includes(g.phase);
  $('next').textContent = g.round >= g.length + 5 ? 'Final results / tie-break' : g.round === g.length ? 'Enter lightning round' : 'Next round';

  $('answers').replaceChildren();
  $('reveal').replaceChildren();
  $('question').textContent = '';

  if (g.phase === 'lightningIntro') {
    $('host').textContent = 'Marshmallow: All right, gang! Time for the lightning round.';
    $('question').textContent = 'Five questions. Ten seconds each. Double points. Ready?';
    $('next').textContent = 'Start lightning round';
    return;
  }
  if (showWheel) {
    $('host').textContent = `${HOST_NAME}: ${seatName((g.starter + g.round - 1) % 4)}, SPIN! THAT! WHEEL!`;
    return;
  }

  const q = BANK[g.q];
  const header = regular ? CATEGORIES[g.category] : 'Lightning round';
  $('host').textContent = `${HOST_NAME}: ${header}${g.mult === 2 ? ' — double points on this one.' : ' — let’s hear your best answer.'}`;
  $('question').textContent = q[1];

  g.order.forEach((rank, i) => {
    const b = document.createElement('button');
    b.className = 'answer' +
      (g.selected === rank ? ' selected' : '') +
      (g.phase === 'reveal' && rank === 0 ? ' best' : '');
    b.textContent = `${String.fromCharCode(65 + i)}. ${q[rank + 2]}`;
    b.disabled = g.phase !== 'answer';
    b.onclick = () => select(rank);
    $('answers').append(b);
  });

  if (g.phase === 'locked') {
    $('reveal').textContent = g.revised
      ? 'Answer changed. Reveal the results when you are ready.'
      : 'Answer locked. Reveal the results or use your Second Chance.';
  }

  if (g.phase === 'reveal') {
    g.results.forEach((r, i) => {
      const d = document.createElement('div');
      d.className = 'result';
      const role = ROLE_KEYS[i];
      d.innerHTML = `
        <div class="result-head">
          <img class="result-avatar" src="${avatarURI(role, seatName(i).trim().charAt(0).toUpperCase())}" alt="${escapeHTML(seatName(i))} avatar">
          <strong>${escapeHTML(seatName(i))}</strong>
          <span>+${r.score}</span>
        </div>
        <div>${q[r.rank + 2]}</div>
        <span class="result-quote">${quoteFor(i, r.rank)}</span>
      `;
      $('reveal').append(d);
    });

    const l = document.createElement('p');
    l.className = 'reveal-note';
    const portrait = document.createElement('img'); portrait.className = 'result-avatar'; portrait.src = avatarURI('lilypad'); portrait.alt = 'Lilypad'; l.append(portrait, document.createTextNode(`${COHOST_NAME}: ${lilyLine()}`));
    $('reveal').append(l);
  }
}

$('start').onclick = start;
$('spin').onclick = spin;
$('show').onclick = reveal;
$('change').onclick = secondChance;
$('next').onclick = next;
$('again').onclick = menu;
$('exit').onclick = () => {
  if (g.phase === 'spinning') g.phase = 'wheel';
  const ok = save();
  menu();
  if (!ok) alert('Browser storage is unavailable; this session could not be saved.');
};
$('resume').onclick = () => {
  g = read('save', null);
  if (!g) return;
  screen('game');
  if (g.phase === 'spinning') g.phase = 'wheel';
  render();
  if (g.phase === 'answer') clock();
};

menu();
