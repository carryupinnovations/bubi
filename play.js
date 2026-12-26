/* Bubi's house games. One file runs every game; the page says which one with data-game on <body>. */
'use strict';
{
const $ = q => document.querySelector(q), app = $('#app'), game = document.body.dataset.game;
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




const C = window.BUBI_CARDS || {}, tint = (svg, c) => svg.replaceAll(SKIN, c);
const pal = (m, props, c) => c ? tint(draw(m, props), c) : draw(m, props);
let lang = 'hi'; try { lang = localStorage.getItem('bubi-lang') || 'hi'; } catch {}
const L = (hi, en) => lang === 'hi' ? hi : en, one = s => { const p = s.split('|'); return p[lang === 'hi' ? 0 : 1] ?? p[0]; };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), rand = n => Math.floor(Math.random() * n);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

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


/* a shuffled pile that remembers what has been seen, even next weekend */
function pile(key, n) { const all = load('bubi-seen', {}); let seen = all[key] || []; if (seen.length >= n) seen = seen.slice(-1); const left = Array.from({ length: n }, (_, i) => i).filter(i => !seen.includes(i)); const i = left[rand(left.length)] ?? 0; all[key] = [...(n === 1 ? [] : seen), i]; keep('bubi-seen', all); return i; }

/* ---------- screens. Each screen is a function drawn from state, so changing language redraws it ---------- */
let view = null, timers = [];
const stop = () => { timers.forEach(clearInterval); timers = []; };
function show(fn, anim = true) { stop(); view = fn; app.innerHTML = fn(); wire(); if (anim) { scrollTo(0, 0); const c = app.querySelector('.pop'); if (c && !calm && c.animate) c.animate([{ transform: 'scale(.94) rotate(-1.2deg)', opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 190, easing: 'ease-out' }); } }
const redraw = () => { app.innerHTML = view(); wire(); };
let acts = {};
function wire() { app.querySelectorAll('[data-a]').forEach(b => { b.onclick = () => { wake(); loadBank(); acts[b.dataset.a](b.dataset.v, b); }; }); app.querySelectorAll('form').forEach(f => { f.onsubmit = e => { e.preventDefault(); acts.add(); }; }); }
const B = (a, text, cls = '', v = '') => `<button type="button" class="b ${cls}" data-a="${a}" data-v="${esc(v)}">${text}</button>`;
const seg = (a, label, opts, cur) => `<fieldset class="seg"><legend>${label}</legend><div>${opts.map(([v, t]) => `<button type="button" data-a="${a}" data-v="${v}" aria-pressed="${String(v) === String(cur)}">${t}</button>`).join('')}</div></fieldset>`;
const bubi = (m, props = [], c) => `<div class="bubi" aria-hidden="true">${pal(m, props, c)}</div>`;
const screen = (top, mid, foot = '') => `<div class="top">${top}</div><div class="mid">${mid}</div><div class="foot">${foot}</div>`;
const card = (small, big, cls = '') => `<div class="card pop ${cls}">${small ? `<p class="small">${small}</p>` : ''}<p class="big${big.length > 70 ? ' long' : ''}" aria-live="polite">${big}</p></div>`;

/* ---------- players, shared by every game that needs names ---------- */
let players = load('bubi-players', []).filter(x => typeof x === 'string').slice(0, 14), note = '';
function people(min) {
  return `<fieldset class="ppl"><legend>${L('Kaun khel raha hai?', 'Who is playing?')}</legend><form><input id="nm" type="text" maxlength="14" placeholder="${L('Naam likho', 'Type a name')}" aria-label="${L('Naam', 'Name')}" autocomplete="off" enterkeyhint="done"><button class="b" type="submit">${L('Jodo', 'Add')}</button></form>
  <div class="chips">${players.map((p, i) => `<button type="button" data-a="drop" data-v="${i}" aria-label="${L('Hatao', 'Remove')} ${esc(p)}">${esc(p)} <span aria-hidden="true">×</span></button>`).join('')}</div><p class="small" role="status">${note || (players.length < min ? L(`Kam se kam ${min} log chahiye.`, `You need at least ${min} people.`) : '')}</p></fieldset>`;
}
const names = {
  add() { const i = $('#nm'), v = i.value.trim().replace(/\s+/g, ' ') || `${L('Khiladi', 'Player')} ${players.length + 1}`; note = ''; if (players.some(p => p.toLowerCase() === v.toLowerCase())) note = L('Yeh naam pehle se hai.', 'That name is already in.'); else if (players.length >= 14) note = L('14 log kaafi hain.', '14 people is plenty.'); else { players.push(v); keep('bubi-players', players); sound('tap2'); } redraw(); $('#nm').focus(); },
  drop(v) { players.splice(+v, 1); note = ''; keep('bubi-players', players); redraw(); }
};
const enough = n => { if (players.length >= n) return true; note = L(`Kam se kam ${n} log chahiye.`, `You need at least ${n} people.`); redraw(); $('#nm')?.focus(); return false; };
let bag = []; const nextPlayer = () => { if (!bag.length) { bag = players.map((_, i) => i).sort(() => Math.random() - .5); if (bag.length > 1 && bag.at(-1) === nextPlayer.last) bag.reverse(); } nextPlayer.last = bag.pop(); return players[nextPlayer.last]; };

const tell = text => `<a class="b" target="_blank" rel="noopener" data-wa href="https://wa.me/?text=${encodeURIComponent(text)}">${L('WhatsApp par bhejo', 'Send on WhatsApp')}</a>`;
const here = 'https://bubi.in/' + (document.body.dataset.path || '');
let lock = null; const awake = async () => { try { lock = lock || await navigator.wakeLock?.request('screen'); } catch {} };
/* countdown that survives a redraw */
let endAt = 0; function countdown(total, done) { endAt = performance.now() + total * 1000; let last = total; const tick = () => { const left = Math.max(0, endAt - performance.now()), s = Math.ceil(left / 1000), e = $('#clock'); if (e) { e.textContent = s; e.style.setProperty('--p', left / total / 10 + '%'); } if (s !== last) { last = s; if (s <= 5 && s > 0) clip('tak', { vol: .7 }); } if (left <= 0) { stop(); clip('dhan'); done(); } }; timers.push(setInterval(tick, 100)); tick(); }
const clock = '<div class="clock"><b id="clock" role="timer"></b></div>';

/* ---------- the games ---------- */
const G = {
  /* truth or dare: also the couple version */
  td() {
    const couple = document.body.dataset.mode === 'couple'; let lvl = couple ? 'couple' : load('bubi-td', 'family'), who = '', kind = '', idx = 0, swaps = 1, last = '';
    const setup = () => screen(bubi('smug') + (couple ? bubi('love', [], '#FF6F91') : ''), (couple ? '' : seg('lvl', L('Kiske saath?', 'Playing with?'), [['family', L('Ghar wale', 'Family')], ['friends', L('Dost', 'Friends')]], lvl)) + people(couple ? 2 : 0), B('go', L('Shuru karo', 'Start'), 'main'));
    const turn = () => screen(bubi('laugh') + (couple ? bubi('smug', [], '#FF6F91') : ''), `<p class="small">${L('Baari hai', 'Your turn')}</p><h2 class="name pop">${esc(who || L('Agla khiladi', 'Next player'))}</h2>`, `<div class="two">${B('pick', 'Truth', 'main', 'truth')}${B('pick', 'Dare', 'red', 'dare')}</div>${B('home', L('Khiladi badlo', 'Change players'), 'quiet')}`);
    const play = () => screen('', card(`${esc(who)}${who ? ', ' : ''}${kind === 'truth' ? 'Truth' : 'Dare'}`, esc(one(C[kind][lvl][idx])), kind), B('next', L('Ho gaya, agla', 'Done, next'), 'main') + (swaps ? B('swap', L('Yeh nahi, doosra do', 'Not this one, swap it'), 'quiet') : `<p class="small c">${L('Ab bhaag nahi sakte.', 'No escape now.')}</p>`));
    const deal = () => { idx = pile(kind + lvl, C[kind][lvl].length); };
    acts = { ...names, lvl(v) { lvl = v; keep('bubi-td', v); redraw(); }, go() { if (couple ? !enough(2) : players.length === 1 && !enough(2)) return; who = players.length ? nextPlayer() : ''; sound('tada'); show(turn); }, pick(v) { kind = v; swaps = 1; deal(); sound(v === 'dare' ? 'boom' : 'bell'); show(play); }, swap() { swaps = 0; deal(); sound('scratch'); show(play); }, next() { who = players.length ? nextPlayer() : ''; sound('tap1'); show(turn); }, home() { show(setup); } };
    show(setup);
  },
  /* dumb charades: two teams, one film a turn */
  charades() {
    const F = window.BUBI_CHARADES; let s = load('bubi-ch', { lvl: 'easy', t: 90 }), score = [0, 0], team = 0, film = '', peek = false, res = '', turns = 0;
    const T = i => ['Team Red', 'Team Blue'][i], board = () => `<div class="board"><span class="t0">${T(0)} <b>${score[0]}</b></span><span class="t1">${T(1)} <b>${score[1]}</b></span></div>`;
    const setup = () => screen(bubi('laugh'), `<p class="lead">${L('Do team banao. Phone har baar actor ke paas jaayega.', 'Make two teams. The phone goes to the actor each time.')}</p>` + seg('lvl', L('Filmein', 'Films'), [['easy', L('Aasaan', 'Easy')], ['mid', L('Medium', 'Medium')], ['hard', L('Mushkil', 'Hard')]], s.lvl) + seg('time', L('Time', 'Time'), [[60, '60'], [90, '90'], [120, '120']], s.t), B('go', L('Shuru karo', 'Start'), 'main'));
    const pass = () => screen(board(), `<p class="small">${L('Phone do', 'Pass the phone to')}</p><h2 class="name pop">${T(team)}</h2><p class="lead">${L('Sirf actor film dekhe. Baaki sab nazar hatao.', 'Only the actor looks. Everyone else, look away.')}</p>`, B('see', L('Film dikhao', 'Show the film'), 'main') + (turns ? B('end', L('Khel khatam karo', 'End the game'), 'quiet') : ''));
    const see = () => screen(board(), card(`${film.split(' ').length} ${L('shabd', film.split(' ').length > 1 ? 'words' : 'word')}`, esc(film)), B('start', L('Yaad ho gaya. Time shuru!', 'Got it. Start the clock!'), 'main') + B('see', L('Doosri film do', 'Another film'), 'quiet'));
    const act = () => screen(board(), clock + `<p class="small c" id="peek">${peek ? esc(film) : L('Bolna mana hai. Honth hilana bhi.', 'No talking. No moving your lips.')}</p>`, `<div class="two">${B('win', L('Pakad liya!', 'Got it!'), 'main')}${B('lose', L('Chhod diya', 'Give up'))}</div>${B('peek', L('Actor: film dobara dekho', 'Actor: see the film again'), 'quiet')}`);
    const after = () => screen(board(), card(res === 'win' ? L('Point mila', 'One point') : L('Film thi', 'The film was'), esc(film), res), B('pass', `${T(team)}: ${L('agli baari', 'your turn')}`, 'main') + B('end', L('Khel khatam karo', 'End the game'), 'quiet'));
    const end = () => { const w = score[0] === score[1] ? -1 : +(score[1] > score[0]); return screen(bubi(w < 0 ? 'flat' : 'love'), `<h2 class="name pop">${w < 0 ? L('Barabar!', 'A tie!') : `${T(w)} ${L('jeeti!', 'wins!')}`}</h2><p class="lead">${score[0]} – ${score[1]}</p>`, B('again', L('Phir se', 'Play again'), 'main') + tell(L(`Dumb charades mein ${w < 0 ? 'muqabla barabar' : T(w) + ' jeeti'}, ${score[0]}-${score[1]}. Tum bhi khelo: `, `Dumb charades: ${w < 0 ? 'a tie' : T(w) + ' won'}, ${score[0]}-${score[1]}. Play it: `) + here)); };
    const over = r => { res = r; turns++; if (r === 'win') score[team]++; team = 1 - team; sound(r === 'win' ? 'tada' : 'sad'); show(after); };
    acts = { lvl(v) { s.lvl = v; keep('bubi-ch', s); redraw(); }, time(v) { s.t = +v; keep('bubi-ch', s); redraw(); }, go() { awake(); sound('entry'); show(pass); }, pass() { show(pass); }, see() { film = F[s.lvl][pile('ch' + s.lvl, F[s.lvl].length)]; sound('tap1'); show(see); }, start() { peek = false; sound('whistle'); show(act); countdown(s.t, () => over('late')); }, win() { over('win'); }, lose() { over('lose'); }, peek() { peek = !peek; $('#peek').textContent = peek ? film : L('Bolna mana hai. Honth hilana bhi.', 'No talking. No moving your lips.'); if (peek) setTimeout(() => { peek = false; const e = $('#peek'); if (e) e.textContent = L('Bolna mana hai. Honth hilana bhi.', 'No talking. No moving your lips.'); }, 2000); }, end() { sound('entry'); show(end); }, again() { score = [0, 0]; team = 0; turns = 0; show(setup); } };
    show(setup);
  },
  /* one person does not know the word */
  spy() {
    let word = '', cat = '', spy = 0, at = 0, seen = false, pick = -1, first = 0;
    const setup = () => screen(bubi('smug', ['tash']), `<p class="lead">${L('Sabko ek hi shabd milega, siwaay spy ke. Baat karo aur usse pakdo.', 'Everyone gets the same word except the spy. Talk, and catch them.')}</p>` + people(3), B('go', L('Shabd baanto', 'Deal the word'), 'main'));
    const pass = () => screen('', `<p class="small">${L('Phone do', 'Pass the phone to')}</p><h2 class="name pop">${esc(players[at])}</h2><p class="lead">${L('Baaki sab nazar hatao.', 'Everyone else, look away.')}</p>`, B('see', L('Mera shabd dikhao', 'Show my word'), 'main'));
    const see = () => screen('', at === spy ? card(`${esc(players[at])}, ${L('chehra seedha rakho', 'keep a straight face')}`, L('Tum spy ho', 'You are the spy')) + `<p class="lead">${L('Bas itna pata hai:', 'All you know:')} ${esc(one(cat))}</p>` : card(`${esc(players[at])}, ${L('tumhara shabd', 'your word')}`, esc(word)) + `<p class="lead">${esc(one(cat))}</p>`, B('hide', L('Chhupao aur phone do', 'Hide it and pass on'), 'main'));
    const talk = () => screen(bubi('angry', ['tash']), `<h2 class="name sm pop">${esc(players[first])} ${L('se shuru karo', 'starts')}</h2><p class="lead">${L('Ek ek karke, shabd ke baare mein sirf ek shabd bolo. Zyada saaf mat bolna, spy sun raha hai. Do round ke baad vote karo.', 'One by one, say a single word about it. Not too clear: the spy is listening. Vote after two rounds.')}</p>`, B('vote', L('Vote karo', 'Vote'), 'main'));
    const vote = () => screen('', `<h2 class="name sm">${L('Sabko kis par shak hai?', 'Who does everyone suspect?')}</h2><div class="chips big">${players.map((p, i) => `<button type="button" data-a="blame" data-v="${i}">${esc(p)}</button>`).join('')}</div>`);
    const end = () => { const got = pick === spy; return screen(bubi(got ? 'laugh' : 'shock', ['tash']), card(got ? L('Pakda gaya!', 'Caught!') : L('Galat! Spy bach gaya.', 'Wrong! The spy got away.'), `${esc(players[spy])} ${L('spy tha', 'was the spy')}`, got ? 'win' : 'lose') + `<p class="lead">${L('Shabd tha', 'The word was')}: <b>${esc(word)}</b>. ${got ? L('Spy shabd bata de, toh phir bhi jeet uski.', 'If the spy can name the word, they still win.') : ''}</p>`, B('go', L('Naya shabd', 'New word'), 'main') + B('home', L('Khiladi badlo', 'Change players'), 'quiet')); };
    acts = { ...names, go() { if (!enough(3)) return; const flat = C.spy.flatMap(([c, w]) => w.map(x => [c, x])); [cat, word] = flat[pile('spy', flat.length)]; spy = rand(players.length); first = rand(players.length); at = 0; sound('whoosh'); show(pass); }, see() { sound('tap2'); show(see); }, hide() { at++; if (at < players.length) show(pass); else { sound('drama'); show(talk); } }, vote() { show(vote); }, blame(v) { pick = +v; sound(pick === spy ? 'tada' : 'sad'); show(end); }, home() { show(setup); } };
    show(setup);
  },
  /* three things in five seconds */
  five() {
    let score = {}, who = '', idx = 0, goal = 5;
    const board = () => `<div class="chips mini">${players.map(p => `<span>${esc(p)} <b>${score[p] || 0}</b></span>`).join('')}</div>`;
    const setup = () => screen(bubi('shock'), `<p class="lead">${L('Teen cheezein, paanch second. Pehle 5 point wala jeeta.', 'Three things, five seconds. First to 5 points wins.')}</p>` + people(2), B('go', L('Shuru karo', 'Start'), 'main'));
    const turn = () => screen(board(), `<p class="small">${L('Taiyaar?', 'Ready?')}</p><h2 class="name pop">${esc(who)}</h2>`, B('ask', L('Sawaal dikhao', 'Show the question'), 'main'));
    const ask = () => screen(clock, card(esc(who), esc(one(C.five[idx]))));
    const judge = () => screen(board(), card(L('Time khatam! Teen bole?', 'Time! Did they name three?'), esc(one(C.five[idx]))), `<div class="two">${B('yes', L('Haan, point do', 'Yes, one point'), 'main')}${B('no', L('Nahi', 'No'))}</div>`);
    const end = () => screen(bubi('love'), `<h2 class="name pop">${esc(who)} ${L('jeet gaya!', 'wins!')}</h2>` + board(), B('go', L('Phir se', 'Play again'), 'main') + tell(L(`${who} ne 5 Seconds jeeta. Tum khelo: `, `${who} won 5 Seconds. Your turn: `) + here));
    const next = () => { who = nextPlayer(); show(turn); };
    acts = { ...names, go() { if (!enough(2)) return; score = {}; awake(); sound('entry'); next(); }, ask() { idx = pile('five', C.five.length); show(ask); countdown(5, () => show(judge)); }, yes() { score[who] = (score[who] || 0) + 1; if (score[who] >= goal) { sound('entry'); show(end); } else { sound('tada'); next(); } }, no() { sound('honk'); next(); } };
    show(setup);
  },
  rather() {
    let i = pile('rather', C.rather.length), side = -1;
    const ask = () => { const p = C.rather[i].split('|'), a = lang === 'hi' ? [p[0], p[1]] : [p[2], p[3]]; return `<div class="split pop">${a.map((t, k) => `<button type="button" data-a="side" data-v="${k}" class="s${k}" aria-pressed="${side === k}"><span>${esc(t)}</span></button>`).join(`<i>${L('ya', 'or')}</i>`)}</div><p class="lead c" role="status">${side < 0 ? L('Teen tak gino, sab ek saath upar ya neeche point karo. Jis taraf kam log hain, woh tap karo.', 'Count to three and everyone points up or down. Tap the side with fewer people.') : L('Is taraf wale samjhaayein: aisa kyun?', 'This side explains themselves: why?')}</p><div class="foot">${B('next', L('Agla', 'Next'), 'main')}</div>`; };
    acts = { side(v) { side = +v; sound('honk'); redraw(); }, next() { i = pile('rather', C.rather.length); side = -1; sound('tap1'); show(ask); } }; show(ask);
  },
  never() {
    let i = pile('never', C.never.length);
    const ask = () => screen(bubi('laugh'), card('', esc(one(C.never[i]))) + `<p class="lead c">${L('Sab dus ungliyaan uthao. Jisne yeh kiya hai, ek ungli neeche. Jiski sab neeche, woh kahaani sunaye.', 'Everyone holds up ten fingers. If you have done it, put one down. First to run out tells a story.')}</p>`, B('next', L('Agla', 'Next'), 'main'));
    acts = { next() { i = pile('never', C.never.length); sound('tap2'); show(ask); } }; show(ask);
  },
  /* who does the chore */
  pick() {
    let job = -1, who = '', line = 0, spin = false;
    const setup = () => screen(bubi('smug'), `<fieldset class="seg wrap"><legend>${L('Kya kaam hai?', 'What needs doing?')}</legend><div>${C.chores.map((c, i) => `<button type="button" data-a="job" data-v="${i}" aria-pressed="${job === i}">${esc(one(c))}</button>`).join('')}</div></fieldset>` + people(2), B('go', L('Bubi, naam bolo', 'Bubi, pick a name'), 'main'));
    const roll = () => screen('', `<p class="small">${job < 0 ? L('Kaun karega?', 'Who will do it?') : esc(one(C.chores[job]))}</p><h2 class="name huge" id="who" aria-live="polite">${esc(who)}</h2><p class="lead">${spin ? '' : esc(one(C.excuse[line]))}</p>`, spin ? '' : B('go', L('Phir se', 'Pick again'), 'main') + B('home', L('Kaam badlo', 'Change the job'), 'quiet'));
    acts = { ...names, job(v) { job = +v === job ? -1 : +v; redraw(); }, home() { show(setup); }, go() { if (!enough(2)) return; const win = rand(players.length); let k = 0; spin = true; who = players[0]; sound('roll'); show(roll); const step = () => { k++; who = players[(win + 18 - k) % players.length] ?? players[win]; const e = $('#who'); if (e) e.textContent = who; }; timers.push(setInterval(step, 75)); const id = setTimeout(() => { stop(); spin = false; who = players[win]; line = rand(C.excuse.length); clip('dhan'); show(roll); }, 1350); timers.push(id); } };
    show(setup);
  },
  /* one answers about themselves, the other guesses */
  know() {
    let n = load('bubi-duo', ['', '']), qs = [], at = 0, mine = -1, his = -1, score = 0, hand = false;
    const a = () => n[at % 2], b = () => n[1 - at % 2];
    const setup = () => screen(bubi('love') + bubi('love', [], '#FF6F91'), `<p class="lead">${L('Das sawaal. Ek apne baare mein chupke se jawaab dega, doosra andaaza lagayega.', 'Ten questions. One secretly answers about themselves, the other guesses.')}</p><fieldset class="ppl duo"><legend>${L('Dono ke naam', 'Your names')}</legend><input id="n0" maxlength="14" value="${esc(n[0])}" placeholder="${L('Pehla naam', 'First name')}" aria-label="${L('Pehla naam', 'First name')}" autocomplete="off"><input id="n1" maxlength="14" value="${esc(n[1])}" placeholder="${L('Doosra naam', 'Second name')}" aria-label="${L('Doosra naam', 'Second name')}" autocomplete="off"></fieldset>`, B('go', L('Shuru karo', 'Start'), 'main'));
    const opts = (act) => `<div class="opts">${C.know[qs[at]][1].map((o, i) => B(act, esc(one(o)), '', i)).join('')}</div>`, q = () => esc(one(C.know[qs[at]][0]));
    const own = () => screen(`<p class="small">${at + 1} / 10</p>`, `<p class="small">${esc(a())}, ${L('apne baare mein sach batao', 'answer truthfully about yourself')}</p><h2 class="name sm pop">${q()}</h2>${opts('mine')}`);
    const pass = () => screen(`<p class="small">${at + 1} / 10</p>`, `<p class="small">${L('Ab phone do', 'Now pass the phone to')}</p><h2 class="name pop">${esc(b())}</h2>`, B('ready', L('Main taiyaar hoon', 'I’m ready'), 'main'));
    const guess = () => screen(`<p class="small">${at + 1} / 10</p>`, `<p class="small">${esc(b())}, ${esc(a())} ${L('ne kya chuna?', 'chose what?')}</p><h2 class="name sm pop">${q()}</h2>${opts('his')}`);
    const show1 = () => { const ok = mine === his, o = C.know[qs[at]][1]; return screen(bubi(ok ? 'love' : 'shock') + bubi(ok ? 'love' : 'angry', [], '#FF6F91'), card(ok ? L('Sahi pakde!', 'Spot on!') : `${esc(a())}: ${L('galat!', 'wrong!')}`, esc(one(o[mine])), ok ? 'win' : 'lose'), B('next', at < 9 ? L('Agla sawaal', 'Next question') : L('Score dekho', 'See the score'), 'main')); };
    const end = () => screen(bubi(score > 5 ? 'love' : 'sad') + bubi(score > 5 ? 'love' : 'angry', [], '#FF6F91'), `<h2 class="name huge pop">${score}/10</h2><p class="lead c">${score > 8 ? L('Dil padh lete ho ek doosre ka.', 'You read each other’s minds.') : score > 5 ? L('Achha hai. Thoda aur suna karo.', 'Not bad. Listen a little more.') : L('Aaj raat phone band, baatein shuru.', 'Phones off tonight. Start talking.')}</p>`, tell(L(`${n[0]} aur ${n[1]} ek doosre ko ${score}/10 jaante hain. Tum dono? `, `${n[0]} and ${n[1]} know each other ${score}/10. You two? `) + here) + B('again', L('Naye sawaal', 'New questions'), 'main'));
    acts = { go() { n = [0, 1].map(i => $('#n' + i).value.trim() || [L('Pehla', 'First'), L('Doosra', 'Second')][i]); keep('bubi-duo', n); acts.again(); }, again() { qs = Array.from({ length: C.know.length }, (_, i) => i).sort(() => Math.random() - .5).slice(0, 10); at = score = 0; sound('tada'); show(own); }, mine(v) { mine = +v; sound('tap1'); show(pass); }, ready() { show(guess); }, his(v) { his = +v; if (his === mine) score++; sound(his === mine ? 'tada' : 'honk'); show(show1); }, next() { at++; if (at < 10) show(own); else { sound(score > 5 ? 'entry' : 'sad'); show(end); } } };
    show(setup);
  },
  talk() {
    let k = load('bubi-talk', 'light'), i = pile('talk' + k, C.talk[k].length);
    const ask = () => screen(seg('kind', L('Mood kaisa hai?', 'What’s the mood?'), [['light', L('Halka', 'Light')], ['deep', L('Gehra', 'Deep')], ['sweet', L('Meetha', 'Sweet')]], k), card(L('Dono jawaab do. Beech mein mat toko.', 'Both answer. No interrupting.'), esc(one(C.talk[k][i]))), B('next', L('Agla sawaal', 'Next question'), 'main'));
    acts = { kind(v) { k = v; keep('bubi-talk', v); i = pile('talk' + k, C.talk[k].length); sound('tap2'); show(ask); }, next() { i = pile('talk' + k, C.talk[k].length); sound('tap1'); show(ask); } }; show(ask);
  }
};

/* ---------- front page ---------- */
function hub() {
  document.querySelectorAll('[data-hi]').forEach(e => { e.textContent = lang === 'hi' ? e.dataset.hi : e.dataset.en; });
  document.querySelectorAll('[data-bubi]').forEach(e => { if (e.innerHTML) return; e.innerHTML = e.dataset.bubi.split(' ').map(x => { const [m, p, c] = x.split('/'); return pal(m, p ? p.split('+') : [], c ? '#' + c : ''); }).join(''); });
}

/* ---------- top bar ---------- */
const label = () => { $('#lang').textContent = lang === 'hi' ? 'English' : 'Hinglish'; hub(); };
$('#lang').onclick = () => { lang = lang === 'hi' ? 'en' : 'hi'; keepLang(); label(); if (view && !$('#clock')) { const typed = ['nm', 'n0', 'n1'].map(i => $('#' + i)?.value); redraw(); ['nm', 'n0', 'n1'].forEach((i, x) => { if (typed[x] && $('#' + i)) $('#' + i).value = typed[x]; }); } };
function keepLang() { try { localStorage.setItem('bubi-lang', lang); } catch {} }
if ($('#mute')) $('#mute').onclick = e => { muted = !muted; e.target.textContent = muted ? 'Unmute' : 'Mute'; };
if (window.PREVIEW) addEventListener('click', e => { const a = e.target.closest('[data-wa]'); if (a) { e.preventDefault(); a.textContent = L('Share bubi.in par chalega', 'Sharing works on bubi.in'); } }, true);
addEventListener('load', loadBank); label(); if (G[game]) G[game]();
}
