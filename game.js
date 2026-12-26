/* Don't let Bubi catch you. Press him while his back is turned. When he looks, stop. */
'use strict';
{
const $ = q => document.querySelector(q), world = $('#world'), stage = $('#stage'), bubi = $('#bubi'), mover = $('#mover'), extra = $('#extra'), scoreEl = $('#score'), line = $('#line'), sheet = $('#sheet');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK = '#2A1036', SKIN = '#FFB41F';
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


/* ---------- words: [Hinglish, English] ---------- */
const T = {
  title: ['Dabao, jab woh na dekhe', 'Press him while he isn’t looking'], sub: ['Dekh liya, toh khatam.', 'If he sees you, it’s over.'],
  go: ['DABAO!', 'PRESS!'], stop: ['RUKO!', 'STOP!'], again: ['Phir se', 'Try again'], dare: ['Dost ko challenge karo', 'Challenge a friend'],
  phone: ['Phone pe hai. DOUBLE!', 'He’s on the phone. DOUBLE!'], near: ['Baal baal bache!', 'So close!'],
  best: ['Best', 'Best'], newBest: ['Naya record!', 'New record!'], beat: ['Dost ka score: {n}. Todo!', 'Your friend got {n}. Beat it!'], beaten: ['{n} toot gaya!', 'You beat {n}!'], short: ['Bas {n} aur chahiye the.', 'Only {n} short.'],
  boast: ['Maine Bubi ko {n} baar dabaya, bina pakde gaye. Tum?', 'I pressed Bubi {n} times before he caught me. You?'], share: ['Picture share karo', 'Share picture'], wa: ['WhatsApp par bhejo', 'Send on WhatsApp'], save: ['Picture save karo', 'Save picture'], close: ['Wapas', 'Back'], soon: ['Share bubi.in par chalega.', 'Sharing works on bubi.in.']
};
/* what he mutters when he turns around and you are standing there, innocent */
const SUS = [['Kaun tha?', 'Who was that?'], ['Billi hogi.', 'Must be a cat.'], ['Kuch toh hua.', 'Something happened.'], ['Tumne kiya?', 'Was it you?'], ['Hawa hogi.', 'Just the wind.'], ['Itne seedhe kyun khade ho?', 'Why are you standing so straight?'], ['Main dekh raha hoon.', 'I am watching.'], ['Hmm.', 'Hmm.'], ['Machhar tha kya?', 'Was that a mosquito?'], ['Haath dikhao.', 'Show me your hands.'], ['Phir se karke dikhao.', 'Do it again. I dare you.'], ['Mummy, aap ho?', 'Mummy, is that you?']];
const FAKE = [['Achhoo!', 'Achoo!'], ['Khujli.', 'Itchy.'], ['Bas aise hi.', 'Never mind.']];
const CAUGHT = [['PAKDA GAYA!', 'CAUGHT!'], ['RANGE HAATH!', 'RED-HANDED!'], ['CHOR!', 'THIEF!'], ['MIL GAYA!', 'GOT YOU!']];
const ROAST = [[12, ['Itna slow? Dadi bhi tez hain.', 'That slow? Grandma is faster.'], ['Shuru hote hi khatam.', 'Over before it began.'], ['Warm-up tha na? Haan, warm-up.', 'That was a warm-up. Sure.']], [45, ['Lalach buri bala hai.', 'Greed got you.'], ['Ek aur dabana tha na? Lo.', 'Just one more press, right?'], ['Thoda sabr rakh lete.', 'Patience was free.']], [100, ['Haath saaf hai tumhara.', 'You have quick hands.'], ['Chor banne ka scope hai.', 'You have a future in theft.'], ['Meri kamar ka kya hoga?', 'What about my back?']], [1e9, ['Tum insaan ho ya machine?', 'Are you a person or a machine?'], ['Naukri pe jaate ho ya bas yahi?', 'Do you have a job, or just this?'], ['Main haar gaya. Kisi ko mat batana.', 'You win. Tell nobody.']]];
let lang = 'hi'; try { lang = localStorage.getItem('bubi-lang') || 'hi'; } catch {}
const w = (p, n) => p[lang === 'hi' ? 0 : 1].replace('{n}', n), t = (k, n) => w(T[k], n), any = a => a[Math.floor(Math.random() * a.length)];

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

/* the band plays while his back is turned, and stops when he turns: musical statues */
let band = null, bandGain = null;
function music(level, rate = 1) {
  if (!ready() || !ac) return;
  if (!band) { const m = window.BUBI_SFX.map.song; band = ac.createBufferSource(); bandGain = ac.createGain(); band.buffer = bank; band.loop = true; band.loopStart = m[0]; band.loopEnd = m[0] + m[1]; bandGain.gain.value = 0; band.connect(bandGain).connect(out); band.start(0, m[0]); }
  bandGain.gain.setTargetAtTime(muted ? 0 : level, ac.currentTime, .02); band.playbackRate.setTargetAtTime(rate, ac.currentTime, .05);
}

/* ---------- the game ---------- */
const PLACES = ['', 'kitchen', 'mela', 'night', 'court', 'rain', 'dance', 'sunset', 'hero'];
const B = window.BUBI_SCENES || { art: {}, light: [] };
const store = { get(k) { try { return Math.max(0, parseInt(localStorage.getItem(k)) || 0); } catch { return 0; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const target = Math.min(9999, Math.max(0, parseInt(new URLSearchParams(location.search).get('beat')) || 0));
let state = 'ready', score = 0, best = store.get('bubi-best'), level = 0, turns = 0, since = 0, timers = [], record = false, passed = false, said = null, double = false, nextCall = 4, lastPress = 0;
const later = (f, ms) => timers.push(setTimeout(f, ms)), clear = () => { timers.forEach(clearTimeout); timers = []; }, rand = (a, b) => a + Math.random() * (b - a);
const wearNow = () => score >= 160 ? 5 : score >= 110 ? 4 : score >= 70 ? 3 : score >= 40 ? 2 : score >= 15 ? 1 : 0;
const put = (mood, back) => { bubi.innerHTML = draw(mood, back && double ? ['phone'] : [], back, wearNow()); };
const say = p => { said = p; line.textContent = p ? w(p) : ''; };
function show(s) { state = s; since = performance.now(); world.dataset.state = s; }
function place(i) {
  const k = PLACES[i % PLACES.length], e = $('#scene'); e.innerHTML = B.art[k] || ''; e.className = k ? 'in' : ''; world.style.color = B.light.includes(k) ? '#fff' : '';
}
function jelly(k = 1) { if (!calm && bubi.animate) bubi.animate([{ transform: `scale(${1 + .13 * k},${1 - .2 * k})` }, { transform: `scale(${1 - .07 * k},${1 + .1 * k})` }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' }); }
function burst(text, x, y, cls = 'bam') { const d = document.createElement('div'); d.className = cls; d.textContent = text; d.style.cssText = `--x:${x}%;--y:${y}%;--a:${rand(-10, 10)}deg`; d.setAttribute('aria-hidden', 'true'); extra.append(d); setTimeout(() => d.remove(), 1500); }

/* his routine: back turned, a warning, then a look. It gets faster and sneakier. */
function away() {
  show('away'); double = false; say(T.go); put('flat', true); stage.className = ''; music(.55, 1 + level * .045);
  if (turns && turns === nextCall) { nextCall += 4 + Math.floor(Math.random() * 3); double = true; say(T.phone); put('flat', true); clip('bell', { vol: .7 }); later(warn, 3300); return; }
  later(warn, turns === 0 ? 3200 : rand(800, Math.max(1400, 2700 - level * 260)));
}
function warn() {
  double = false; show('warn'); const fake = level >= 1 && Math.random() < Math.min(.36, .12 + level * .05); stage.className = 'twitch'; music(.12, 1); clip('tak', { vol: .8, rate: .9 });
  later(() => fake ? feint() : look(), turns === 0 ? 950 : Math.max(190, 680 - level * 85));
}
function feint() { say(any(FAKE)); stage.className = ''; turns++; show('away'); music(.55, 1 + level * .045); later(warn, rand(700, 1700)); }
function look() {
  if (turns && performance.now() - lastPress < 200) { add(5); burst(t('near') + ' +5', 50, 43); }
  turns++; show('look'); music(0); stage.className = 'turned'; say(turns < 3 ? T.stop : any(SUS)); put(score < 40 ? 'flat' : any(['angry', 'flat', 'angry']), false); clip('slap', { vol: .7 });
  later(away, rand(750, 1900 - Math.min(700, level * 90)));
}
function press(x, y) {
  if (state === 'over') return;
  wake(); loadBank();
  if (state === 'ready') { $('#intro').hidden = true; $('#again').hidden = true; turns = 0; away(); }
  if (state === 'look') { if (performance.now() - since > 130) caught(); return; }
  lastPress = performance.now(); add(double ? 2 : 1); jelly();
  clip('tap' + (1 + score % 3), { rate: .8 + (score % 12) * .06, vol: .8 }); try { navigator.vibrate?.(8); } catch {}
  if (double && x != null) burst('x2', x, y, 'plus');
}
function add(k) {
  const was = wearNow(); score += k; scoreEl.textContent = score; scoreEl.animate?.([{ transform: 'scale(1.16)' }, { transform: 'scale(1)' }], 140);
  if (wearNow() !== was && state === 'away') put('flat', true);
  if (target && score > target && !passed) { passed = true; burst(t('beaten', target), 50, 43); clip('tada'); }
  if (Math.floor(score / 20) > level) { level = Math.floor(score / 20); place(level); clip('whoosh'); }
}
function caught() {
  clear(); show('over'); music(0); clip('dhan'); try { navigator.vibrate?.([60, 40, 160]); } catch {}
  record = score > best; if (record) { best = score; store.set('bubi-best', best); }
  put('angry', false); stage.className = 'caught'; burst(w(any(CAUGHT)), 50, 44); line.textContent = '';
  later(() => { if (state !== 'over') return; say(any(ROAST.find(r => score < r[0]).slice(1))); $('#best').textContent = target && score <= target ? t('short', target - score + 1) : record && score ? t('newBest') : `${t('best')}: ${best}`; if (record && score > 10) clip('tada'); $('#end').hidden = false; $('#retry').focus({ preventScroll: true }); }, 850);
}
function reset() {
  clear(); extra.innerHTML = ''; score = level = turns = lastPress = 0; passed = double = false; nextCall = 4; $('#end').hidden = true; $('#intro').hidden = false; $('#again').hidden = false; stage.className = ''; say(null); scoreEl.textContent = ''; place(0); put('flat', true); show('ready'); words();
}
function words() {
  $('#title').textContent = t('title'); $('#sub').textContent = target ? t('beat', target) : t('sub'); $('#retry').textContent = t('again'); $('#dare').textContent = t('dare'); $('#lang').textContent = lang === 'hi' ? 'English' : 'Hinglish';
  $('#top').textContent = best ? `${t('best')}: ${best}` : ''; if (said) line.textContent = w(said); if (state === 'over') $('#best').textContent = `${t('best')}: ${best}`;
}

/* touch anywhere on the game. Pressing down counts, so fast thumbs are not penalised */
stage.addEventListener('pointerdown', e => { if (e.target.closest('.ui')) return; const r = world.getBoundingClientRect(); press((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); });
bubi.addEventListener('click', e => { if (e.detail === 0) press(50, 60); });
bubi.addEventListener('keydown', e => { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault(); });
world.oncontextmenu = e => e.preventDefault();
document.addEventListener('visibilitychange', () => { if (document.hidden && ['away', 'warn', 'look'].includes(state)) { music(0); reset(); } });
$('#retry').onclick = () => { reset(); };
$('#mute').onclick = e => { muted = !muted; e.target.textContent = muted ? 'Unmute' : 'Mute'; music(state === 'away' ? .55 : 0); };
$('#lang').onclick = () => { lang = lang === 'hi' ? 'en' : 'hi'; try { localStorage.setItem('bubi-lang', lang); } catch {} words(); };

/* ---------- challenge a friend ---------- */
async function card() {
  await document.fonts.load('800 90px Gab').catch(() => {});
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1080; c.height = 1920;
  x.fillStyle = '#FF6A55'; x.fillRect(0, 0, 1080, 1920); x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  x.font = '800 60px Gab'; x.fillText('bubi.in', 540, 150); x.font = '800 460px Gab'; x.fillText(score, 540, 590);
  const [a, b] = lang === 'hi' ? ['baar dabaya, phir pakda gaya.', 'Tum kitna kar loge?'] : ['presses before he caught me.', 'How many can you do?'];
  x.font = '800 66px Gab'; x.fillText(a, 540, 720); x.font = '600 56px Gab'; x.fillText(b, 540, 815);
  const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(draw('angry', [], false, wearNow())); await i.decode(); x.drawImage(i, 90, 976, 900, 956);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
$('#dare').onclick = async () => {
  const blob = await card(), src = URL.createObjectURL(blob), msg = `${t('boast', score)} https://bubi.in/game?beat=${score}`, file = new File([blob], 'bubi.png', { type: 'image/png' });
  let can = false; try { can = navigator.canShare?.({ files: [file] }); } catch {}
  sheet.innerHTML = `<img src="${src}" alt="${t('boast', score)}"><div class="row">${window.PREVIEW ? `<p>${t('soon')}</p>` : `<a class="big" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">${t('wa')}</a>${can ? `<button class="big line" id="pic">${t('share')}</button>` : `<a class="big line" download="bubi.png" href="${src}">${t('save')}</a>`}`}<button class="plain" id="close">${t('close')}</button></div>`;
  if (can && $('#pic')) $('#pic').onclick = () => navigator.share({ files: [file], text: msg }).catch(() => {});
  $('#close').onclick = () => sheet.close(); sheet.onclose = () => URL.revokeObjectURL(src); sheet.showModal();
};
addEventListener('load', loadBank); reset();
}
