/* Backgrounds. Each is a 1600 x 1000 drawing; phones see the middle 510, so the important things sit near x 800. */
window.BUBI_SCENES = (() => {
  const R = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}"/>`;
  const C = (x, y, r, f, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more}/>`;
  const P = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
  const L = (d, c, w = 8) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const N = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const pick = (a, i) => a[(i * 7 + 3) % a.length];
  const wrap = (bg, art) => `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${R(-400, -1200, 2400, 2300, bg)}${art}</svg>`;

  const jar = (x, y, c, h = 74) => R(x, y - h, 54, h, '#fff', 8) + R(x + 5, y - h + 24, 44, h - 29, c, 5) + R(x + 5, y - h - 12, 44, 16, '#C4212F', 4);
  const kitchen = wrap('#8FD3C8', R(-400, 760, 2400, 300, '#5FB3A6')
    + N(4, i => R(150 + i * 350, 432, 290, 16, '#9A5B34', 4)) + N(16, i => jar(162 + i * 70 + Math.floor(i / 4) * 70, 432, pick(['#E5322D', '#FFB41F', '#6BBF59', '#B4552D', '#F4E2B8'], i), 60 + (i * 13) % 26))
    + L('M480 500H1120', '#7A4526', 9) + N(7, i => { const x = 510 + i * 97; return i % 2 ? L(`M${x} 500v70`, '#4F5B66', 8) + C(x, 588, 24, '#6E7C89') : L(`M${x} 500v84`, '#4F5B66', 8) + P(`M${x - 17} 582h34l-6 44h-22z`, '#6E7C89'); })
    + R(-400, 846, 2400, 22, '#F4E2B8') + R(-400, 868, 2400, 200, '#C98F55')
    + `<g>${R(1010, 742, 170, 104, '#AEB9C2', 18)}${R(998, 728, 194, 24, '#8896A2', 10)}${R(1080, 696, 30, 34, '#5B6873', 6)}${L('M1192 772h64', '#4F5B66', 18)}${[0, 1, 2].map(i => `<circle class="s-steam" style="animation-delay:${i * .6}s" cx="${1086 + i * 9}" cy="680" r="17" fill="#fff"/>`).join('')}</g>`
    + R(372, 790, 180, 56, '#4F5B66', 14) + L('M330 806h50M545 806h50', '#4F5B66', 14) + P('M385 790q77-50 154 0z', '#FFB41F'));

  const bath = wrap('#BFE4F5', N(28, i => L(`M${-400 + i * 88} -400V1000`, '#E3F4FB', 6)) + N(14, i => L(`M-400 ${i * 88 - 100}H2000`, '#E3F4FB', 6))
    + L('M600 1000V330q0-40 40-40h70', '#6E7C89', 16) + P('M664 300h96l20 40h-136z', '#6E7C89') + N(5, i => `<path class="s-drip" style="animation-delay:-${i * .17}s" d="M${660 + i * 27} 352v26" stroke="#2F7BE8" stroke-width="7" stroke-linecap="round"/>`)
    + R(920, 372, 170, 128, '#fff', 12) + R(934, 386, 142, 100, '#DDF1F9', 8) + L('M960 466l54-60M1000 470l44-50', '#fff', 9)
    + N(3, i => R(1220 + i * 90, 380, 66, 150, ['#E5322D', '#FFB41F', '#fff'][i], 6)) + L('M1200 380h270', '#6E7C89', 12) + R(230, 380, 230, 170, '#fff', 14) + R(248, 398, 194, 134, '#8CC4FF', 10));

  const night = wrap('#2B1650', P('M560 300h480v330H560z', '#4C3390') + N(16, i => C(585 + (i * i * 73 + i * 41) % 430, 322 + (i * i * 37 + i * 97) % 280, 3 + i % 3, '#fff', `class="s-twinkle" style="animation-delay:-${(i * .37) % 3}s"`))
    + C(905, 412, 62, '#FFE9A8') + C(880, 396, 54, '#4C3390') + L('M560 300h480v330H560zM800 300v330M560 465h480', '#7A5CC0', 14)
    + P('M500 280h84q10 210-54 366h-30zM1100 280h-84q-10 210 54 366h30z', '#8E3B8F') + L('M480 278h640', '#C79A4A', 13)
    + R(-400, 800, 2400, 300, '#1E0E3B') + P('M330 640h110l34 92H296z', '#FFD75E', 'opacity=".9"') + R(376, 732, 18, 130, '#7A5CC0') + R(300, 862, 170, 160, '#5A2F6B', 8)
    + R(1190, 700, 250, 170, '#5A2F6B', 10) + C(1315, 640, 52, '#fff') + L('M1315 640v-30M1315 640l22 12', '#2B1650', 7) + C(1315, 640, 52, 'none', 'stroke="#E5322D" stroke-width="12"'));

  const wheel = `<g class="s-wheel">${C(0, 0, 232, 'none', 'stroke="#FFD75E" stroke-width="12"')}${C(0, 0, 150, 'none', 'stroke="#FF9DBB" stroke-width="7"')}${N(12, i => { const a = i * Math.PI / 6, x = Math.cos(a) * 232, y = Math.sin(a) * 232; return L(`M0 0L${x} ${y}`, '#E7A8FF', 5) + `<g transform="translate(${x} ${y})"><g class="s-cabin">${P('M-25 6h50l-7 32h-36z', ['#E5322D', '#FFB41F', '#3CB6A8'][i % 3])}${P('M-30 6q30-34 60 0z', '#fff')}</g></g>`; })}${C(0, 0, 24, '#E5322D')}</g>`;
  const tent = (x, y, w, h, a, b) => N(6, i => P(`M${x + w / 2} ${y}L${x + i * w / 6} ${y + h * .45}V${y + h}H${x + (i + 1) * w / 6}V${y + h * .45}z`, i % 2 ? a : b)) + L(`M${x + w / 2} ${y}v-34`, '#FFD75E', 6) + P(`M${x + w / 2} ${y - 36}l34 12-34 12z`, '#E5322D');
  const mela = wrap('#6A3FA0', P('M-400 760Q800 640 2000 760V1100H-400z', '#54308A') + L('M800 560L660 900M800 560L940 900', '#FFD75E', 14) + `<g transform="translate(800 540)">${wheel}</g>`
    + tent(120, 560, 360, 340, '#E5322D', '#FFF3DC') + tent(1130, 580, 350, 330, '#3CB6A8', '#FFF3DC') + tent(500, 720, 170, 190, '#FFB41F', '#FFF3DC') + tent(935, 725, 170, 190, '#E5322D', '#FFF3DC')
    + L('M-50 300Q270 430 560 296M1040 296Q1330 430 1650 300', '#FFD75E', 5) + N(18, i => { const s = i > 8, t = (i % 9 + .5) / 9, x = (s ? 1040 : -50) + t * 610, y = 298 + 4 * t * (1 - t) * 66; return C(x, y + 9, 10, i % 2 ? '#FFD75E' : '#FF9DBB', `class="s-twinkle" style="animation-delay:-${i * .3}s"`); }) + R(-400, 900, 2400, 200, '#3F2270'));

  const court = wrap('#A9CFC0', N(6, i => { const x = 60 + i * 270; return R(x, 330, 78, 520, '#E9F2E4') + N(3, k => L(`M${x + 18 + k * 21} 366V830`, '#C5D9CB', 6)) + R(x - 16, 300, 110, 34, '#F7FBF3', 5) + R(x - 16, 826, 110, 34, '#F7FBF3', 5); })
    + R(-400, 262, 2400, 40, '#F7FBF3') + L('M800 372v200M700 398q100-34 200 0', '#B98A2F', 13) + C(800, 366, 15, '#B98A2F') + [700, 900].map(x => L(`M${x} 398l-40 92M${x} 398l40 92`, '#B98A2F', 5) + P(`M${x - 50} 490h100q-10 40-50 40t-50-40z`, '#D9A93F')).join('')
    + R(-400, 850, 2400, 260, '#7A4526') + R(-400, 836, 2400, 26, '#9A5B34') + N(12, i => R(-60 + i * 150, 886, 116, 150, '#69391F', 6)));

  const bld = (x, w, h, c, k) => R(x, 1000 - h, w, h + 100, c) + N(Math.floor(w / 46) * Math.floor(h / 66), i => { const n = Math.floor(w / 46); return (i * 7 + k) % 5 < 2 ? R(x + 14 + (i % n) * 46, 1022 - h + Math.floor(i / n) * 66, 22, 32, '#FFD75E', 3) : R(x + 14 + (i % n) * 46, 1022 - h + Math.floor(i / n) * 66, 22, 32, '#2F4377', 3); });
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${C(0, 0, 46, '#8CA3D6')}${C(54, -22, 58, '#8CA3D6')}${C(118, 0, 48, '#8CA3D6')}${R(-10, 0, 140, 46, '#8CA3D6', 20)}</g>`;
  const rain = wrap('#4E6AA8', [[-60, 200, 430], [150, 170, 560], [330, 200, 470], [540, 120, 640], [670, 150, 560], [830, 130, 690], [965, 150, 540], [1120, 190, 600], [1320, 160, 480], [1490, 200, 580]].map(([x, w, h], i) => bld(x, w, h, i % 2 ? '#3F5792' : '#48639F', i)).join('')
    + cloud(560, 316, .8) + cloud(900, 300, .95) + cloud(200, 330, 1.2) + cloud(1290, 320, 1.1) + R(-400, 940, 2400, 160, '#2F4377') + [560, 1040].map((x, i) => L(`M${x} 1000V610q0-30 ${i ? -34 : 34}-30`, '#22325E', 13) + C(x + (i ? -40 : 40), 594, 24, '#FFE9A8')).join(''));

  const dance = wrap('#2A1036', [[620, '#FF6F91', -14], [800, '#FFD75E', 0], [980, '#3CB6A8', 14]].map(([x, c], i) => `<path class="s-beam" style="transform-origin:${x}px 250px;animation-delay:-${i * .7}s" d="M${x - 14} 250h28l170 760h-368z" fill="${c}" opacity=".34"/>`).join('')
    + L('M-100 250H1700', '#5A2F6B', 16) + [620, 800, 980].map(x => P(`M${x - 28} 246h56l-12 44h-32z`, '#8896A2')).join('') + N(9, i => C(330 + i * 118, 268, 12, i % 2 ? '#FFD75E' : '#FF6F91', `class="s-twinkle" style="animation-delay:-${i * .35}s"`))
    + [0, 1].map(k => `<g transform="${k ? 'translate(1600 0) scale(-1 1)' : ''}">${N(8, i => P(`M${-240 + i * 100} 0h100V${700 + i * -24}q-50 40-100 0z`, i % 2 ? '#C4212F' : '#9E1526'))}</g>`).join('') + P('M-400 890H2000V1100H-400z', '#7A4526') + N(11, i => L(`M${800 + (i - 5) * 150} 890L${800 + (i - 5) * 260} 1010`, '#5E3219', 6)));

  const sunset = wrap('#FF7A59', `<g class="s-spin" style="transform-origin:800px 600px">${N(12, i => `<path d="M800 600L${800 + 1500 * Math.cos(i * Math.PI / 6 - .1)} ${600 + 1500 * Math.sin(i * Math.PI / 6 - .1)}L${800 + 1500 * Math.cos(i * Math.PI / 6 + .13)} ${600 + 1500 * Math.sin(i * Math.PI / 6 + .13)}z" fill="#FF8F68"/>`)}</g>`
    + C(800, 600, 218, '#FFD75E') + P('M-400 820L120 520l250 200 190-150 190 190 240-230 220 200 190-160 600 270v300H-400z', '#8E3B8F') + P('M-400 900Q200 760 700 880T2000 850v250H-400z', '#5A2F6B') + [[470, 470], [1120, 430], [1010, 480]].map(([x, y]) => L(`M${x - 26} ${y}q13-18 26 0 13-18 26 0`, '#5A2F6B', 6)).join(''));

  const hero = wrap('#FF9DBB', `<g class="s-spin fast" style="transform-origin:800px 760px">${N(16, i => `<path d="M800 760L${800 + 1700 * Math.cos(i * Math.PI / 8)} ${760 + 1700 * Math.sin(i * Math.PI / 8)}L${800 + 1700 * Math.cos(i * Math.PI / 8 + .19)} ${760 + 1700 * Math.sin(i * Math.PI / 8 + .19)}z" fill="#FFB7CD"/>`)}</g>`
    + N(18, i => C(20 + i * 92, 985 + (i * 37) % 30, 62 + (i * 29) % 38, i % 2 ? '#FFF3DC' : '#FFE2A3')));

  return { art: { kitchen, bath, night, mela, court, rain, dance, sunset, hero }, light: ['night', 'mela', 'rain', 'dance'],
    at: { 34: 'hero', 41: 'kitchen', 42: 'kitchen', 43: 'kitchen', 44: 'kitchen', 45: 'bath', 46: 'bath', 47: 'bath', 48: 'bath', 51: 'night', 52: 'night', 70: 'mela', 71: 'mela', 74: 'court', 75: 'court', 76: 'court', 77: 'court', 80: 'rain', 81: 'dance', 82: 'dance', 92: 'sunset' } };
})();
