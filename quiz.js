/* Bubi's daily film quiz: five films in emojis, new at midnight India time. */
'use strict';
{
const $ = q => document.querySelector(q), app = $('#app');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, INK = '#2A1036', SKIN = '#FFB41F';
/* ---------- drawing ---------- */
const st = (w = 8) => `fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const eyes = (r = 27, p = 12, lid = 0) => `<g class="eyes"><circle cx="117" cy="140" r="${r}" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="203" cy="140" r="${r}" fill="#fff" stroke="${INK}" stroke-width="6"/><g class="pup"><circle cx="117" cy="140" r="${p}" fill="${INK}"/><circle cx="203" cy="140" r="${p}" fill="${INK}"/></g>${lid ? `<path d="M88 136a29 29 0 0 1 58 0zM174 136a29 29 0 0 1 58 0z" fill="#F09A00" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` : ''}</g>`;
const FACE = {
  calm: eyes(27, 12, 1) + `<path d="M138 192q22 8 44 0" ${st()}/>`,
  flat: eyes(27, 12, 1) + `<path d="M138 194h44" ${st()}/>`,
  smug: eyes(27, 12, 1) + `<path d="M134 188q30 20 54-6" ${st()}/>`,
  shock: eyes(33, 9) + `<ellipse cx="160" cy="200" rx="13" ry="18" fill="${INK}"/><path d="M92 92q22-14 44-2M184 90q22-12 44 2" ${st()}/>`,
  laugh: `<path d="M92 146q25-30 50 0M178 146q25-30 50 0" ${st(9)}/><path d="M116 176h88q-4 48-44 48t-44-48z" fill="${INK}"/><path d="M136 212q24-18 48 1-10 11-24 11t-24-12z" fill="#FF6A55"/>`,
  angry: eyes(27, 12) + `<path d="M84 98l54 22M236 98l-54 22" ${st(11)}/><path d="M134 204q26-20 52 0" ${st()}/>`,
  sad: eyes(27, 14) + `<path d="M90 112l40-16M230 112l-40-16" ${st()}/><path d="M136 206q24-22 48 0" ${st()}/>`,
  sleep: `<path d="M92 142q25 20 50 0M178 142q25 20 50 0" ${st(9)}/><ellipse cx="160" cy="194" rx="11" ry="9" fill="${INK}"/>`,
  love: `<path d="M92 146q25-30 50 0M178 146q25-30 50 0" ${st(9)}/><path d="M130 184q30 30 60 0" ${st()}/><g fill="#FF6F91"><ellipse cx="82" cy="180" rx="17" ry="11"/><ellipse cx="238" cy="180" rx="17" ry="11"/></g>`,
  sick: `<path d="M98 124l38 34M136 124l-38 34M184 124l38 34M222 124l-38 34" ${st(9)}/><path d="M130 198q8-10 15 0t15 0 15 0 15 0" ${st()}/>`
};
const PROP = {
  tash: `<path d="M160 178q-20-20-46-4-14 10-26 4 8 26 38 24 24-2 34-16 10 14 34 16 30 2 38-24-12 6-26-4-26-16-46 4z" fill="${INK}"/><path d="M108 58h104l-12-46h-80z" fill="${INK}"/><path d="M84 60h152" ${st(13)}/>`,
  sweat: `<path d="M250 84q16 24 0 34-18-10 0-34zM268 128q13 20 0 28-15-8 0-28z" fill="#3D8BFF" stroke="${INK}" stroke-width="5"/>`,
  note: n => `<g transform="rotate(-9 160 250)"><rect x="90" y="222" width="140" height="66" rx="5" fill="#8FD6A5" stroke="${INK}" stroke-width="7"/><text x="160" y="269" text-anchor="middle" font-family="Gab,sans-serif" font-weight="800" font-size="40" fill="${INK}">₹${n}</text></g>`,
  mum: `<circle cx="160" cy="24" r="34" fill="${INK}"/><path d="M56 120Q70 44 160 42t104 78q-40-48-104-50T56 120z" fill="${INK}"/><circle cx="160" cy="106" r="8" fill="#D3203B"/><g fill="none" stroke="${INK}" stroke-width="7"><circle cx="117" cy="140" r="39"/><circle cx="203" cy="140" r="39"/><path d="M156 138h8"/></g>`,
  phone: `<rect x="250" y="126" width="40" height="78" rx="9" fill="${INK}" transform="rotate(12 270 165)"/>`,
  tears: `<path d="M106 170q-14 50-10 110h24q4-60 0-110zM200 170q-6 50-2 110h24q4-60-8-110z" fill="#2F7BE8"/>`,
  ring: `<path d="M22 250q138 52 276 0v44q-138 52-276 0z" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M62 262l34 9v46l-34-9zM224 271l34-9v46l-34 9z" fill="#E5322D"/>`,
  shades: `<path d="M74 104h172l-5 38q-6 34-38 34-32 0-37-36h-12q-5 36-37 36-32 0-38-34z" fill="${INK}"/><path d="M94 118h26l-15 34zM182 118h26l-15 34z" fill="#fff" opacity=".35"/>`,
  scarf: `<g class="scarf"><path d="M250 246q60-34 96-8t74-22l-6 52q-40 30-74 10t-84 8z" fill="#E5322D" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></g><path d="M34 232q126 46 252 0v34q-126 46-252 0z" fill="#E5322D" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`,
  tie: `<path d="M144 232h32l-7 20 15 54-24 30-24-30 15-54z" fill="#D3203B" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`,
  wig: `<path d="M50 190Q30 40 160 32t110 158q-24 16-38-4 10-76-72-84-82 8-72 84-14 20-38 4z" fill="#fff" stroke="${INK}" stroke-width="7"/>`,
  box: n => `<path d="M14 66h292v276H14z" fill="#C98F55" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M14 66l40-34h212l40 34" fill="#DDA76E" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><path d="M136 66h48v62h-48z" fill="#EBC79A"/><text x="160" y="270" text-anchor="middle" font-family="Gab,sans-serif" font-weight="800" font-size="40" fill="${INK}">NO BUBI</text>${['', 'M60 68l24 60-18 34 30 40', 'M262 68l-30 50 26 40-34 34', 'M20 220l60 10 20 40 40-20 30 50'].slice(0, n).map(d => d && `<path d="${d}" ${st(9)}/>`).join('')}`
};
const BODY = 'M160 36c82 0 122 58 126 144 3 62 1 108-3 164H37c-4-56-6-102-3-164C38 94 78 36 160 36z';
const plaster = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-27" y="-10" width="54" height="20" rx="10" fill="#FFE2C2" stroke="${INK}" stroke-width="5"/><path d="M-7-3v6M0-3v6M7-3v6" ${st(3)}/></g>`;
const stitch = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-30 0h60M-20-9v18M-7-9v18M7-9v18M20-9v18" ${st(5)}/></g>`;
function wear(w, back) {
  if (!w) return '';
  const hair = w >= 3 ? `<path d="M118 46l-14-34 24 20 4-34 18 30 16-36 8 36 24-24-6 34 26-10-20 26" fill="${INK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` : '';
  if (back) return hair;
  return hair
    + (w >= 5 ? `<g clip-path="url(#bb)"><path d="M20 98L300 58v30L20 128z" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M60 98l14 22M104 91l14 23M150 84l14 24M200 77l14 24M246 70l14 24" ${st(3)}/></g><circle cx="216" cy="88" r="9" fill="#E5322D"/>` : plaster(164, 68, -9))
    + (w >= 2 ? `<path d="M57 60l38-22 12 20-42 28z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M70 178l26-10M66 192l30-10" ${st(5)}/>` : '')
    + (w >= 4 ? `<circle cx="203" cy="142" r="41" fill="#A65FC4" opacity=".8"/><path d="M98 176q19 13 38 0" ${st(5)}/>` : '')
    + (w >= 5 ? stitch(96, 262, -18) + plaster(238, 226, -38) : w >= 3 ? stitch(238, 238, 16) : '');
}
function draw(mood = 'calm', props = [], back = false, w = 0) {
  if (props[0] === 'mum' || props[0] === 'wig') w = 0;
  const p = props.map(x => { const [k, v] = x.split(':'); return v ? PROP[k](v) : PROP[k]; }).join('');
  const up = mood === 'shock' || mood === 'laugh';
  const arms = up ? `<path d="M42 210Q0 190 4 146M278 210q42-20 38-64" ${st(20)}/><path d="M42 210Q0 190 4 146M278 210q42-20 38-64" fill="none" stroke="${SKIN}" stroke-width="7" stroke-linecap="round"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="340" viewBox="0 0 320 340" aria-hidden="true"><g class="skin">${arms}<path d="M76 84Q46 26 74 16q28-6 42 34M244 84q30-58 2-68-28-6-42 34" fill="${SKIN}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${w >= 5 ? `<clipPath id="bb"><path d="${BODY}"/></clipPath>` : ''}<path d="${BODY}" fill="${SKIN}" stroke="${INK}" stroke-width="8"/>${wear(w, back)}${back ? `<path d="M160 268q40-10 34-40t-32-12q-18 10-6 26" ${st(9)}/>` : ''}</g>${back ? '' : FACE[mood]}${p}</svg>`;
}



const { films, sets } = window.BUBI_FILMS, EXTRA = 7, DAY1 = Date.parse('2026-12-26'), GROUND = ['#FF9DBB', '#8FD3C8', '#FFD75E', '#A9C8FF', '#FF9A7A'];
const clock = () => Date.now() + 5.5 * 36e5, todayNo = () => Math.max(1, Math.floor((clock() - DAY1) / 864e5) + 1);
const dailySet = n => sets[EXTRA + (n - 1) % (sets.length - EXTRA)];

/* ---------- words: [Hinglish, English] ---------- */
const T = {
  quiz: ['Aaj ka quiz', 'Today’s quiz'], old: ['Quiz #{n}', 'Quiz #{n}'], extra: ['Extra quiz {n}', 'Extra quiz {n}'], ph: ['Film ka naam likho', 'Type the film name'], hint: ['Hint do', 'Give me a hint'], ask: ['Dost se poocho', 'Ask a friend'], skip: ['Haar maani', 'I give up'],
  star: ['Star', 'Stars'], first: ['Pehle akshar khol diye.', 'First letters are open.'], next: ['Agli film', 'Next film'], done: ['Score dekho', 'See my score'], none: ['Yeh naam list mein nahi mila. Spelling badal ke dekho.', 'I can’t find that name. Try another spelling.'],
  left: ['{n} mauke baaki', '{n} tries left'], left1: ['Aakhri mauka', 'Last try'], share: ['WhatsApp par bhejo', 'Send on WhatsApp'], copy: ['Score copy karo', 'Copy score'], copied: ['Copy ho gaya', 'Copied'], more: ['Aur khelo', 'Play more'], tomorrow: ['Naye 5 film', 'Five new films in'], streak: ['Streak', 'Streak'], days: ['{n} din', '{n} days'], day: ['1 din', '1 day'],
  ready: ['Naya quiz aa gaya. Khelo!', 'A new quiz is here. Play!'], back: ['Aaj ka quiz', 'Today’s quiz'], pick: ['Aur quiz', 'More quizzes'], pickSub: ['Yeh streak mein nahi ginte. Mazze ke liye hain.', 'These don’t count for your streak. They’re just for fun.'], past: ['Purane quiz', 'Past quizzes'], extras: ['Extra quiz', 'Extra quizzes'], other: ['Bubi ke games', 'Bubi’s other games'], game: ['Dabao, jab woh na dekhe', 'Press him while he isn’t looking'], story: ['Bubi ko 100 baar dabao', 'Press Bubi 100 times'],
  shareHead: ['Bubi filmi quiz #{n}', 'Bubi film quiz #{n}'], dare: ['Tum kitne pakdoge?', 'How many can you get?'], askMsg: ['Yeh kaunsi film hai? {e}', 'Which film is this? {e}'], soon: ['Share bubi.in par chalega.', 'Sharing works on bubi.in.']
};
const SAY = {
  start: [['Paanch film. Emoji dekho, naam batao.', 'Five films. Read the emojis, name the film.']],
  ask: [['Yeh toh aasaan hai. Mere liye.', 'This one is easy. For me.'], ['Popcorn side mein rakho.', 'Put the popcorn down.'], ['Google nahi karna. Dekh raha hoon.', 'No Googling. I’m watching.'], ['Socho. Dimaag hai na?', 'Think. You have a brain, yes?'], ['Mummy ko pata hoga iska.', 'Your mother would know this.']],
  right: [['Arre wah! Ek baar mein.', 'Wow! First try.'], ['Filmi keeda mil gaya.', 'A true film nerd.'], ['Itna yaad hai, padhai yaad nahi?', 'This you remember. And your studies?'], ['Sahi. Main impress nahi hua. Thoda hua.', 'Correct. Not impressed. A little.']],
  late: [['Chalo, pahunch toh gaye.', 'Well, you got there.'], ['Hint ke baad toh main bhi bata deta.', 'After hints even I’d know it.'], ['Sahi. Par itna time?', 'Correct. But that took a while.']],
  wrong: [['Yeh film dekhi bhi hai?', 'Have you even seen this film?'], ['Galat. Director ro raha hai.', 'Wrong. The director is crying.'], ['Emoji dekho, phir bolo.', 'Look at the emojis first.'], ['Nahi. Bilkul nahi.', 'No. Absolutely not.'], ['Andaaza mat lagao yaar.', 'Stop guessing, friend.']],
  lost: [['Itni famous film! Sharam karo.', 'Such a famous film! Shame.'], ['Aaj raat yeh film dekhna.', 'Watch this one tonight.'], ['Koi baat nahi. Baat toh hai, par theek hai.', 'It’s fine. It isn’t, but it’s fine.']],
  end: [[['Zero? Tum cricket dekhte ho kya?', 'Zero? Are you a cricket person?']], [['Ek! Trailer dekhte ho bas?', 'One! Do you only watch trailers?']], [['Do. Interval mein aaye the?', 'Two. Did you arrive at the interval?']], [['Teen. Pass ho, topper nahi.', 'Three. A pass, not a topper.']], [['Chaar! Ek se reh gaye. Neend aayegi?', 'Four! So close. Will you sleep?']], [['Paanch mein se paanch! Autograph do.', 'Five out of five! Autograph, please.']]]
};
let lang = 'hi'; try { lang = localStorage.getItem('bubi-lang') || 'hi'; } catch {}
const w = (p, n) => p[lang === 'hi' ? 0 : 1].replace('{n}', n), t = (k, n) => w(T[k], n), any = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* ---------- sound: recorded instruments ---------- */
let ac, out, muted = false;
function wake() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (!out) { out = ac.createDynamicsCompressor(); out.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); } catch {} }
let bank = null;
function loadBank() {
  const v = window.BUBI_SFX; if (!v || bank) return; bank = 1;
  try {
    const b = atob(v.mp3), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    const C = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    new C(1, 1, 44100).decodeAudioData(a.buffer, x => { bank = x; }, () => {});
  } catch {}
}
const ready = () => bank && bank !== 1;
let playing = [];
function clip(name, { rate = 1, vol = 1, loop = false } = {}) {
  const m = window.BUBI_SFX?.map[name]; if (!m || !ready() || !ac) return false; if (muted) return true;
  const b = ac.createBufferSource(), g = ac.createGain(); b.buffer = bank; b.playbackRate.value = rate; g.gain.value = vol;
  b.connect(g).connect(out); if (loop) { b.loop = true; b.loopStart = m[0]; b.loopEnd = m[0] + m[1]; b.start(0, m[0]); } else b.start(0, m[0], m[1]);
  const p = { b, g }; playing.push(p); b.onended = () => { playing = playing.filter(x => x !== p); }; return true;
}

function sound(name, o) { wake(); loadBank(); clip(name, o); }

/* ---------- saved progress, in this browser only ---------- */
/* q: { "d1": [1,0,3,2,1] } where 1-3 is the try that worked and 0 is a miss. on: days finished on the day itself */
let save = { q: {}, on: [], best: 0 }; try { save = { ...save, ...JSON.parse(localStorage.getItem('bubi-quiz') || '{}') }; } catch {}
const keep = () => { try { localStorage.setItem('bubi-quiz', JSON.stringify(save)); } catch {} };
function streak() { const on = new Set(save.on); let d = todayNo(), n = 0; if (!on.has(d)) d--; while (on.has(d)) { n++; d--; } return n; }

/* ---------- matching ---------- */
const flat = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, ''), index = films.map(([name, , , alias = '']) => ({ name, key: flat(name), words: name.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean), alias: alias.split(' ').filter(Boolean).map(flat) }));
function near(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; }
function find(text) {
  const q = flat(text); if (q.length < 2) return [];
  return index.map((f, i) => { const k = f.key; let s = f.alias.includes(q) || k === q ? 0 : k.startsWith(q) ? 1 : f.words.some(x => x.startsWith(q)) ? 2 : q.length > 3 && k.includes(q) ? 3 : q.length > 4 && [-1, 0, 1].some(z => near(q, k.slice(0, q.length + z)) <= (q.length > 9 ? 2 : 1)) ? 4 : q.length > 4 && f.words.some(x => x.length > 3 && near(q, x) <= 1) ? 5 : 9; return [s, i]; }).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || index[a[1]].name.length - index[b[1]].name.length).slice(0, 4).map(x => x[1]);
}

/* ---------- playing ---------- */
let run = null, mood = 'smug', line = SAY.start[0], timer;
const kind = k => k[0] === 'x' ? 'extra' : +k.slice(1) === todayNo() ? 'quiz' : 'old';
const setOf = k => k[0] === 'x' ? sets[+k.slice(1) - 1] : dailySet(+k.slice(1));
const titleOf = k => t(kind(k), +k.slice(1));
const speak = (m, l) => { mood = m; line = l; const b = $('#bubi'), s = $('#say'); if (b) { b.innerHTML = draw(m); s.textContent = w(l); if (!calm && b.animate) b.animate([{ transform: 'scale(1.1,.86)' }, { transform: 'scale(.95,1.07)' }, { transform: 'scale(1)' }], 380); } };
const host = () => `<div class="host"><p id="say" aria-live="polite">${esc(w(line))}</p><div id="bubi">${draw(mood)}</div></div>`;
const dots = (r, at) => `<div class="dots" role="img" aria-label="${r.filter(Boolean).length} / 5">${[0, 1, 2, 3, 4].map(i => `<i class="${i < r.length ? r[i] === 1 ? 'g' : r[i] ? 'y' : 'r' : i === at ? 'now' : ''}"></i>`).join('')}</div>`;
function boxes(name, show, first) {
  return `<div class="boxes" aria-hidden="true">${name.split(' ').map(word => { let k = 0; return `<span>${[...word].map(c => /[a-z0-9]/i.test(c) ? `<b>${show || (first && k++ === 0) ? esc(c) : (k++, '')}</b>` : `<em>${esc(c)}</em>`).join('')}</span>`; }).join('')}</div>`;
}
function open(k) { run = { k, set: setOf(k), r: (save.q[k] || []).slice(), tries: 0, wrong: [] }; if (run.r.length >= 5) return finish(false); line = run.r.length ? any(SAY.ask) : SAY.start[0]; mood = 'smug'; ask(); scrollTo(0, 0); }
function ask() {
  clearInterval(timer); const i = run.r.length, f = films[run.set[i]]; run.tries = 0; run.wrong = []; document.documentElement.style.setProperty('--bg', GROUND[i]);
  app.innerHTML = `<div class="head"><h1>${esc(titleOf(run.k))}</h1>${dots(run.r, i)}</div>${host()}
  <section class="card"><div class="emo${[...f[2].matchAll(/\p{RI}{2}|[0-9]\uFE0F?\u20E3|\p{Emoji_Presentation}|\p{Emoji}\uFE0F/gu)].length > 4 ? ' many' : ''}" role="img" aria-label="${esc(f[2])}">${f[2]}</div>${boxes(f[0])}<p class="tip" id="tip"></p>
    <form autocomplete="off"><input id="in" type="text" placeholder="${esc(t('ph'))}" aria-label="${esc(t('ph'))}" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="go" role="combobox" aria-expanded="false" aria-controls="list"><ul id="list" role="listbox"></ul></form>
    <div class="row"><button type="button" id="hint" data-t="hint">${esc(t('hint'))}</button><a id="ask" href="https://wa.me/?text=${encodeURIComponent(T.askMsg[lang === 'hi' ? 0 : 1].replace('{e}', f[2]) + ' https://bubi.in')}" target="_blank" rel="noopener" data-t="ask">${esc(t('ask'))}</a></div></section>`;
  const input = $('#in'), list = $('#list');
  const fill = () => { const m = find(input.value); list.innerHTML = m.map(x => `<li role="option"><button type="button" data-i="${x}">${esc(films[x][0])}</button></li>`).join(''); input.setAttribute('aria-expanded', m.length > 0); return m; };
  input.oninput = () => { fill(); };
  input.onfocus = () => { document.body.classList.add('typing'); setTimeout(() => document.activeElement?.id === 'in' && $('.card')?.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }), 120); };
  input.onblur = () => setTimeout(() => { if (document.activeElement?.id !== 'in') document.body.classList.remove('typing'); }, 150);
  list.onpointerdown = e => e.preventDefault();
  list.onclick = e => { const b = e.target.closest('button'); if (b) guess(+b.dataset.i); };
  $('form').onsubmit = e => { e.preventDefault(); const m = fill(); if (m.length) guess(m[0]); else if (input.value.trim()) $('#tip').textContent = t('none'); };
  $('#hint').onclick = () => { if (run.tries >= 2) return settle(0); miss(); };
  if (window.PREVIEW) $('#ask').onclick = e => { e.preventDefault(); $('#tip').textContent = t('soon'); };
}
function guess(i) {
  const right = run.set[run.r.length]; if (run.wrong.includes(i)) return;
  if (i === right) return settle(run.tries + 1);
  run.wrong.push(i); speak('angry', any(SAY.wrong)); sound('honk'); const c = $('.card'); if (!calm && c.animate) c.animate([{ transform: 'translateX(-9px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(-5px)' }, { transform: 'none' }], 320);
  if (run.tries >= 2) return settle(0); miss();
}
function hints() { const f = films[run.set[run.r.length]]; $('#tip').textContent = `${t('star')}: ${f[1]}${run.tries > 1 ? `. ${t('first')}` : ''}`; $('#hint').textContent = run.tries > 1 ? t('skip') : t('hint'); }
function miss() {
  run.tries++; const f = films[run.set[run.r.length]]; hints(); if (run.tries === 2) $('.boxes').outerHTML = boxes(f[0], false, true);
  const x = $('#in'); x.value = ''; $('#list').innerHTML = ''; if (matchMedia('(min-width:40rem)').matches) x.focus(); else { x.blur(); document.body.classList.remove('typing'); $('.head').scrollIntoView({ block: 'start' }); }
}
function settle(res) {
  const f = films[run.set[run.r.length]]; run.r.push(res); save.q[run.k] = run.r; const d = +run.k.slice(1), last = run.r.length === 5;
  if (last && run.k[0] === 'd' && d === todayNo() && !save.on.includes(d)) { save.on.push(d); save.best = Math.max(save.best, streak()); } keep();
  document.activeElement?.blur(); document.body.classList.remove('typing');
  speak(res === 1 ? 'laugh' : res ? 'smug' : 'shock', any(res === 1 ? SAY.right : res ? SAY.late : SAY.lost)); sound(res ? 'tada' : 'sad');
  $('.dots').outerHTML = dots(run.r, -1); $('.boxes').outerHTML = boxes(f[0], true); $('.boxes').classList.add(res ? 'won' : 'lost'); $('#tip').textContent = f[1];
  $('form').remove(); $('.row').innerHTML = `<button type="button" class="main" id="next" data-t="${last ? 'done' : 'next'}">${esc(t(last ? 'done' : 'next'))}</button>`;
  $('#next').onclick = () => { if (last) finish(true); else { line = any(SAY.ask); mood = 'smug'; ask(); } }; $('#next').focus({ preventScroll: true }); $('.head').scrollIntoView({ block: 'start' });
}
const squares = r => r.map(x => x === 1 ? '🟩' : x ? '🟨' : '🟥').join('');
function text() { const n = +run.k.slice(1), s = streak(), daily = run.k[0] === 'd'; return `${daily ? t('shareHead', n) : 'Bubi ' + t('extra', n)}: ${run.r.filter(Boolean).length}/5\n${squares(run.r)}${daily && s > 1 ? `\n🔥 ${t('streak')} ${s}` : ''}\n${t('dare')} https://bubi.in`; }
function finish(fresh) {
  const n = run.r.filter(Boolean).length, s = streak(); document.documentElement.style.setProperty('--bg', GROUND[n % 5]); mood = ['shock', 'sad', 'flat', 'smug', 'love', 'laugh'][n]; line = any(SAY.end[n]); if (fresh) sound(n === 5 ? 'entry' : n > 2 ? 'tada' : 'sad');
  app.innerHTML = `<div class="head"><h1>${esc(titleOf(run.k))}</h1></div>${host()}
  <section class="card end"><p class="big">${n}/5</p>${dots(run.r, -1)}<ul class="ans">${run.set.map((x, i) => `<li><span>${films[x][2]}</span><b class="${run.r[i] ? '' : 'no'}">${esc(films[x][0])}</b></li>`).join('')}</ul>
    <a class="main" id="wa" href="https://wa.me/?text=${encodeURIComponent(text())}" target="_blank" rel="noopener">${esc(t('share'))}</a><div class="row"><button type="button" id="copy">${esc(t('copy'))}</button><button type="button" id="more">${esc(t('more'))}</button></div><p class="tip" id="tip"></p></section>
  <div class="foot"><p>🔥 ${esc(t('streak'))}: <b>${esc(s === 1 ? t('day') : t('days', s))}</b></p><p id="count"></p></div>`;
  $('#copy').onclick = async () => { try { await navigator.clipboard.writeText(text()); $('#tip').textContent = t('copied'); } catch { $('#tip').textContent = text(); } };
  if (window.PREVIEW) $('#wa').onclick = e => { e.preventDefault(); $('#tip').textContent = t('soon'); };
  $('#more').onclick = menu; const day = todayNo(); clearInterval(timer);
  const tick = () => { const c = $('#count'); if (!c) return clearInterval(timer); if (todayNo() !== day) { c.innerHTML = `<button type="button" class="link">${esc(t('ready'))}</button>`; c.firstChild.onclick = () => open('d' + todayNo()); return clearInterval(timer); } const z = 864e5 - clock() % 864e5, p = v => String(Math.floor(v)).padStart(2, '0'); c.innerHTML = `${esc(t('tomorrow'))} <b>${p(z / 36e5)}:${p(z / 6e4 % 60)}:${p(z / 1e3 % 60)}</b>`; };
  tick(); timer = setInterval(tick, 1000); scrollTo(0, 0);
}
function menu() {
  clearInterval(timer); run = null; document.documentElement.style.setProperty('--bg', '#A9C8FF'); const day = todayNo(), cell = (k, n) => { const r = save.q[k]; return `<button type="button" data-k="${k}">${n}<small>${r && r.length === 5 ? r.filter(Boolean).length + '/5' : r ? '…' : ''}</small></button>`; };
  const past = Array.from({ length: Math.min(60, day - 1) }, (_, i) => day - 1 - i);
  app.innerHTML = `<div class="head"><h1>${esc(t('pick'))}</h1><button type="button" class="link" id="today">${esc(t('back'))}</button></div><section class="card pick"><h2>${esc(t('extras'))}</h2><div class="grid">${Array.from({ length: EXTRA }, (_, i) => cell('x' + (i + 1), i + 1)).join('')}</div>${past.length ? `<h2>${esc(t('past'))}</h2><div class="grid">${past.map(n => cell('d' + n, '#' + n)).join('')}</div>` : ''}<p class="tip">${esc(t('pickSub'))}</p><h2>${esc(t('other'))}</h2><p><a href="/game">${esc(t('game'))}</a></p><p><a href="/story">${esc(t('story'))}</a></p></section>`;
  $('#today').onclick = () => open('d' + todayNo()); app.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => open(b.dataset.k); }); scrollTo(0, 0);
}

/* ---------- top bar ---------- */
const label = () => { $('#lang').textContent = lang === 'hi' ? 'English' : 'Hinglish'; document.documentElement.lang = lang === 'hi' ? 'hi-Latn' : 'en'; }; label();
$('#lang').onclick = () => {
  lang = lang === 'hi' ? 'en' : 'hi'; try { localStorage.setItem('bubi-lang', lang); } catch {} label();
  if (!run) return menu(); if ($('.end')) return finish(false);
  /* switch the words in place, so a half-played film keeps its hints */
  $('h1').textContent = titleOf(run.k); $('#say').textContent = w(line); document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  const i = $('#in'); if (i) { i.placeholder = t('ph'); i.setAttribute('aria-label', t('ph')); if (run.tries) hints(); const f = films[run.set[run.r.length]]; $('#ask').href = 'https://wa.me/?text=' + encodeURIComponent(w(T.askMsg).replace('{e}', f[2]) + ' https://bubi.in'); }
};
$('#mute').onclick = e => { muted = !muted; e.target.textContent = muted ? 'Unmute' : 'Mute'; };
$('#logo').onclick = e => { e.preventDefault(); open('d' + todayNo()); };
addEventListener('load', loadBank); open('d' + todayNo());
}
