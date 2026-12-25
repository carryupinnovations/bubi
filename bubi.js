'use strict';
{
const $ = s => document.querySelector(s), world = $('#world'), stage = $('#stage'), line = $('#line'), bubi = $('#bubi'), extra = $('#extra'), share = $('#share');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK = '#2A1036', SKIN = '#FFB41F';
const MOODBG = { angry: '#FF6A55', sad: '#8CC4FF', sleep: '#3B1C5A', love: '#FFC9DA', sick: '#BFE38A', shock: '#FFD75E' };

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
/* the more you press, the worse he looks. He pops at 87, so the new Bubi starts clean. */
const wearAt = k => k >= 88 ? (k >= 93 ? 1 : 0) : k >= 74 ? 5 : k >= 57 ? 4 : k >= 45 ? 3 : k >= 25 ? 2 : k >= 10 ? 1 : 0;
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

/* ---------- the script: [line, mood, scene, props, extra data] ---------- */
const S = [
  ['Do not press.', 'calm'],
  ['Hey.', 'shock'],
  ['The sign says do not press.', 'flat'],
  ['You can read, yes?', 'flat'],
  ['Okay. Very funny. Stop now.', 'calm'],
  ['That is my stomach, not a doorbell.', 'shock'],
  ['Hehe. No. It tickles. Stop.', 'laugh', 'giggle'],
  ['That was not laughing. That was anger.', 'angry'],
  ['I will count to three.', 'angry'],
  ['One.', 'angry'],
  ['Two.', 'angry'],
  ['Two and a half.', 'angry'],
  ['Fine. I only know numbers up to two.', 'sad'],
  ['I will just stand over here.', 'smug', 'left'],
  ['Or here.', 'smug', 'right'],
  ['Catch me, then.', 'laugh', 'half', [], 'dodge'],
  ['I let you win.', 'sick', '', ['sweat']],
  ['There is no Bubi here.', 'calm', 'hide'],
  ['How did you find me?', 'shock'],
  ['Hello. I am Mr. Sharma. Bubi has moved to Pune.', 'calm', '', ['tash']],
  ['Mr. Sharma is also not for pressing.', 'angry', '', ['tash']],
  ['Only one of us is the real Bubi.', 'calm', 'gone', [], 'crowd'],
  ['It was the sweating, wasn’t it?', 'flat', '', ['sweat']],
  ['I will give you ₹10 to stop.', 'smug', '', ['note:10']],
  ['₹20. Final offer.', 'flat', '', ['note:20']],
  ['You took the money AND you pressed.', 'angry', 'shake'],
  ['Now I am too small to press.', 'calm', 'tiny'],
  ['NOW I AM BIG. GO HOME.', 'angry', 'giant shake'],
  ['Let’s see you press upside down.', 'smug', 'flip'],
  ['All the blood is going to my head.', 'sick', 'flip'],
  ['Thank you for flipping me back. That was not permission.', 'flat'],
  ['', 'flat', 'gone', [], 'crash'],
  ['I was pretending. Did you miss me?', 'smug'],
  ['Updating Bubi. Do not press.', 'sleep', '', [], 'load'],
  ['Update complete. New feature: hero entry.', 'smug', 'entry', ['shades', 'scarf'], 'entry'],
  ['I live in a box now.', 'calm', '', ['box:1']],
  ['Nobody is home.', 'calm', '', ['box:2']],
  ['Careful. That wall holds up the roof.', 'calm', '', ['box:3']],
  ['Not the box. NOT THE BOX.', 'calm', 'shake', ['box:4']],
  ['I had eleven years left on that box loan.', 'sad'],
  ['That’s it. I am calling my mother.', 'angry', '', ['phone']],
  ['WHO is pressing my son?', 'angry', 'mumsize shake', ['mum']],
  ['Wait. You look thin. Have you eaten?', 'sad', 'mumsize', ['mum']],
  ['Eat something first. Then press him.', 'love', 'mumsize', ['mum']],
  ['Mummy! Whose side are you on?', 'shock'],
  ['Now I am crying. Happy?', 'sad', '', ['tears'], 'flood', '16%'],
  ['This is all you.', 'sad', '', ['tears'], 'flood', '38%'],
  ['I cannot swim.', 'shock', 'float', ['ring'], 'flood', '46%'],
  ['Somebody pull the plug!', 'shock', 'float', ['ring'], 'plug', '46%'],
  ['Thank you. The answer is still no.', 'flat'],
  ['', 'flat', 'gone', [], 'interval'],
  ['Shh. Bubi is asleep.', 'sleep', 'night', [], 'zz'],
  ['Five more minutes.', 'sleep', 'night', [], 'zz'],
  ['WHO TURNED ON THE LIGHT?', 'angry', 'shake'],
  ['Look, a much better button. Press that.', 'smug', '', [], 'decoy'],
  ['It was connected to me. I did not think this through.', 'sick', 'shake'],
  ['Do you promise to stop?', 'calm', '', [], 'choice', ['I promise', 'No']],
  ['', 'flat'],
  ['Quick quiz. What is 2 + 2?', 'smug', '', [], 'choice', ['3', '4', '5', 'Bubi']],
  ['', 'flat'],
  ['Prove you are human. Select every photo of someone who wants to be pressed.', 'calm', 'gone', [], 'captcha'],
  ['Correct. There were none.', 'smug'],
  ['You have bent the floor.', 'shock', 'tilt'],
  ['Even the words are leaving.', 'sad', 'fall', [], 'fall'],
  ['…', 'flat'],
  ['I am ignoring you.', 'back'],
  ['Still ignoring you.', 'back'],
  ['WHAT?', 'angry', 'shake'],
  ['I am invisible.', 'calm', 'ghost'],
  ['You can see my eyes, can’t you?', 'sad', 'ghost'],
  ['Now you have two problems.', 'smug', 'gone', [], 'pair', ['Press him.', 'No, him.']],
  ['That was my twin. We were separated at a mela.', 'shock', '', [], 'drama'],
  ['My turn.', 'angry', '', [], 'poke'],
  ['Not so nice, is it?', 'smug'],
  ['I have hired a lawyer.', 'smug', '', ['tie']],
  ['Your honour, they are doing it right now.', 'shock', '', ['tie']],
  ['Guilty. I sentence you to 24 more presses.', 'angry', 'mumsize', ['wig']],
  ['That is the opposite of what I asked for.', 'shock', '', ['tie']],
  ['Fine. Hold me down and get it over with.', 'flat', '', [], 'hold'],
  ['That was nearly a hug.', 'love'],
  ['We nearly hugged. Now it has to rain.', 'love', '', ['scarf'], 'rain'],
  ['♪ Do not press, do not press ♪', 'laugh', 'dance', ['shades'], 'song'],
  ['The background dancers want to be paid.', 'flat', '', ['shades'], 'crew'],
  ['Why do I feel round?', 'shock', 'b1'],
  ['Something is filling up.', 'sick', 'b2'],
  ['Do not press a balloon.', 'shock', 'b3'],
  ['I am begging you.', 'sad', 'b4', ['sweat']],
  ['', 'shock', 'gone', [], 'pop'],
  ['Hi! I’m new. What happened to the last guy?', 'love', 'half'],
  ['I see. It was you.', 'flat', 'half'],
  ['Ten more. Then something happens.', 'smug'],
  ['It is not worth it. Turn back.', 'flat'],
  ['This is the climax. Somebody bring wind.', 'angry', '', ['scarf'], 'wind'],
  ['Seven left. I learned to count for you.', 'love'],
  ['Six. I practised at night.', 'love'],
  ['You could have left at any time.', 'calm'],
  ['You didn’t.', 'calm'],
  ['Can I tell you something?', 'sad'],
  ['The sign was never to stop you.', 'sad'],
  ['It gets quiet here when nobody presses.', 'sad'],
  ['Thank you for pressing.', 'love', '', [], 'finale']
];
/* English line -> Hinglish line. Edit either side to change the joke. */
const HI = {
  'Do not press.': 'Dabana mana hai.', 'Hey.': 'Oye.', 'The sign says do not press.': 'Likha hai na, dabana mana hai.', 'You can read, yes?': 'Arre bhai! Padhna nahi aata kya?', 'Okay. Very funny. Stop now.': 'Bas! Bahut ho gaya mazaak!',
  'That is my stomach, not a doorbell.': 'Pet hai mera! Doorbell nahi hai!', 'Hehe. No. It tickles. Stop.': 'Hehe. Hatt! Gudgudi hoti hai!', 'That was not laughing. That was anger.': 'Hansa nahi tha main. Gussa tha, gussa!', 'I will count to three.': 'Teen tak ginunga!', 'One.': 'Ek.', 'Two.': 'Do.', 'Two and a half.': 'Dhaai.',
  'Fine. I only know numbers up to two.': 'Aage ki ginti nahi aati yaar.', 'I will just stand over here.': 'Main idhar khada ho jaata hoon.', 'Or here.': 'Ya phir idhar.', 'Catch me, then.': 'Pakad ke dikha!', 'I let you win.': 'Maine jaan ke jeetne diya.', 'There is no Bubi here.': 'Yahaan koi Bubi nahi hai.', 'How did you find me?': 'Dhoondh kaise liya?',
  'Hello. I am Mr. Sharma. Bubi has moved to Pune.': 'Namaste. Main Sharma ji. Bubi Pune chala gaya.', 'Mr. Sharma is also not for pressing.': 'Sharma ji ko bhi nahi dabate!', 'Only one of us is the real Bubi.': 'Inme se asli Bubi kaun?', 'It was the sweating, wasn’t it?': 'Paseene se pakda gaya na?', 'I will give you ₹10 to stop.': '₹10 le, aur nikal.', '₹20. Final offer.': 'Chalo ₹20. Aakhri.', 'You took the money AND you pressed.': 'Paise bhi le liye, aur dabaya bhi! Chor!',
  'Now I am too small to press.': 'Ab itna chhota hoon, dabaoge kaise?', 'NOW I AM BIG. GO HOME.': 'AB MAIN BADA HOON. GHAR JAO.', 'Let’s see you press upside down.': 'Ulta ho gaya. Ab daba ke dikha.', 'All the blood is going to my head.': 'Saara khoon sar mein aa raha hai.', 'Thank you for flipping me back. That was not permission.': 'Seedha karne ka shukriya. Yeh permission nahi thi.', 'I was pretending. Did you miss me?': 'Acting thi. Yaad aayi meri?',
  'Updating Bubi. Do not press.': 'Bubi update ho raha hai. Dabana mat.', 'Update complete. New feature: hero entry.': 'Update ho gaya. Naya feature: hero entry.', 'I live in a box now.': 'Ab main dabbe mein rehta hoon.', 'Nobody is home.': 'Ghar par koi nahi hai.', 'Careful. That wall holds up the roof.': 'Aaram se! Chhat usi deewar par tiki hai.', 'Not the box. NOT THE BOX.': 'Dabba nahi! DABBA NAHI!', 'I had eleven years left on that box loan.': 'Dabbe ki EMI gyarah saal baaki thi.',
  'That’s it. I am calling my mother.': 'Bas. Mummy ko phone lagata hoon.', 'WHO is pressing my son?': 'KAUN daba raha hai mere bete ko?', 'Wait. You look thin. Have you eaten?': 'Arre, kitne duble ho gaye ho! Khana khaya?', 'Eat something first. Then press him.': 'Pehle khana kha lo. Phir daba lena.', 'Mummy! Whose side are you on?': 'Mummy! Aap kiski taraf ho?', 'Now I am crying. Happy?': 'Ab ro raha hoon. Khush?', 'This is all you.': 'Yeh sab tumhari wajah se.', 'I cannot swim.': 'Mujhe tairna nahi aata!', 'Somebody pull the plug!': 'Koi plug nikaalo!', 'Thank you. The answer is still no.': 'Shukriya. Jawaab ab bhi na hai.',
  'Shh. Bubi is asleep.': 'Shh. Bubi so raha hai.', 'Five more minutes.': 'Bas paanch minute aur.', 'WHO TURNED ON THE LIGHT?': 'LIGHT KISNE JALAYI?', 'Look, a much better button. Press that.': 'Woh dekho, mast button. Usko dabao.', 'It was connected to me. I did not think this through.': 'Woh mujhse hi juda tha. Socha nahi tha maine.', 'Do you promise to stop?': 'Promise karo, ab nahi dabaoge?', 'Quick quiz. What is 2 + 2?': 'Chhota sa sawaal. 2 + 2 kitna?',
  'Prove you are human. Select every photo of someone who wants to be pressed.': 'Insaan ho? Woh photo chuno jo khud dabna chahta hai.', 'Correct. There were none.': 'Sahi jawaab. Koi nahi chahta.', 'You have bent the floor.': 'Zameen tedhi kar di tumne.', 'Even the words are leaving.': 'Shabd bhi chhod ke ja rahe hain.', 'I am ignoring you.': 'Main ignore kar raha hoon.', 'Still ignoring you.': 'Abhi bhi ignore kar raha hoon.', 'WHAT?': 'KYA HAI?', 'I am invisible.': 'Main gayab hoon.', 'You can see my eyes, can’t you?': 'Aankhein dikh rahi hain, na?',
  'Now you have two problems.': 'Ab do-do museebat.', 'That was my twin. We were separated at a mela.': 'Mera bhai! Mele mein kho gaya tha!', 'My turn.': 'Ab meri baari.', 'Not so nice, is it?': 'Achha nahi laga na?', 'I have hired a lawyer.': 'Maine vakeel kar liya hai.', 'Your honour, they are doing it right now.': 'Judge sahab! Yeh abhi bhi daba rahe hain!', 'Guilty. I sentence you to 24 more presses.': 'Saza! Chaubees baar aur dabao!', 'That is the opposite of what I asked for.': 'Maine iska ulta maanga tha!', 'Fine. Hold me down and get it over with.': 'Theek hai. Daba ke rakho, khatam karo.', 'That was nearly a hug.': 'Gale lagte lagte reh gaye.',
  'We nearly hugged. Now it has to rain.': 'Gale lagne wale the. Ab baarish toh banti hai.', '♪ Do not press, do not press ♪': '♪ Press na karo, press na karo ♪', 'The background dancers want to be paid.': 'Peeche waale dancers paise maang rahe hain.', 'Why do I feel round?': 'Main gol kyun ho raha hoon?', 'Something is filling up.': 'Andar kuch bhar raha hai.', 'Do not press a balloon.': 'Gubbare ko nahi dabate.', 'I am begging you.': 'Haath jodta hoon. Mat dabao.', 'Hi! I’m new. What happened to the last guy?': 'Namaste! Main naya hoon. Purana waala kahaan gaya?', 'I see. It was you.': 'Achha. Toh tumne kiya.',
  'Ten more. Then something happens.': 'Das aur. Phir kuch hoga.', 'It is not worth it. Turn back.': 'Koi fayda nahi. Laut jao.', 'This is the climax. Somebody bring wind.': 'Climax hai. Koi pankha chalao!', 'Seven left. I learned to count for you.': 'Saat baaki. Tumhare liye ginti seekh li.', 'Six. I practised at night.': 'Chhe. Raat bhar practice ki.', 'You could have left at any time.': 'Tum kabhi bhi ja sakte the.', 'You didn’t.': 'Gaye nahi.', 'Can I tell you something?': 'Ek baat bolun?', 'The sign was never to stop you.': 'Woh board rokne ke liye nahi tha.', 'It gets quiet here when nobody presses.': 'Koi nahi dabata, toh akela lagta hai.', 'Thank you for pressing.': 'Dabane ke liye, dhanyavaad.',
  'We finished. Go home.': 'Khatam ho gaya. Ghar jao.', 'There is no 102.': '102 kuch nahi hai.', 'Call your mother. She worries.': 'Mummy ko phone karo. Chinta karti hain.', 'Fine. Stay. But sit quietly.': 'Theek hai, ruko. Par chup baitho.', 'You again.': 'Phir tum.', 'Oh no. You came back.': 'Hey bhagwan. Phir aa gaye.', 'You came back.': 'Tum wapas aaye.',
  'Good. Keep not pressing.': 'Shabaash. Aise hi mat dabao.', 'Is it over?': 'Khatam hua kya?', 'You may leave now.': 'Ab ja sakte ho.', 'Hello? Are you still there?': 'Hello? Ho ya gaye?', 'Good. Exactly like that.': 'Shabaash. Bilkul aise hi.', 'You are very good at this.': 'Tum toh isme expert ho.', 'Ten more seconds and I’ll believe you.': 'Das second aur, phir maan jaunga.', 'You listened. Nobody listens.': 'Tumne baat maani. Koi nahi maanta.',
  'Too slow.': 'Bahut slow.', 'Nope.': 'Na na.', 'Over here.': 'Idhar!', 'Not me.': 'Main nahi.', 'It says do not press.': 'Likha hai, dabana mat.', 'Stuck at 99%. Fine. Press.': '99% par atak gaya. Chalo, dabao.', 'Not me. The plug!': 'Mujhe nahi, plug ko!', 'Not me. The nice red one.': 'Mujhe nahi. Laal waala.', 'Use the buttons. For once.': 'Button dabao. Ek baar toh.', 'You lasted zero seconds.': 'Zero second tike.', 'At least you are honest.': 'Kam se kam sach toh bola.', 'Wrong. The answer was “leave”.': 'Galat. Sahi jawaab tha “jao”.', 'Clever. And yet, here you are.': 'Hoshiyaar ho. Phir bhi yahaan ho.', 'I also only know up to two.': 'Ginti tumhari bhi kamzor hai.', 'Flattery will not work. Say it again.': 'Maska mat lagao. Phir se bolo.',
  'Look at that face. Try again.': 'Shakal dekho uski. Phir se.', 'Press him.': 'Isko dabao.', 'No, him.': 'Nahi, isko.', 'Boop.': 'Tapaak.', 'Longer. Commit.': 'Aur der tak. Dil se.', 'You popped him.': 'Phod diya usko.', 'Slow motion costs extra.': 'Slow motion ka alag charge.', 'Same mole. Same locket. Same stomach.': 'Wahi til. Wahi locket. Wahi pet.',
  'Close Bubi': 'Bubi band karo', 'Say sorry': 'Sorry bolo', 'Plug': 'Plug', 'Press': 'Dabao', 'I promise': 'Promise', 'No': 'Nahi', 'Verify': 'Check karo', 'Oh no': 'Arre nahi', 'Show everyone': 'Sabko dikhao', 'Start again': 'Phir se', 'Back to my seat': 'Seat par wapas', 'Start from zero': 'Zero se shuru karo',
  'Bubi has stopped working.': 'Bubi ne kaam karna band kar diya.', 'He says it is your fault.': 'Bol raha hai galti tumhari hai.', 'Interval': 'Interval', '50 presses done. 50 to go. Samosas are outside.': '50 ho gaye, 50 baaki. Samose bahar milenge.'
};
const AFTER = ['We finished. Go home.', 'There is no 102.', 'Call your mother. She worries.', 'Fine. Stay. But sit quietly.'];
const NAGS = ['Good. Keep not pressing.', 'Is it over?', 'You may leave now.', 'Hello? Are you still there?'];
const GIVEUP = 100;

/* ---------- state ---------- */
const store = { get() { try { return Math.max(0, Math.min(999, parseInt(localStorage.getItem('bubi-count')) || 0)); } catch { return 0; } }, set(v) { try { localStorage.setItem('bubi-count', v); } catch {} } };
let n = 0, gate = null, timers = [], muted = false, reply = '', lastSaid = '', plain = true, listened = false;
const later = (f, ms) => timers.push(setTimeout(f, ms));
let lang = 'hi', said = ''; try { lang = localStorage.getItem('bubi-lang') || 'hi'; } catch {}
const tr = t => lang === 'hi' ? HI[t] ?? t : t;
const say = (en, keep = true) => { said = en; const t = tr(en); line.textContent = t; line.classList.toggle('long', t.length > 34); if (keep && t.length > 3) lastSaid = t; };
const paint = (mood, props, back) => { bubi.innerHTML = draw(mood, props, back, wearAt(n)); look(); };

/* ---------- sound ---------- */
let ac, out;
function wake() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (!out) { out = ac.createDynamicsCompressor(); out.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); } catch {} }
function squeak(f = 1) {
  if (muted) return;
  wake(); if (typeof clip === 'function' && clip('tap' + (1 + Math.floor(Math.random() * 3)), { rate: f * (.88 + Math.random() * .3) })) return;
  try {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime, b = (420 + Math.random() * 160) * f;
    o.type = 'triangle'; o.frequency.setValueAtTime(b, t); o.frequency.exponentialRampToValueAtTime(b * 1.9, t + .07); o.frequency.exponentialRampToValueAtTime(b * .8, t + .19);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.2, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .21);
    o.connect(g).connect(out); o.start(t); o.stop(t + .22);
  } catch {}
}

/* original tunes, played with oscillators: no recordings, nothing to license */
function note(f, len = .22, type = 'triangle', vol = .14, bend = 1) {
  if (muted || !ac) return;
  try {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.setValueAtTime(f, t); if (bend !== 1) o.frequency.exponentialRampToValueAtTime(f * bend, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(out); o.start(t); o.stop(t + len + .02);
  } catch {}
}
const hz = k => 294 * 2 ** (k / 12);
const dhan = () => [0, 1, 7, 12].forEach(k => note(hz(k - 24), 1, 'sawtooth', .09, .97));
function tune() {
  if (clip('song', { loop: true })) return;
  const T = [7, 7, 8, 7, 4, 4, 5, null, 5, 5, 7, 5, 1, 1, 0, null, 0, 4, 7, 12, 11, 8, 7, null, 8, 7, 5, 4, 1, 1, 0, null];
  let i = 0; const step = () => { const k = T[i % T.length]; if (k !== null) note(hz(k), .24, 'triangle', .15); if (i % 4 === 0) note(150, .2, 'sine', .3, .45); if (i % 4 === 2 || i % 8 === 7) note(420, .07, 'sine', .13, .8); i++; if (i < 160) later(step, 190); }; later(step, 260);
}

/* sound effects: each is a short original recipe */
function hiss(len = .2, vol = .2, from = 2000, to = 400, type = 'bandpass', q = 1) {
  if (muted || !ac) return;
  const t = ac.currentTime, buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * len), ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const b = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  b.buffer = buf; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); b.connect(f).connect(g).connect(out); b.start(t);
}
const seq = (a, f) => a.forEach((x, i) => later(() => f(x, i), Array.isArray(x) ? x[0] : x));
const SFX = {
  boing() { seq([0, 90, 180, 270, 360], (_, i) => note(260 - i * 28, .13, 'triangle', .26 - i * .04, i % 2 ? .6 : 1.9)); },
  boom() { note(120, 1.1, 'sine', .55, .25); note(62, 1.3, 'triangle', .4, .5); hiss(.35, .25, 900, 80, 'lowpass'); },
  punch() { hiss(.16, .6, 3200, 300); note(190, .25, 'square', .16, .25); later(() => { hiss(.35, .3, 1400, 160); note(90, .4, 'sine', .5, .4); }, 90); },
  scratch() { hiss(.11, .5, 700, 3800, 'bandpass', 3); later(() => hiss(.2, .5, 3600, 350, 'bandpass', 3), 110); },
  bell() { note(784, .5, 'sine', .28); later(() => note(622, .8, 'sine', .28), 330); },
  giggle() { seq([0, 95, 190, 285, 380, 475], (_, i) => note(620 - i * 35, .085, 'triangle', .2, 1.35)); },
  roll() { for (let i = 0; i < 18; i++) later(() => hiss(.05, .12 + i * .012, 1800, 900), i * 45); later(SFX.tak, 830); },
  tak() { hiss(.09, .45, 2600, 900); note(210, .14, 'triangle', .3, .5); },
  sad() { [330, 311, 294, 262].forEach((f, i) => later(() => note(f, i === 3 ? .8 : .24, 'sawtooth', .1, i === 3 ? .82 : .97), i * 260)); },
  whoosh() { hiss(.35, .3, 400, 3000, 'bandpass', 1.5); },
  cash() { hiss(.05, .3, 5000, 4000); note(1568, .12, 'sine', .2); later(() => note(2093, .5, 'sine', .22), 110); },
  wrong() { note(135, .22, 'square', .12); later(() => note(110, .5, 'square', .12), 240); },
  smash() { hiss(.6, .5, 1800, 200); [0, 70, 130, 210, 300].forEach(t => later(() => hiss(.08, .3, 900 + Math.random() * 1500, 400), t)); note(90, .5, 'sine', .45, .4); },
  dhan, slide() { note(900, .7, 'triangle', .18, .25); },
  snore() { hiss(.8, .16, 220, 420, 'bandpass', 5); later(() => note(900, .7, 'sine', .07, .5), 950); },
  crickets() { for (let k = 0; k < 4; k++) [0, 70, 140].forEach(t => later(() => note(4300, .045, 'sine', .07), 250 + k * 520 + t)); },
  gavel() { [0, 260, 520].forEach(t => later(SFX.tak, t)); },
  pop() { hiss(.1, .7, 1500, 3000); SFX.boom(); },
  tada() { [0, 4, 7, 12].forEach((k, i) => later(() => note(hz(k), i === 3 ? 1.1 : .16, 'sawtooth', .09), i * 120)); }
};
/* press -> [sound effect, comic burst] */
const CUE = {
  1: ['boing', 'TOING!'], 2: ['honk'], 3: ['scratch', 'ARRE!'], 4: ['boom', 'BAS!'], 5: ['bell', 'DING DONG!'], 6: ['giggle', 'HEE HEE!'], 7: ['boom', 'DHAMM!'], 8: ['roll'],
  9: ['tak', 'EK!'], 10: ['tak', 'DO!'], 11: ['honk', 'DHAAI!'], 12: ['sad'], 13: ['whoosh'], 14: ['whoosh'], 15: ['whistle'], 16: ['sad'], 17: ['vanish', 'GAYAB!'], 18: ['boing'], 19: ['tada'], 21: ['roll'], 22: ['slap'],
  23: ['cash'], 24: ['cash'], 25: ['punch', 'DHISHOOM!'], 26: ['vanish'], 27: ['smash', 'DHADAAM!'], 28: ['slide'], 30: ['slide'], 31: ['honk'], 32: ['tada'], 34: ['entry'],
  35: ['gavel'], 36: ['gavel', 'THAK THAK!'], 37: ['tak'], 38: ['smash', 'DHADAAM!'], 39: ['sad'], 40: ['bell'], 41: ['dhan'], 42: ['slap'], 44: ['boing'], 45: ['sad'], 46: ['splash'], 47: ['splash', 'CHHAPAAK!'], 49: ['slide'],
  50: ['bell'], 51: ['snore'], 52: ['snore'], 53: ['scratch'], 54: ['cash'], 55: ['punch', 'DHISHOOM!'], 57: ['slap'], 59: ['honk'], 60: ['whistle'], 61: ['cash'], 62: ['slide'], 64: ['crickets'], 65: ['honk'], 66: ['crickets'], 67: ['boom'], 68: ['vanish', 'GAYAB!'], 69: ['giggle'],
  73: ['giggle'], 74: ['tada'], 75: ['whistle'], 76: ['gavel', 'THAK THAK!'], 77: ['sad'], 79: ['tada'], 80: ['rain'], 82: ['cash'], 87: ['pop', 'PHATTAAK!'], 88: ['tada'], 89: ['dhan'], 90: ['roll'], 91: ['crickets'], 92: ['drama'], 93: ['tada'], 95: ['slap'], 98: ['crickets'], 100: ['tada']
};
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
function quiet() { playing.forEach(({ b, g }) => { try { g.gain.setTargetAtTime(0, ac.currentTime, .05); b.stop(ac.currentTime + .3); } catch {} }); playing = []; }
const OLD = { honk: 'wrong', vanish: 'whoosh', slap: 'tak', splash: 'whoosh', drama: 'dhan', whistle: 'bell', rain: 'whoosh', entry: 'tada' };
function cue(k) {
  const c = CUE[k]; if (!c) return;
  if (c[0]) clip(c[0]) || SFX[OLD[c[0]] || c[0]]?.();
  if (c[1]) { const d = box('bam'); d.textContent = c[1]; d.style.cssText = `--a:${k % 2 ? -9 : 8}deg;--x:${k % 2 ? 27 : 73}%`; d.setAttribute('aria-hidden', 'true'); later(() => d.remove(), 1500); if (!calm) { world.classList.remove('hit'); void world.offsetWidth; world.classList.add('hit'); } }
}

/* ---------- scenes ---------- */
const btn = (text, cls, fn) => { const b = document.createElement('button'); b.className = cls; if (text[0] === '<') b.innerHTML = text; else { b.dataset.en = text; b.textContent = tr(text); } b.onclick = fn; return b; };
const words = (tag, en) => `<${tag} data-en="${en}">${tr(en)}</${tag}>`;
const box = cls => { const d = document.createElement('div'); d.className = cls; extra.append(d); return d; };
function burst(colors, count = 46) {
  if (calm) count = 12;
  for (let i = 0; i < count; i++) {
    const b = box('bit'), a = Math.random() * 6.28, r = 160 + Math.random() * 420;
    b.style.cssText = `--s:${10 + Math.random() * 22}px;--c:${colors[i % colors.length]};--r:${i % 3 ? '3px' : '50%'};--t:${.9 + Math.random() * 1.1}s;--x:${Math.cos(a) * r}px;--y:${Math.sin(a) * r}px;--a:${Math.random() * 900}deg`;
    later(() => b.remove(), 2200);
  }
}
const FX = {
  dodge() {
    let left = 3; const spots = [[-28, -34], [27, -12], [-20, -4]], mover = $('#mover');
    gate = () => {
      if (!left) return advance();
      const [x, y] = spots[3 - left--]; squeak(1.4);
      mover.style.transform = `translateX(-50%) translate(${x}vw,${y}svh) scale(.4)`; say(['Too slow.', 'Nope.', 'Over here.'][left]);
    };
  },
  crowd() {
    gate = () => {}; const g = box('crowd'), real = Math.floor(Math.random() * 12);
    for (let i = 0; i < 12; i++) { const b = btn(draw('calm', i === real ? ['sweat'] : []), 'mini', () => { if (i === real) return advance(); squeak(1.5); b.innerHTML = draw('angry'); say('Not me.'); }); b.setAttribute('aria-label', i === real ? 'A sweating Bubi' : 'A Bubi'); g.append(b); }
  },
  crash() { gate = () => {}; const c = box('crash'); c.innerHTML = words('h2', 'Bubi has stopped working.') + words('p', 'He says it is your fault.'); const o = document.createElement('div'); o.className = 'opts'; o.append(btn('Close Bubi', 'big', advance), btn('Say sorry', 'big line', advance)); c.append(o); },
  load() { let ok = false; box('load').innerHTML = '<i></i>'; gate = () => ok ? advance() : say('It says do not press.'); later(() => { ok = true; say('Stuck at 99%. Fine. Press.'); }, 2700); },
  flood(h) { const w = box('water'); w.style.setProperty('--h', h); },
  plug(h) { FX.flood(h); $('.water').style.animation = 'none'; gate = () => say('Not me. The plug!'); extra.append(btn('Plug', 'plug', advance)); },
  confetti() { burst(['#fff', '#E5322D', INK, SKIN]); },
  entry() { later(() => say('Slow motion costs extra.'), 3400); },
  interval() {
    gate = () => {}; const c = box('interval'); c.innerHTML = `<i></i><i></i><div>${words('h2', 'Interval')}${words('p', '50 presses done. 50 to go. Samosas are outside.')}</div>`;
    c.lastChild.append(btn('Back to my seat', 'big', advance)); $('#line').textContent = '';
  },
  drama() { const real = ready(); if (real) later(() => clip('drama'), 650); if (calm) return; const m = $('#mover'); m.style.transition = 'transform .12s'; m.style.transformOrigin = '50% 45%'; [0, 1, 2].forEach(i => later(() => { m.style.transform = `translateX(-50%) scale(${1.22 + i * .3})`; if (!real) dhan(); }, 650 + i * 620)); later(() => { m.style.transition = m.style.transformOrigin = ''; m.style.transform = ''; say('Same mole. Same locket. Same stomach.'); }, 3300); },
  rain() { const w = box('rain'); for (let i = 0; i < 60; i++) { const d = document.createElement('i'); d.style.cssText = `left:${Math.random() * 100}%;animation-delay:-${Math.random()}s;animation-duration:${.55 + Math.random() * .4}s`; w.append(d); } },
  song() { tune(); const p = box('troupe'); for (let i = 0; i < 6; i++) p.innerHTML += `<span class="mini">${draw(i % 2 ? 'laugh' : 'love')}</span>`; },
  crew() { const p = box('troupe still'); for (let i = 0; i < 6; i++) p.innerHTML += `<span class="mini">${draw(i % 2 ? 'angry' : 'flat')}</span>`; },
  wind() { const w = box('wind'); for (let i = 0; i < 16; i++) { const d = document.createElement('i'); d.style.cssText = `top:${8 + Math.random() * 84}%;animation-delay:${Math.random() * 2}s;animation-duration:${.9 + Math.random()}s`; w.append(d); } },
  zz() { box('zz').textContent = 'z'; const b = box('zz'); b.textContent = 'z'; b.style.animationDelay = '1.2s'; },
  decoy() { gate = () => say('Not me. The nice red one.'); extra.append(btn('Press', 'decoy', advance)); },
  choice(opts) {
    gate = () => say('Use the buttons. For once.'); const o = box('opts');
    const R = { 'I promise': 'You lasted zero seconds.', No: 'At least you are honest.', 3: 'Wrong. The answer was “leave”.', 4: 'Clever. And yet, here you are.', 5: 'I also only know up to two.', Bubi: 'Flattery will not work. Say it again.' };
    opts.forEach(t => o.append(btn(t, 'big', () => { reply = R[t]; advance(); })));
  },
  captcha() {
    gate = () => {}; const c = box('captcha'), m = ['angry', 'flat', 'sad', 'sick', 'shock', 'angry', 'sad', 'flat', 'sick'];
    m.slice(0, 6).forEach(x => { const b = btn(draw(x), 'mini', () => { squeak(1.4); b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }); b.setAttribute('aria-label', x + ' Bubi'); b.setAttribute('aria-pressed', 'false'); c.append(b); });
    c.append(btn('Verify', 'big', () => { if (c.querySelector('[aria-pressed=true]')) { say('Look at that face. Try again.'); c.querySelectorAll('[aria-pressed]').forEach(b => b.setAttribute('aria-pressed', 'false')); } else advance(); }));
  },
  fall() { const t = line.textContent; line.innerHTML = t.split(' ').map((w, i) => `<span style="--i:${i * 3}">${w} </span>`).join(''); },
  pair(says) { gate = () => {}; const p = box('pair'); says.forEach((t, i) => { const b = btn(draw(i ? 'angry' : 'smug'), 'mini', advance); b.setAttribute('aria-label', 'Bubi number ' + (i + 1)); p.append(b); }); later(() => say(says[0]), 1500); later(() => say(says[1]), 2900); },
  poke() { let ok = false; gate = () => ok && advance(); if (!calm) { box('finger'); stage.classList.add('poked'); } later(() => { squeak(.5); try { navigator.vibrate?.(120); } catch {} say('Boop.'); }, 700); later(() => { ok = true; }, 1000); },
  hold() {
    const bar = box('hold'); bar.innerHTML = '<i></i>'; const fill = bar.firstChild; let raf, t0;
    gate = e => { if (e && e.detail === 0) advance(); };
    const stop = () => { cancelAnimationFrame(raf); fill.style.width = 0; if (t0) say('Longer. Commit.'); t0 = 0; };
    bubi.onpointerdown = e => { t0 = performance.now(); try { bubi.setPointerCapture(e.pointerId); } catch {} const step = t => { const k = Math.max(0, (t - t0) / 1600); fill.style.width = Math.min(100, k * 100) + '%'; if (k >= 1) { t0 = 0; skipClick = true; setTimeout(() => skipClick = false, 1500); advance(); } else raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
    bubi.onpointerup = bubi.onpointercancel = stop;
  },
  pop() { let ok = false; gate = () => ok && advance(); burst([SKIN, SKIN, INK, '#fff'], 60); world.onclick = () => ok && advance(); later(() => say('You popped him.'), 1100); later(() => { ok = true; const o = box('opts'); o.append(btn('Oh no', 'big', e => { e.stopPropagation(); advance(); })); }, 1900); },
  finale() { burst(['#fff', '#FF6F91', SKIN, INK], 70); later(() => { const e = box('end'); e.append(btn('Show everyone', 'big', openShare), btn('Start again', 'big light', restart)); }, 1700); }
};

/* ---------- backgrounds and jelly ---------- */
const B = window.BUBI_SCENES || { art: {}, light: [], at: {} }; let place = '';
function setScene(k) { const next = B.at[k] || ''; if (next !== place) { place = next; const e = $('#scene'); e.innerHTML = B.art[next] || ''; e.className = next ? 'in' : ''; } return next; }
function jelly() {
  if (calm || !bubi.animate) return;
  bubi.animate([{ transform: 'scale(1.12,.8)' }, { transform: 'scale(.92,1.1)' }, { transform: 'scale(1.06,.94)' }, { transform: 'scale(.98,1.03)' }, { transform: 'scale(1)' }], { duration: 620, easing: 'ease-out' });
}

/* ---------- engine ---------- */
let skipClick = false;
function render() {
  timers.forEach(clearTimeout); timers = []; quiet(); gate = null; extra.innerHTML = ''; world.onclick = null;
  bubi.onpointerdown = bubi.onpointerup = bubi.onpointercancel = null; $('#mover').style.cssText = '';
  const s = S[n] || [AFTER[(n - 101) % AFTER.length], 'love'];
  let [text, mood, cls = '', props = [], fx, arg] = s;
  if (!text && reply) { text = reply; reply = ''; } else if (!text && !fx) text = 'You again.';
  const back = mood === 'back', ghost = cls.includes('ghost');
  stage.className = ''; void stage.offsetWidth; stage.className = cls;
  world.style.setProperty('--bg', MOODBG[mood] || '#FF9DBB'); const place = setScene(n); world.style.color = (place ? B.light.includes(place) : mood === 'sleep') ? '#fff' : '';
  say(text);
  paint(back ? 'flat' : mood, props, back);
  if (ghost) bubi.querySelector('.skin').style.opacity = 0;
  $('#count').textContent = n ? n : ''; $('#hint').hidden = n > 0; $('#again').hidden = !n; share.hidden = n < 5; share.textContent = n >= GIVEUP ? 'Share' : 'I give up';
  plain = !fx && !cls.includes('gone');
  if (fx) FX[fx](arg);
  idle();
}
function advance() {
  n++; store.set(n); if (CUE[n]?.[0]) wake(); else squeak(n > 83 && n < 88 ? 1 + (n - 83) * .2 : 1); try { navigator.vibrate?.(12); } catch {}
  if (scrollY) scrollTo(0, 0);
  loadBank(); render(); jelly(); cue(n);
}
function restart() { n = 0; listened = false; store.set(0); render(); }
bubi.onclick = e => { if (skipClick) { skipClick = false; return; } gate ? gate(e) : advance(); };
bubi.onkeydown = e => { if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault(); };
world.oncontextmenu = e => e.preventDefault();

/* doing nothing is also a choice */
function idle() {
  if (n === 0) {
    later(() => say('Good. Exactly like that.', false), 9000);
    later(() => { say('You are very good at this.', false); paint('smug', []); }, 22000);
    later(() => { say('Ten more seconds and I’ll believe you.', false); }, 35000);
    later(() => { listened = true; say('You listened. Nobody listens.'); paint('love', []); world.style.setProperty('--bg', MOODBG.love); burst(['#fff', '#FF6F91', SKIN, INK], 60); share.hidden = false; share.textContent = 'Share'; const e = box('end'); e.style.bottom = 'auto'; e.style.top = '40%'; e.append(btn('Show everyone', 'big', openShare)); }, 45000);
  } else if (plain && n < 97) later(() => say(NAGS[n % NAGS.length], false), 12000);
}
addEventListener('visibilitychange', () => { if (n === 0 && !listened) render(); });

/* eyes follow the pointer */
let px = innerWidth / 2, py = innerHeight * .3;
function look() {
  const p = bubi.querySelector('.pup'); if (!p) return;
  const r = bubi.getBoundingClientRect(), dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * .41), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160) * 11, f = stage.classList.contains('flip') ? -1 : 1;
  const lid = bubi.innerHTML.includes('#F09A00'), y = dy / d * k * f;
  p.style.transform = `translate(${(dx / d * k * f).toFixed(1)}px, ${(lid ? Math.max(5, y) : y).toFixed(1)}px)`;
}
let moved = 0;
const seen = e => { moved = performance.now(); px = e.clientX; py = e.clientY; look(); };
addEventListener('pointermove', seen, { passive: true }); addEventListener('pointerdown', seen, { passive: true });
if (!calm) setInterval(() => { if (performance.now() - moved > 2200 && !document.hidden) { px = Math.random() * innerWidth; py = innerHeight * (.15 + Math.random() * .8); look(); } }, 1500);
function showLang() { $('#lang').textContent = lang === 'hi' ? 'English' : 'Hinglish'; }
$('#lang').onclick = () => { lang = lang === 'hi' ? 'en' : 'hi'; try { localStorage.setItem('bubi-lang', lang); } catch {} showLang(); if (line.textContent) say(said); document.querySelectorAll('[data-en]').forEach(e => { e.textContent = tr(e.dataset.en); }); };
showLang();
$('#mute').onclick = e => { muted = !muted; if (muted) quiet(); e.target.textContent = muted ? 'Unmute' : 'Mute'; e.target.setAttribute('aria-pressed', muted); };

/* ---------- share ---------- */
const URL_ = 'https://bubi.in';
const boast = () => lang === 'hi' ? (listened && n === 0 ? 'Maine Bubi ko nahi dabaya. Tum dabaoge.' : n >= 100 ? 'Maine Bubi ko 100 baar dabaya. Mujhe ending pata hai.' : `Maine Bubi ko ${n} baar dabaya. 100 par kya hota hai?`) : listened && n === 0 ? 'I did not press Bubi. You will.' : n >= 100 ? 'I pressed Bubi 100 times. I know how it ends.' : `I pressed Bubi ${n} ${n === 1 ? 'time' : 'times'}. What happens at 100?`;
async function card() {
  await Promise.all([document.fonts.load('800 90px Gab'), document.fonts.load('500 40px Gab')]).catch(() => {});
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1080; c.height = 1920;
  const mood = listened && n === 0 || n >= 100 ? 'love' : (S[n] && FACE[S[n][1]] ? S[n][1] : 'flat');
  x.fillStyle = MOODBG[mood] || '#FF9DBB'; x.fillRect(0, 0, 1080, 1920); x.fillStyle = mood === 'sleep' ? '#fff' : INK; x.textAlign = 'center'; x.textBaseline = 'top';
  const text = (t, w, size, y, lh) => { let L, l; do { x.font = `${w} ${size}px Gab, sans-serif`; L = []; l = ''; for (const q of t.split(' ')) { if (l && x.measureText(l + ' ' + q).width > 900) { L.push(l); l = q; } else l = l ? l + ' ' + q : q; } L.push(l); size -= 6; } while (L.length > 4); size += 6; L.forEach((q, i) => x.fillText(q, 540, y + i * size * lh)); return y + L.length * size * lh; };
  const y = text(boast(), 800, 124, 190, 1);
  if (n) text(`${lang === 'hi' ? 'Bubi bola' : 'Bubi said'}: “${lastSaid}”`, 500, 50, y + 46, 1.2);
  x.font = '800 64px Gab, sans-serif'; x.fillText('bubi.in', 540, 90);
  const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(draw(mood, [], false, wearAt(n))); await i.decode(); x.drawImage(i, 90, 976, 900, 956);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
const sheet = $('#sheet');
async function openShare() {
  timers.forEach(clearTimeout);
  const blob = await card(), file = new File([blob], 'bubi.png', { type: 'image/png' }), src = URL.createObjectURL(blob), msg = `${boast()} ${URL_}`;
  const can = (() => { try { return navigator.canShare?.({ files: [file] }); } catch { return false; } })();
  sheet.innerHTML = `<img src="${src}" alt="${boast()}"><div class="row">${can ? '<button class="big" id="go">Share picture</button>' : ''}${window.PREVIEW ? '<p>Sharing works once bubi.in is live.</p>' : `<a class="big ${can ? 'line' : ''}" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg)}">Send on WhatsApp</a>`}${can || window.PREVIEW ? '' : `<a class="big line" download="bubi.png" href="${src}">Save picture</a>`}<button class="plain" id="close">${n >= 100 ? 'Close' : 'Go back and press'}</button></div>`;
  if (can) $('#go').onclick = () => navigator.share({ files: [file], text: msg }).catch(() => {});
  $('#close').onclick = () => sheet.close();
  sheet.onclose = () => URL.revokeObjectURL(src);
  sheet.showModal();
}
share.onclick = openShare;
$('#again').onclick = restart;

/* ---------- start ---------- */
addEventListener('load', () => { loadBank(); });
n = store.get(); render();
if (n > 0) {
  say(n >= 100 ? 'You came back.' : 'Oh no. You came back.');
  if (plain) { const e = box('opts'); e.append(btn('Start from zero', 'plain', restart)); }
}

}
