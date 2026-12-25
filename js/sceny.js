/* CappyHop – sceny. Każda klatka zależy tylko od czasu (uderzenia b), więc pauza, powrót i zmiana tempa nic nie psują. */
(function (g) {
  const KH = g.KH = g.KH || {}, { kl, ea, mi, md } = KH.mat, R = KH.R, INK = KH.INK, T = Math.PI * 2, { at, ell, p, rr, lin, los } = R;
  const RUCH = KH.RUCH = [['pokaz', 0, 8], ['razem', 8, 12], ['scena', 12, 36], ['final', 36, 40]];
  KH.SCENY = {
    klask: { ruch: 'klask', bpm: 100, n: 'Komary|Mosquitoes', tlo: ['#6b4fd8', '#8f6cf0'], fazy: RUCH },
    gora: { ruch: 'gora', bpm: 96, n: 'Arbuzy|Melons', tlo: ['#13a89e', '#35c9b8'], fazy: RUCH },
    tup: { ruch: 'tup', bpm: 104, n: 'Mandarynki|Mandarins', tlo: ['#ff7a3c', '#ff9a4a'], fazy: RUCH },
    fontanna: { ruch: 'tupklask', bpm: 100, n: 'Fontanna|Fountain', tlo: ['#2476d8', '#3f93f0'], fazy: [['ucho', 0, 8], ['razem', 8, 12], ['scena', 12, 52], ['final', 52, 56]] },
    miejsce: { ruch: 'miejsce', bpm: 96, n: 'Miejsce|Space', tlo: ['#e8558a', '#f77aa6'], fazy: [['wstep', 0, 8]] },
    koniec: { ruch: 'oddech', bpm: 60, n: 'Wyciszenie|Calm down', tlo: ['#20305f', '#2c4680'], fazy: [['spokoj', 0, 16]] },
    cisza: { ruch: 'oddech', bpm: 60, n: 'Cisza|Quiet', tlo: ['#20305f', '#2c4680'], fazy: [['spokoj', 0, 1e9]] }
  };
  KH.dl = id => { const f = KH.SCENY[id].fazy; return f[f.length - 1][2]; };
  KH.faza = (id, b) => { const f = KH.SCENY[id].fazy, q = f.find(z => b < z[2]) || f[f.length - 1]; return { n: q[0], od: q[1], do: q[2], p: b - q[1] }; };
  /* ruch, który kapibara pokazuje w danej chwili */
  KH.terazRuch = (id, b) => { const S = KH.SCENY[id], F = KH.faza(id, b), f = F.n; if (S.teraz) return S.teraz(b, F); return f === 'final' ? 'radosc' : f === 'oddech' ? 'oddech' : f === 'ucho' ? (b < 6 ? 'hej' : 'tupklask') : KH.SCENY[id].ruch; };

  /* --- drobiazgi świata kapibary --- */
  const mandarynka = (c, x, y, s, rot = 0) => at(c, x, y, s, rot, () => { ell(c, 0, 0, 26, 24, '#ff9a2e'); p(c, 'M-15-8C-11-15-4-17 2-17', null, 5, '#ffd38a'); p(c, 'M0-22C4-36 18-38 25-32C20-22 9-19 0-22z', '#4fb04c', 4); });
  const plaster = (c, x, y, s, rot) => at(c, x, y, s, rot, () => { p(c, 'M-34-8A34 34 0 0 0 34-8z', '#2f9e58'); p(c, 'M-26-8A26 26 0 0 0 26-8z', '#ff5a61', 0); ell(c, -10, 1, 2.500, 4, INK, 0); ell(c, 9, 1, 2.500, 4, INK, 0); ell(c, 0, 8, 2.500, 4, INK, 0); });
  const arbuz = (c, x, y, s, rot = 0) => at(c, x, y, s, rot, () => { ell(c, 0, 0, 84, 80, '#46b862', 6); ['M-46-60C-74-28-74 28-46 60C-52 28-52-28-46-60z', 'M-8-79C-26-30-26 30-8 79C8 30 8-30-8-79z', 'M46-60C32-28 32 28 46 60C74 28 74-28 46-60z'].forEach(d => p(c, d, '#1f7d43', 0)); p(c, 'M-52-32C-44-48-34-56-22-61', null, 7, '#b7f0bd'); ell(c, 0, 0, 84, 80, null, 6); });
  const komar = (c, x, y, s, b, zly) => at(c, x, y, s, zly ? Math.sin(b * 9) * .5 : Math.sin(b * 5) * .12, () => { const f = Math.sin(b * 40) * .3; [-1, 1].forEach(z => at(c, z * 8, -14, 1, z * (.6 + f), () => ell(c, 0, -22, 12, 24, 'rgba(225,245,255,.85)', 4))); [-14, 0, 14].forEach(o => lin(c, [[o, 14], [o * 1.4, 30]], 3.500)); ell(c, 0, 0, 27, 21, '#8c93b8'); lin(c, [[0, 7], [0, 25]], 5); [-1, 1].forEach(z => { ell(c, z * 10, -6, 9, 9, '#fff', 3.500); if (zly) lin(c, [[z * 10 - 4, -10], [z * 10 + 4, -2]], 3), lin(c, [[z * 10 + 4, -10], [z * 10 - 4, -2]], 3); else ell(c, z * 10 + 1, -5, 3.500, 4, INK, 0); }); });
  const drzewo = (c, x, y, s, f, owoce) => at(c, x, y, s, 0, () => { p(c, 'M-15 0C-9-40-12-70-16-100L16-100C11-70 10-40 17 0z', '#8a5a38', 6); p(c, 'M-94-120C-116-164-84-204-46-204C-28-246 40-244 54-206C98-206 114-154 90-122C78-88 30-84 2-94C-30-80-78-88-94-120z', f, 6); if (owoce) [[-56, -140], [-14, -186], [44, -170], [62, -128], [4, -122]].forEach(q => mandarynka(c, q[0], q[1], .62)); });
  const chmura = (c, x, y, s, a = .9) => { c.globalAlpha = a; at(c, x, y, s, 0, () => p(c, 'M-80 20C-108 18-106-18-76-18C-70-52-22-56-8-32C14-54 58-40 56-12C92-14 96 20 70 20z', '#fff', 0)); c.globalAlpha = 1; };
  const gwiazda = (c, x, y, s, rot, f = '#ffe06a') => at(c, x, y, s, rot, () => p(c, 'M0-24L7-8 24-7 11 5 15 22 0 13-15 22-11 5-24-7-7-8z', f, 4));
  const lampion = (c, x, y, s, a, f) => at(c, x, y, s, 0, () => { if (a > 0) { const q = c.createRadialGradient(0, 0, 8, 0, 0, 80); q.addColorStop(0, `rgba(255,220,120,${.75 * a})`); q.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = q; c.fillRect(-80, -80, 160, 160); } lin(c, [[0, -44], [0, -30]], 4); ell(c, 0, 0, 29, 27, a > .3 ? f : '#5b5480', 4.500); p(c, 'M-12-25C-19-8-19 8-12 25M12-25C19-8 19 8 12 25', null, 3); rr(c, -13, -33, 26, 9, 3, '#ffcf3a', 3.500); rr(c, -13, 24, 26, 9, 3, '#ffcf3a', 3.500); });
  const niebo = (c, V, a, b) => { const q = c.createLinearGradient(0, -Math.min(V.y, 700), 0, 260); q.addColorStop(0, a); q.addColorStop(1, b); c.fillStyle = q; c.fillRect(-V.x, -V.y, 2 * V.x, 2 * V.y); };
  const wzgorza = (c, V, y, h, f, o = 0, d = 520) => { c.beginPath(); c.moveTo(-V.x - 9, V.y); c.lineTo(-V.x - 9, y); for (let x = -V.x - 9; x <= V.x + 60; x += 30) c.lineTo(x, y - h * (.5 + .5 * Math.sin(x / d * T + o))); c.lineTo(V.x + 60, V.y); c.closePath(); c.fillStyle = f; c.fill(); };
  const para = (c, x, y, b, n = 3) => { for (let i = 0; i < n; i++) { const q = md(b / 6 + i / n, 1); c.globalAlpha = .55 * Math.sin(q * Math.PI); at(c, x + (i - 1) * 56, y - q * 150, 1, 0, () => p(c, 'M0 40C-22 22 22 4 0-16C-16-32 12-42 4-54', null, 12, '#fff')); } c.globalAlpha = 1; };
  /* rozbryzg: kropelki z chwili uderzenia; wiek w uderzeniach */
  const bryzg = (c, x, y, w, ziarno, sila, f, S = 1) => { if (w < 0 || w > 1.9) return; const n = Math.round(5 + 15 * sila); for (let i = 0; i < n; i++) { const a = (los(ziarno * 31 + i) - .5) * 2.200, v = (330 + 330 * los(ziarno * 7 + i * 3)) * (.55 + .65 * sila) * S, px = x + Math.sin(a) * v * w * .62, py = y - Math.cos(a) * v * w + 460 * S * w * w, r = (6 + 9 * los(i + ziarno)) * S * (1 - w / 2.600); ell(c, px, py, r, r * 1.150, i % 4 ? f : '#ffd05a', 3.500); } };
  const konfetti = (c, V, q, rys) => { for (let i = 0; i < 22; i++) { const u = los(i * 5 + 2) * 2 - 1, x = Math.sign(u) * mi(Math.min(210, V.x * .4), Math.min(V.x, 780), Math.abs(u)), y = -Math.min(V.y, 560) - 60 - los(i) * 300 + q * (330 + 140 * los(i * 3)); rys(x, y, .7 + .5 * los(i * 9), q * (los(i * 2) * 4 - 2)); } };

  /* --- tła --- */
  const TLO = {
    klask(c, V, b, st) {
      niebo(c, V, '#1d1650', '#7a4fc0'); for (let i = 0; i < 46; i++) { const x = (los(i) * 2 - 1) * V.x, y = -V.y + los(i + 60) * (V.y + 60); c.globalAlpha = .35 + .5 * Math.abs(Math.sin(b * .4 + i)); ell(c, x, y, 2.500 + los(i * 3) * 2.500, 2.500 + los(i * 3) * 2.500, '#fff', 0); } c.globalAlpha = 1;
      const mx = Math.min(V.x - 130, 560); const my = -75; ell(c, -mx, my, 100, 100, 'rgba(255,240,190,.16)', 0); ell(c, -mx, my, 66, 66, '#fff0bd', 0); ell(c, -mx + 22, my - 13, 11, 11, '#f1dc9a', 0); ell(c, -mx - 20, my + 19, 15, 15, '#f1dc9a', 0);
      wzgorza(c, V, 190, 110, '#4a3591', 1); wzgorza(c, V, 250, 60, '#35276f', 3, 380); c.fillStyle = '#2a7a63'; c.fillRect(-V.x, 285, 2 * V.x, V.y); c.fillStyle = '#236853'; c.fillRect(-V.x, 285, 2 * V.x, 14);
      for (let i = 0; i < 12; i++) { const z = i % 2 ? 1 : -1, x = z * (330 + i * 62), h = 120 + los(i) * 90, k = Math.sin(b * .8 + i) * 9; c.beginPath(); c.moveTo(x, 330); c.quadraticCurveTo(x, 330 - h / 2, x + k, 330 - h); c.lineWidth = 8; c.strokeStyle = '#1c5344'; c.stroke(); rr(c, x + k - 10, 330 - h - 46, 20, 52, 10, '#a8683c', 4); }
    },
    gora(c, V, b) {
      niebo(c, V, '#38b6e8', '#d4f6ef'); ell(c, Math.min(V.x - 120, 540), -270, 74, 74, '#ffe36b', 0); chmura(c, -430 + Math.sin(b / 16) * 60, -240, 1.1); chmura(c, 260 - Math.sin(b / 20) * 50, -310, .7);
      const q = V.x; [[-520, 330, '#6ac0c9'], [-120, 270, '#7fcfd3'], [330, 350, '#62b6c2'], [760, 260, '#7fcfd3']].forEach(([x, h, f]) => { c.beginPath(); c.moveTo(x - 330, 270); c.quadraticCurveTo(x - 60, 260 - h, x, 250 - h); c.quadraticCurveTo(x + 60, 260 - h, x + 330, 270); c.closePath(); c.fillStyle = f; c.fill(); c.beginPath(); c.moveTo(x - 72, 316 - h); c.quadraticCurveTo(x - 25, 251 - h, x, 250 - h); c.quadraticCurveTo(x + 25, 251 - h, x + 72, 316 - h); c.quadraticCurveTo(x + 36, 292 - h, x, 318 - h); c.quadraticCurveTo(x - 36, 292 - h, x - 72, 316 - h); c.fillStyle = '#fff'; c.fill(); });
      wzgorza(c, V, 275, 50, '#7fce74', 2); c.fillStyle = '#5cbb5a'; c.fillRect(-V.x, 270, 2 * V.x, V.y); for (let i = -9; i < 10; i++) if (Math.abs(i) > 2) { const x = i * 120 + los(i + 20) * 50, y = 300 + los(i + 40) * 90; lin(c, [[x, y], [x, y - 20]], 5, '#2f8a48'); ell(c, x, y - 24, 11, 10, i % 2 ? '#ff7fa8' : '#fff', 3.500); }
      ell(c, 0, 340, 330, 44, '#e9c78f', 6); ell(c, 0, 334, 300, 34, '#f6dcaa', 0);
    },
    tup(c, V, b) {
      niebo(c, V, '#ffb35c', '#fff0c9'); for (let i = 0; i < 12; i++) at(c, 0, 120, 1, i / 12 * T + b * .012, () => { c.beginPath(); c.moveTo(0, 0); c.lineTo(-150, -1500); c.lineTo(150, -1500); c.closePath(); c.fillStyle = 'rgba(255,255,255,.17)'; c.fill(); });
      wzgorza(c, V, 210, 90, '#b8d46a', 0); [-1, 1].forEach(z => { drzewo(c, z * 660, 265, 1.05, '#5aa84f', 1); drzewo(c, z * 450, 285, 1.35, '#6fbd58', 1); }); c.fillStyle = '#7fc35c'; c.fillRect(-V.x, 275, 2 * V.x, V.y); c.fillStyle = '#6cb04e'; for (let i = -8; i < 9; i++) c.fillRect(i * 200 - 50, 275, 100, V.y);
      [[-545, 318], [-590, 330], [535, 316], [650, 300]].forEach((q, i) => mandarynka(c, q[0], q[1], 1.05, i));
    },
    zrodlo(c, V, b) {
      niebo(c, V, '#111c48', '#4d5fae'); for (let i = 0; i < 50; i++) { c.globalAlpha = .3 + .6 * Math.abs(Math.sin(b * .25 + i)); ell(c, (los(i) * 2 - 1) * V.x, -V.y + los(i + 90) * (V.y + 20), 2.500 + los(i) * 2, 2.500 + los(i) * 2, '#fff', 0); } c.globalAlpha = 1;
      at(c, 330, -280, 1, -.4, () => p(c, 'M-8-56A58 58 0 1 0 50 26A46 46 0 0 1-8-56z', '#fff0bd', 0)); wzgorza(c, V, 150, 130, '#26376f', .6); wzgorza(c, V, 190, 60, '#1c2b5a', 2, 340); [-1, 1].forEach(z => drzewo(c, z * 560, 215, 1.1, '#27555f'));
      c.fillStyle = '#2fa7b5'; c.fillRect(-V.x, 190, 2 * V.x, V.y); for (let i = 0; i < 16; i++) { const x = (los(i) * 2 - 1) * V.x, y = 225 + los(i + 9) * 230, w = 40 + 30 * Math.sin(b * .5 + i); c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y - 10, x + w, y); c.lineWidth = 6; c.strokeStyle = 'rgba(210,255,255,.45)'; c.stroke(); }
      [-1, 1].forEach(z => [[640, 215, 90, 52], [500, 200, 66, 38], [770, 250, 100, 70]].forEach(q => { ell(c, z * q[0], q[1], q[2], q[3], '#7a7f9e', 6); ell(c, z * q[0] - 18, q[1] - 16, q[2] * .45, q[3] * .3, '#a3a8c4', 0); }));
    }
  };
  TLO.fontanna = (c, V, b) => { niebo(c, V, '#2f8df0', '#bdeaff'); chmura(c, -470 + b * 2, -290, 1); chmura(c, 380 - b * 2, -220, 1.2); chmura(c, -60, -360, .7); wzgorza(c, V, 215, 100, '#8fd07a', 1); [-1, 1].forEach(z => drzewo(c, z * 600, 285, 1.25, '#4fa857', 1)); c.fillStyle = '#6fc05b'; c.fillRect(-V.x, 270, 2 * V.x, V.y); wzgorza(c, V, 400, 24, '#5bab4c', 0, 300); };

  /* balia: najpierw tył, potem kapibara, na końcu przód */
  const balia = (c, y, sok, b, srodek) => { ell(c, 0, y - 128, 268, 50, '#7a4a2c', 7); c.save(); c.beginPath(); c.ellipse(0, y - 126, 250, 40, 0, 0, T); c.clip(); c.fillStyle = '#ffa63d'; c.fillRect(-270, y - 126 + 34 * (1 - sok), 540, 120); c.restore(); for (let i = 0; i < 9; i++) mandarynka(c, -205 + i * 51, y - 126 - 16 * los(i) + 7 * Math.sin(b * Math.PI + i * 2) * (1 - sok * .5), .95 * (1 - sok * .35), i); srodek(); for (let i = 0; i < 8; i++) if (Math.abs(i - 3.500) > sok * 2) mandarynka(c, -190 + i * 54, y - 92 + 5 * Math.sin(b * Math.PI + i), .95, i * 2); p2(c, y, sok); };
  const p2 = (c, y, sok) => { c.beginPath(); c.moveTo(-268, y - 128); c.quadraticCurveTo(0, y - 30, 268, y - 128); c.lineTo(232, y + 28); c.quadraticCurveTo(0, y + 74, -232, y + 28); c.closePath(); c.fillStyle = '#b0713f'; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); [-150, -52, 52, 150].forEach(x => lin(c, [[x * 1.080, y - 128 + 49 * (1 - x * x / 72000)], [x * .94, y + 49 - Math.abs(x) * .07]], 4.500)); [[-50, .965], [14, .9]].forEach(([o, k]) => { c.beginPath(); c.moveTo(-268 * k, y + o - 24); c.quadraticCurveTo(0, y + o + 50, 268 * k, y + o - 24); c.lineWidth = 20; c.strokeStyle = INK; c.stroke(); c.lineWidth = 11; c.strokeStyle = '#ffcf3a'; c.stroke(); }); };

  KH.D = { mandarynka, plaster, arbuz, komar, drzewo, chmura, gwiazda, lampion, niebo, wzgorza, para, bryzg, konfetti, TLO };
  /* --- akcja scen; q – uderzenia od początku fazy sceny, F – jest finał --- */
  const kap = (c, x, y, s, P, st, o) => KH.kapi(c, x, y, s, P, { sit: st.sit, ...o });
  const AKCJA = {
    klask(c, V, q, F, st, P) {
      const ile = Math.floor(q / 2) + (q >= 0 ? 1 : 0), N = 12, xx = i => (i - 5.500) * Math.min(V.x * 2 - 130, 1240) / 11, yy = x => -V.y + 190 + 46 * (1 - x * x / 400000); c.beginPath(); for (let x = -V.x; x <= V.x + 20; x += 20) { const y = yy(x) - 40; x === -V.x ? c.moveTo(x, y) : c.lineTo(x, y); } c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
      for (let i = 0; i < N; i++) { const a = F ? 1 : kl((q - i * 2) * 3); lampion(c, xx(i), yy(xx(i)), (V.x < 560 ? .72 : 1) * (1 + .25 * a * kl(1 - (q - i * 2))), a, ['#ff6b57', '#ffb13a', '#ff7fb0', '#57d0c0'][i % 4]); }
      const s = 1.42, y0 = 352, cx = 0, cy = y0 + s * (KH.biodra(P, st.sit) - 92); if (F) { kap(c, 0, y0, s, P, st); konfetti(c, V, st.p, (x, y, z, r) => gwiazda(c, x, y, z, r)); return; }
      const n = ile, z = n % 2 ? 1 : -1, d = md(q, 2) / 2, t = ea(d * 1.25), sx = z * Math.min(V.x + 60, 620); const w = q - (n - 1) * 2, zz = -z, m = st.silaW((n - 1) * 2);
      /* gwiazdki rozchodzą się za kapibarą, żeby było widać łapki i pyszczek */ if (n > 0 && w < 1.5) { for (let i = 0; i < 8 + 8 * m; i++) { const a = i / Math.floor(8 + 8 * m) * T + n, r = 130 + 230 * (.5 + .6 * m) * Math.sqrt(kl(w)); c.globalAlpha = kl(2.2 - w * 1.5); gwiazda(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r * .85, 1 + .6 * m, a + w * 3); } c.globalAlpha = 1; }
      /* komar wlatuje między łapki: przed brzuszkiem, za dłońmi */ const lec = () => { if (n < N && (n < 1 || w > .2)) komar(c, mi(sx, cx, t) + Math.sin(d * 14) * 42 * (1 - d), mi(-110, cy, t) + Math.sin(d * 19) * 34 * (1 - d), 1.35 - .4 * kl(d * 4 - 3), q, 0); }; kap(c, 0, y0, s, P, st, { srodek: () => { if (d >= .72) lec(); } }); if (d < .72) lec();
      if (n > 0 && w < .34) for (let i = 0; i < 5; i++) { const a = Math.PI * (.14 + .18 * i), r = 58 + 60 * w, u = [[cx + Math.cos(a) * r, cy + Math.sin(a) * r], [cx + Math.cos(a) * (r + 26 + 24 * m), cy + Math.sin(a) * (r + 26 + 24 * m)]]; lin(c, u, 14); lin(c, u, 7, '#ffe06a'); }
      /* złapany wyskakuje górą, oszołomiony */ if (n > 0 && w > .4 && w < 1.9) { const u = w - .4; komar(c, cx + zz * (165 + u * 330), cy - 60 - 470 * u + 90 * u * u, 1.250 * kl(.5 + u * 2.500), q, 1); }
    },
    gora(c, V, q, F, st, P) {
      const s = 1.34, y0 = 338, nr = Math.floor((q - 2) / 4) + 1, r = .8 + .09 * kl(nr, 0, 6), sway = Math.sin(q * 5) * .012 * (P.a || 0);
      if (F) { kap(c, 0, y0, s, P, st); [-1, 1].forEach(z => { KH.maluch(c, z * 330, 350 - 46 * Math.abs(Math.sin(st.p * Math.PI + z)), .72, 'happy', z + 2); arbuz(c, z * Math.min(V.x - 60, 560), 318, .95, z * .2); }); konfetti(c, V, st.p, (x, y, z, o) => plaster(c, x, y, z * 1.100, o)); return; }
      const by = KH.biodra(P, st.sit), hy = y0 + s * (by + P.r[0][1]), x = Math.min(300, V.x - 110), waga = (gdzie) => at(c, 0, hy, 1, sway, () => { if (gdzie) { rr(c, -x - 30, -13, 2 * x + 60, 26, 13, '#d9b04a', 5.500); [-.72, -.4, 0, .4, .72].forEach(k => lin(c, [[x * k, -11], [x * k, 11]], 4)); [-1, 1].forEach(z => { arbuz(c, z * x, 0, r, z * .15); for (let i = 0; i < 2; i++) { const k = i * 2 + (z > 0 ? 1 : 0) + 1, w = q - (k * 4 + 2); if (w > 0) KH.maluch(c, z * (x - 8 + (i ? -92 : 0)), (i ? -12 : -76 * r) - 260 * Math.pow(1 - kl(w * 1.6), 2), .42, P.a > .9 ? 'wow' : 'smile', k); } }); } });
      const w = q - (4 * nr - 2); if (nr > 0 && w < 1) { const m = st.silaW(4 * nr - 2); c.globalAlpha = 1 - w; for (let i = 0; i < 12; i++) { const a = i / 12 * T; lin(c, [[Math.cos(a) * (190 + w * 130), hy + 50 + Math.sin(a) * (150 + w * 110)], [Math.cos(a) * (220 + w * 170 + 80 * m), hy + 50 + Math.sin(a) * (175 + w * 140 + 70 * m)]], 11, '#fff6bf'); } c.globalAlpha = 1; }
      kap(c, 0, y0, s, P, st, { srodek: () => waga(1) });
    },
    tup(c, V, q, F, st, P) {
      const y = 330, sok = F ? 1 : kl(q / 24), n = Math.floor(q), B = F ? 1 : 0, skok = !st.mniej && n >= 0 ? Math.max(0, 1 - (q - n) * 4) * 6 * st.silaW(n) : 0;
      if (F) [-1, 1].forEach(z => { for (let i = 0; i < 16; i++) { const t = md(st.p * .9 + i / 16, 1); ell(c, z * (90 + t * 330), y - 130 - 560 * t * (1 - t) * 1.9 - 60 * t, 15 - 5 * t, 17 - 5 * t, i % 3 ? '#ffa63d' : '#ffd05a', 4); } });
      c.save(); c.translate(0, skok); balia(c, y, sok, q, () => kap(c, 0, y - 112, 1.12, st.sit ? P : { ...P, n: P.n.map(v => v * 1.6) }, st, { cien: false, pien: false })); if (!F) for (let i = Math.max(0, n - 1); i <= n; i++) bryzg(c, st.sit ? (md(i, 2) ? 55 : -55) : (md(i, 2) ? 70 : -70), y - 130, q - i, i + 3, st.mniej ? .1 : st.silaW(i), '#ffa63d'); c.restore();
      /* butelki soku: napełniają się po kolei */ const bx = Math.min(V.x - 80, 440); for (let i = 0; i < 4; i++) { const z = i % 2 ? 1 : -1, x = z * (bx - (i > 1 ? (V.x < 560 ? 0 : 98) : 0)), yb = V.x < 560 && i > 1 ? 520 : 395, f = B || kl(q / 6 - i); if (V.x < 560 && i > 1 && V.y < 560) continue; rr(c, x - 38, yb - 116, 76, 118, 17, 'rgba(255,255,255,.75)', 0); c.save(); c.beginPath(); c.rect(x - 38, yb + 2 - 114 * f, 76, 118); c.clip(); rr(c, x - 38, yb - 116, 76, 118, 17, '#ffa63d', 0); c.restore(); rr(c, x - 38, yb - 116, 76, 118, 17, null, 6); rr(c, x - 19, yb - 142, 38, 26, 6, f >= 1 ? '#ff5a61' : 'rgba(255,255,255,.75)', 6); if (f >= 1) mandarynka(c, x, yb - 52, .85); }
      if (F) konfetti(c, V, st.p, (x, yy, z, r) => mandarynka(c, x, yy, z, r));
    },
    fontanna(c, V, q, F, st, P) {
      const y = 372, m = F ? .55 : st.moc, h = 24 + 300 * m, n = Math.floor(q), H = y - 118 - h; [-1, 1].forEach(z => { for (let i = 0; i < 14; i++) { const t = md(q * .8 + i / 14, 1), a = 60 + 300 * m; ell(c, z * (50 + t * (120 + 180 * m)), y - 130 - a * 4 * t * (1 - t), 10 + 6 * m, 12 + 6 * m, i % 3 ? '#ffa63d' : '#ffd05a', 4); } });
      balia(c, y, .75, q, () => { c.beginPath(); const u = Math.sin(q * 6) * 7; c.moveTo(-74, y - 104); c.bezierCurveTo(-52 + u, y - 160, -92 - u, H + 60, -104, H + 6); c.quadraticCurveTo(0, H - 26 + u, 104, H + 6); c.bezierCurveTo(92 - u, H + 60, 52 + u, y - 160, 74, y - 104); c.closePath(); c.fillStyle = '#ff9f36'; c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); lin(c, [[-34 + u, y - 130], [-44 - u, H + 34]], 10, '#ffd05a'); lin(c, [[26 - u, y - 130], [34, H + 60]], 7, '#ffd05a'); });
      if (!F) for (let i = Math.max(0, n - 1); i <= n; i++) bryzg(c, 0, H, q - i, i + 3, st.mniej ? .1 : m, '#ffa63d', .8); kap(c, 0, H + 8, .92, P, st, { cien: false }); if (F) konfetti(c, V, st.p, (x, yy, z, r) => mandarynka(c, x, yy, z, r));
    }
  };
  KH.AKCJA = AKCJA; Object.assign(KH.D, { kap, balia });
  const napis = KH.napis = (c, t, x, y, s, f = '#fff', k = 1, lewo) => { c.save(); c.translate(x, y); c.scale(k, k); c.font = `900 ${s}px "Arial Rounded MT Bold","Trebuchet MS",system-ui,sans-serif`; { const m = c.measureText(t).width * k; if (m > 850) c.scale(850 / m, 850 / m); } c.textAlign = lewo ? 'left' : 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = s * .2; c.strokeStyle = INK; c.strokeText(t, 0, 0); c.fillStyle = f; c.fillText(t, 0, 0); c.restore(); };
  /* pasek uderzeń: mandarynki; większe są te, na które robimy ruch */
  const pasek = (c, r, b, y) => { const o = Math.floor(b / 4) * 4; for (let i = 0; i < 4; i++) { const a = KH.akcent(r, o + i), ma = b - (o + i), ter = ma >= 0 && ma < 1; at(c, (i - 1.500) * 92, y, 1 + (ter ? .35 * (1 - ma) : 0), 0, () => { if (a) { c.globalAlpha = ma >= 0 ? 1 : .55; mandarynka(c, 0, 0, 1.150); } else ell(c, 0, 0, 11, 11, ter ? '#fff' : 'rgba(255,255,255,.5)', 4); }); c.globalAlpha = 1; } };
  const reflektor = (c, V, kol, b, mniej) => { c.fillStyle = kol[0]; c.fillRect(-V.x, -V.y, 2 * V.x, 2 * V.y); for (let i = 0; i < 14; i++) at(c, 0, 60, 1, i / 14 * T + (mniej ? 0 : b * .02), () => { c.beginPath(); c.moveTo(0, 0); c.lineTo(-170, -1500); c.lineTo(170, -1500); c.closePath(); c.fillStyle = i % 2 ? kol[0] : kol[1]; c.fill(); }); ell(c, 0, 382, 330, 48, 'rgba(255,255,255,.3)', 0); };
  const tytul = (r, st) => st.L((st.sit && KH.RUCHY[r].ts) || KH.RUCHY[r].t);
  const pokaz = (c, V, b, st, S, F) => { const r = KH.terazRuch(st.id, b); reflektor(c, V, S.tlo, b, st.mniej); const w = Math.min(V.x < 560 ? 1.45 : 1.5, (V.y > 560 ? 760 : 640) / KH.zasieg(r, st.sit, KH.stroj.czapka).g); kap(c, 0, 380, w, KH.poza(r, b, st.sit), st); const o = b - KH.ostatni(r, b), k = 1 + .14 * kl(1 - o * 2), g = -V.y + (V.y > 560 ? 190 : 92); if (F.n === 'razem') { const ile = 3 - Math.floor(F.p); for (let i = 0; i < 3; i++) { c.globalAlpha = i < ile ? 1 : .18; mandarynka(c, (i - 1) * 130, g, 2 * (i === ile - 1 ? 1 + .18 * kl(1 - md(F.p, 1) * 2) : 1)); } c.globalAlpha = 1; } else { napis(c, tytul(r, st), 0, g, V.x < 560 ? 104 : 124, '#fff', k); if (KH.RUCHY[r].t !== '|' && r !== 'miejsce' && r !== 'hej') pasek(c, r, b, g + 98); } };
  const rog = (c, V, r, b, st, kol) => { const q = V.x < 560 ? 112 : 138, x = V.x - q - 26, y = V.y - q - 26, o = b - KH.ostatni(r, b), k = q * (1 + .07 * kl(1 - o * 2)); c.save(); ell(c, x, y, k, k, '#fff', 7); c.beginPath(); c.arc(x, y, k - 9, 0, T); c.clip(); c.fillStyle = kol; c.fillRect(x - k, y - k, 2 * k, 2 * k); { const z = KH.zasieg(r, st.sit, KH.stroj.czapka), s = (k - 9) / Math.max(z.g * .56, z.w * 1.07); KH.kapi(c, x, y + s * z.g * .47, s, KH.poza(r, b, st.sit), { sit: st.sit }); } c.restore(); };
  const spokoj = (c, V, b, st, S = {}) => { TLO.zrodlo(c, V, b); const p = md(b, 8), a = p < 4 ? ea(p / 4) : 1 - ea((p - 4) / 4), ob = S.w || 'oddech', P = KH.poza(ob, b, 0); P.k = 0; c.save(); c.beginPath(); c.rect(-V.x, -V.y, 2 * V.x, V.y + 292); c.clip(); KH.kapi(c, 0, 452 - 10 * a, 1.5, P, { cien: false }); c.restore();
    c.beginPath(); c.moveTo(-210, 296); c.quadraticCurveTo(0, 270, 210, 296); c.lineWidth = 10; c.strokeStyle = 'rgba(225,255,255,.85)'; c.stroke(); c.fillStyle = 'rgba(47,167,181,.9)'; c.fillRect(-180, 293, 360, 60); KH.maluch(c, -330, 330 - 8 * a, .62, 'sleep', 1); KH.maluch(c, 335, 334 - 8 * a, .55, 'sleep', 3); c.fillStyle = '#2fa7b5'; c.fillRect(-400, 302, 140, 60); c.fillRect(270, 306, 130, 60); [-330, 335].forEach(x => { c.beginPath(); c.moveTo(x - 58, 305); c.quadraticCurveTo(x, 294, x + 58, 305); c.lineWidth = 7; c.strokeStyle = 'rgba(225,255,255,.8)'; c.stroke(); }); para(c, -210, 200, b); para(c, 230, 190, b + 2); if (ob === 'sen') for (let i = 0; i < 3; i++) { const q = md(b / 8 + i / 3, 1); c.globalAlpha = Math.sin(q * Math.PI); napis(c, 'z', 150 + 90 * q, -150 - 190 * q, 50 + 40 * q, '#dffcff'); } c.globalAlpha = 1;
    /* bańka oddechu rośnie przy wdechu */ const z = 34 + 60 * a, bx = Math.min(V.x - 110, 480); ell(c, bx, -70, z, z, 'rgba(190,240,255,.35)', 6, 'rgba(235,255,255,.95)'); ell(c, bx - z * .35, -70 - z * .4, z * .18, z * .13, '#fff', 0); napis(c, st.L(ob === 'sen' ? 'cisza…|quiet…' : ob === 'rozciag' ? 'przeciągnij się|stretch' : p < 4 ? 'wdech|breathe in' : 'wydech|breathe out'), 0, -V.y + (V.y > 560 ? 170 : 84), 84, '#dffcff'); };
  /* przejście: okrągłe okienko otwiera następny świat */
  const okno = (c, V, q, mniej, stare, nowe) => { if (q >= 1) return nowe(); stare(); if (mniej) c.globalAlpha = kl(q); else { c.beginPath(); c.arc(0, 40, ea(q) * Math.hypot(V.x, V.y) * 1.100, 0, T); c.clip(); } nowe(); };

  /* st: {id, b, sit, mniej, L, silaW(n), moc, ucho, glosno} */
  KH.rysuj = (c, w, h, st) => {
    const sk = Math.min(w / 900, h / 900), V = { x: w / 2 / sk, y: h / 2 / sk }, S = KH.SCENY[st.id], b = Math.max(0, st.b), F = KH.faza(st.id, b); c.save(); c.translate(w / 2, h / 2); c.scale(sk, sk); c.lineJoin = c.lineCap = 'round'; st.p = F.p;
    const poz = r => st.glosno && F.n === 'scena' ? KH.poza('uszy', b, st.sit) : KH.poza(r, b, st.sit), akcja = fin => { const sc = S.fazy.find(z => z[0] === 'scena'); TLO[st.id](c, V, b); AKCJA[st.id](c, V, fin ? sc[2] - sc[1] : b - sc[1], fin, fin && F.n === 'oddech' ? { ...st, p: 4 + F.p } : st, poz(fin ? 'radosc' : S.ruch)); };
    if (S.rysuj) S.rysuj(c, V, b, st, F, S);
    else if (F.n === 'spokoj') { spokoj(c, V, b, st, S); if (S.w === 'sen') { c.fillStyle = `rgba(8,10,34,${.45 * kl(b / 30)})`; c.fillRect(-V.x, -V.y, 2 * V.x, 2 * V.y); } }
    else if (F.n === 'oddech') { c.save(); okno(c, V, F.p / .9, st.mniej, () => akcja(1), () => spokoj(c, V, F.p, st)); c.restore(); }
    else if (F.n === 'scena' || F.n === 'final') { const f = F.n === 'final'; c.save(); okno(c, V, f ? 1 : F.p / .7, st.mniej, () => pokaz(c, V, b, st, S, { n: 'razem', p: 3 }), () => akcja(f)); c.restore(); const r = f ? 'radosc' : S.ruch, o = b - KH.ostatni(r, b); if (!f) { rog(c, V, r, b, st, S.tlo[1]); if (V.y > 560 || V.x > 700) { const wide = V.x > 700; napis(c, tytul(r, st), wide ? -V.x + 48 : 0, wide ? V.y - 62 : -V.y + 320, wide ? 66 : 84, '#fff', 1 + .16 * kl(1 - o * 2), wide); } } else napis(c, st.L('Brawo!|Hooray!'), 0, -V.y + (V.y > 560 ? 230 : 92), 120, '#ffe06a', 1 + .12 * kl(1 - md(b, 1) * 2)); }
    else pokaz(c, V, b, st, S, F);
    if (st.ucho != null && !(S.rysuj && V.x < 560)) { const x = -V.x + 86, y = -V.y + 86; ell(c, x, y, 58 + 26 * kl(st.ucho * 3), 58 + 26 * kl(st.ucho * 3), 'rgba(255,255,255,.35)', 0); ell(c, x, y, 56, 56, '#fff', 6); at(c, x, y + 10, .5, 0, () => KH.glowa(c, st.glosno ? 'effort' : 'smile', ['#c98a52', '#956648', '#e8c49c'])); }
    c.restore();
  };
  Object.assign(KH.D, { pasek, reflektor, rog, tytul, okno, pokaz, spokoj }); let nr = 0;
  /* sceny układane na bieżąco: taniec, droga, echo… */
  KH.nowa = S => { const id = '#' + ++nr; KH.SCENY[id] = { bpm: 100, tlo: ['#6b4fd8', '#8f6cf0'], n: '|', ruch: 'radosc', ...S }; return id; };
  KH.sprzataj = () => { Object.keys(KH.SCENY).forEach(k => { if (k[0] === '#') delete KH.SCENY[k]; }); };
  if (typeof module !== 'undefined') module.exports = KH;
})(typeof window !== 'undefined' ? window : globalThis);
