/* CappyHop – ruchy: czysta matematyka póz. Akcent (najważniejszy moment) zawsze wypada na całym takcie. */
(function (g) {
  const KH = g.KH = g.KH || {};
  const kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ea = t => { t = kl(t); return t * t * (3 - 2 * t); }, mi = (a, b, t) => a + (b - a) * t, md = (a, n) => ((a % n) + n) % n;
  KH.mat = { kl, ea, mi, md };
  /* co – co ile uderzeń akcent, faza – na którym uderzeniu */
  KH.RUCHY = {
    klask: { t: 'Klask!|Clap!', co: 2, faza: 0, zy: 2 },
    gora: { t: 'W górę!|Lift!', co: 4, faza: 2, zy: 2 },
    tup: { t: 'Tup!|Stomp!', ts: 'Pac!|Pat!', co: 1, faza: 0, zy: 3 },
    tupklask: { t: 'Tup i klask!|Stomp and clap!', ts: 'Klask!|Clap!', co: 1, faza: 0 },
    hop: { t: 'Hop!|Hop!', ts: 'Rączki hop!|Arms up!', co: 4, faza: 2, zy: 3 },
    przysiad: { t: 'Przysiad!|Squat!', ts: 'Skul się!|Duck!', co: 4, faza: 2, zy: 2 },
    marsz: { t: 'Marsz!|March!', co: 1, faza: 0, zy: 2 },
    wachl: { t: 'Wachluj!|Fan!', co: 1, faza: 0, zy: 1 },
    siegaj: { t: 'Sięgnij!|Reach!', co: 2, faza: 0, zy: 1 },
    krec: { t: 'Kręć rękami!|Arm circles!', co: 2, faza: 0, zy: 2 },
    noga: { t: 'Na jednej nodze!|One leg!', ts: 'Stopa w górę!|Foot up!', co: 4, faza: 1, zy: 1 },
    bujaj: { t: 'Bujaj się!|Sway!', co: 2, faza: 0, zy: 1 },
    plywaj: { t: 'Pływamy!|Swim!', co: 2, faza: 0, zy: 2 },
    maluj: { t: 'Maluj tęczę!|Paint a rainbow!', co: 4, faza: 0, zy: 1 },
    otrzep: { t: 'Otrzep się!|Shake it off!', co: 1, faza: 0, zy: 3 },
    ciagnij: { t: 'Ciągnij!|Pull!', co: 2, faza: 0, zy: 2 },
    mieszaj: { t: 'Mieszaj!|Stir!', co: 2, faza: 0, zy: 1 },
    paluszki: { t: 'Na paluszkach…|On tiptoes…', ts: 'Ciii…|Shhh…', co: 1, faza: 0, zy: 1 },
    zarowki: { t: 'Wkręcaj żarówki!|Screw in the bulbs!', co: 1, faza: 0, zy: 1 },
    wycieraczki: { t: 'Wycieraczki!|Wipers!', co: 1, faza: 0, zy: 1 },
    pianino: { t: 'Graj palcami!|Play the piano!', co: 1, faza: 0, zy: 1 },
    motorek: { t: 'Motorek!|Motorbike!', co: 1, faza: 0, zy: 1 },
    krzyz: { t: 'Łapka do kolana!|Paw to knee!', co: 2, faza: 0, zy: 2 },
    ptaszek: { t: 'Lecimy!|Let’s fly!', co: 2, faza: 0, zy: 2 },
    rozciag: { t: 'Przeciągnij się|Stretch', co: 8, faza: 4 }, sen: { t: '|', co: 8, faza: 0 }, mysli: { t: 'Hmm…|Hmm…', co: 4, faza: 0 },
    stoi: { t: '|', co: 1e9, faza: .5 }, oddech: { t: '|', co: 8, faza: 4 }, radosc: { t: 'Brawo!|Hooray!', co: 1, faza: 0 }, miejsce: { t: 'Zrób miejsce!|Make some room!', co: 4, faza: 2 }, hej: { t: 'Hej!|Hi!', co: 2, faza: 0 }
  };
  KH.akcent = (r, n) => { const R = KH.RUCHY[r]; return md(n - R.faza, R.co) === 0; };
  /* ostatni akcent przed b (może być ujemny) */
  KH.ostatni = (r, b) => { const R = KH.RUCHY[r]; return Math.floor((b - R.faza) / R.co) * R.co + R.faza; };
  const baza = () => ({ x: 0, y: 0, k: 0, skul: 0, lean: 0, puff: 0, dlon: 0, nad: [0, 0], r: [[-84, -30], [84, -30]], n: [0, 0], m: 'smile' });
  const klask = (P, p, d) => { /* p: czas od klaśnięcia, d: długość cyklu */
    const o = p < d * .5 ? ea((p - .1 * d) / (d * .36)) : 1 - Math.pow(kl((p - d * .72) / (d * .28)), 2.4);
    P.r = [-1, 1].map(z => [z * mi(17, 158, o), mi(-92, -146, o)]); P.dlon = 1 - kl(o * 3); P.m = p < d * .28 ? 'happy' : 'smile'; return o;
  };
  const tup = (P, b, wys = 52) => { /* noga ląduje dokładnie na uderzeniu; parzyste – lewa strona ekranu */
    const f = b - Math.floor(b), s = md(Math.floor(b) + 1, 2), t = (f - .28) / .72, l = t <= 0 ? 0 : t < .6 ? ea(t / .6) : 1 - Math.pow((t - .6) / .4, 2);
    P.n[s] = wys * l; P.k = .3 * kl(1 - f / .3); P.lean = (s ? -1 : 1) * 5 * l; const z = 1 - s; P.r[z] = [P.r[z][0] * 1.02, -30 - 78 * l]; P.r[s] = [P.r[s][0] * mi(1, 1.1, l), -30]; P.m = f < .3 ? 'happy' : 'smile'; return l;
  };
  KH.poza = (r, b, sit) => {
    const P = baza(); let p, a;
    switch (r) {
      case 'klask': a = klask(P, md(b, 2), 2); P.k = sit ? 0 : .16 * (1 - a); break;
      case 'gora': p = md(b, 4); a = p < .8 ? 0 : p < 2 ? ea((p - .8) / 1.2) : p < 2.9 ? 1 : 1 - ea((p - 2.9) / 1.1); P.r = [-1, 1].map(z => [z * (mi(92, 112, a) + 12 * Math.sin(a * Math.PI)), mi(-40, -312, a)]); P.k = sit ? 0 : .7 * (1 - a); P.m = a > .97 ? 'happy' : p > .8 && p < 2 ? 'effort' : 'smile'; P.a = a; break;
      case 'tup': if (sit) { const f = b - Math.floor(b), s = md(Math.floor(b) + 1, 2), t = (f - .2) / .8, l = t <= 0 ? 0 : t < .6 ? ea(t / .6) : 1 - Math.pow((t - .6) / .4, 2); P.r = [[-52, -14], [52, -14]]; P.r[s] = [P.r[s][0] * mi(1, 1.7, l), mi(-14, -118, l)]; P.m = f < .3 ? 'happy' : 'smile'; } else tup(P, b); break;
      case 'tupklask': if (!sit) tup(P, b); klask(P, md(b, 1), 1); break;
      case 'oddech': p = md(b, 8); a = p < 4 ? ea(p / 4) : 1 - ea((p - 4) / 4); P.r = [-1, 1].map(z => [z * mi(70, 150, Math.sin(a * Math.PI / 2)), mi(-20, -168, a)]); P.puff = a; P.m = p < 4 ? 'smile' : 'sleep'; P.a = a; break;
      case 'radosc': a = Math.abs(Math.sin(b * Math.PI)); P.y = sit ? 0 : 26 * a; P.r = [-1, 1].map(z => [z * 128 + 16 * Math.sin(b * Math.PI), -282 - 12 * a]); P.m = 'happy'; P.lean = 4 * Math.sin(b * Math.PI); break;
      case 'miejsce': p = md(b, 4); a = ea(p / 1.6) * (1 - ea((p - 3) / 1)); P.r = [-1, 1].map(z => [z * mi(84, 184, a), mi(-30, -122, a)]); P.lean = 7 * a * Math.sin(b * Math.PI); break;
      case 'hej': P.r[1] = [158 + 20 * Math.sin(b * Math.PI), -204 - 6 * Math.cos(b * Math.PI)]; P.m = 'happy'; P.k = .08 * (1 + Math.sin(b * Math.PI)); break;
      case 'hop': { p = md(b, 4); const t = p - 2, w = p < 2 ? ea((p - 1.1) / .8) : p < 2.18 ? 1 - ea((p - 2) / .18) : p > 3 ? .7 * kl(1 - (p - 3) / .5) * ea((p - 3) / .08) : 0; P.k = .9 * w; P.y = t > 0 && t < 1 ? 105 * 4 * t * (1 - t) : 0; a = p < 1.9 ? 0 : p < 2.3 ? ea((p - 1.9) / .4) : 1 - ea((p - 2.7) / .7); P.r = [-1, 1].map(z => [z * (mi(92, 126, a) + 16 * w * (1 - a)), mi(-34, -286, a)]); P.m = p > 2 && p < 3.4 ? 'happy' : p > 1.1 && p < 2 ? 'effort' : 'smile'; P.a = a; break; }
      case 'przysiad': p = md(b, 4); a = p < 2 ? ea((p - 1) / .95) : 1 - ea((p - 2.95) / .85); P.k = a; P.skul = a; P.r = [-1, 1].map(z => [z * mi(88, 72, a), mi(-32, -206, a)]); P.m = a > .6 ? 'happy' : 'smile'; P.a = a; break;
      case 'marsz': tup(P, b, 74); P.lean *= .35; if (sit) { const o = [...P.n]; tup(P, b, 60); P.r = [[-84, -30], [84, -30]]; P.n = o.map(x => x * .55); P.lean = 0; } break;
      case 'wachl': a = .5 + .5 * Math.cos(b * Math.PI * 2); P.r = [-1, 1].map(z => [z * mi(46, 156, a), mi(-150, -112, a)]); P.k = .1 * a; P.m = 'smile'; break;
      case 'siegaj': case 'rozciag': { const w = r === 'siegaj' ? 1 : 4, q = b / w + (w === 4 ? 1 : 0); p = md(q, 2); a = p < .38 ? 1 : p < 1 ? 1 - ea((p - .38) / .6) : ea((p - 1.05) / .85); const s = md(Math.floor(q / 2) + (p < 1 ? 0 : 1), 2), z = s ? 1 : -1; P.r[s] = [z * mi(84, 176, a), mi(-30, -278, a)]; P.r[1 - s] = [-z * mi(84, 74, a), mi(-30, -44, a)]; P.lean = z * 11 * a; P.x = z * 12 * a; P.k = 0; P.m = a > .85 ? (w === 4 ? 'sleep' : 'happy') : 'smile'; P.a = a; P.s = s; break; }
      case 'krec': P.r = [-1, 1].map(z => [z * (122 + 60 * Math.sin(b * Math.PI)), -158 - 104 * Math.cos(b * Math.PI)]); P.k = .1 * (1 - Math.cos(b * Math.PI)); P.m = md(b, 4) < 2 ? 'happy' : 'smile'; break;
      case 'noga': { p = md(b, 4); const s = md(Math.floor(b / 4), 2); a = ea((p - .15) / .8) * (1 - ea((p - 3.1) / .8)); P.n[s] = 72 * a; P.r = [-1, 1].map(z => [z * mi(88, 188, a), mi(-32, -132 + 12 * z * Math.sin(b * 3), a)]); P.lean = 3.5 * a * Math.sin(b * 3); P.m = a > .9 ? 'wow' : 'smile'; if (sit) P.n[s] *= .45; P.a = a; break; }
      case 'bujaj': a = Math.cos(b * Math.PI / 2); P.lean = 14 * a; P.x = 26 * a; P.r = [-1, 1].map(z => [z * 156, -124 - 26 * a * z]); P.m = 'happy'; break;
      case 'plywaj': P.r = [-1, 1].map(z => { const f = b * Math.PI / 2 + (z < 0 ? Math.PI : 0); return [z * (100 + 48 * Math.sin(f)), -172 - 128 * Math.cos(f)]; }); P.lean = 5 * Math.cos(b * Math.PI / 2); P.m = 'happy'; break;
      case 'maluj': p = md(b, 4); a = p < 2 ? ea(p / 2) : 1 - ea((p - 2.4) / 1.55); P.r = [-1, 1].map(z => [z * (18 + 182 * Math.sin(a * Math.PI / 2)), -112 - 200 * Math.cos(a * Math.PI / 2)]); P.m = p < 2.4 ? 'happy' : 'smile'; P.a = a; break;
      case 'otrzep': a = Math.sin(b * Math.PI * 2); P.lean = 8 * a; P.x = 9 * a; P.r = [-1, 1].map(z => [z * (124 + 14 * a * z), -78 + 16 * a * z]); P.m = 'effort'; break;
      case 'ciagnij': P.r = [-1, 1].map(z => { const f = Math.cos(b * Math.PI / 2 + (z < 0 ? Math.PI : 0)); return [z * 126, -200 + 92 * f]; }); P.k = .22 * Math.abs(Math.cos(b * Math.PI / 2)); P.lean = 4 * Math.cos(b * Math.PI / 2); P.m = md(b, 2) < .5 ? 'happy' : 'smile'; break;
      case 'mieszaj': a = b * Math.PI; P.r = [-1, 1].map(z => [62 * Math.sin(a) + z * 17, -86 + 20 * Math.cos(a)]); P.dlon = 1; P.lean = 5 * Math.sin(a); P.m = 'smile'; break;
      case 'paluszki': tup(P, b, 34); P.y = 0; P.lean *= .5; P.k = 0; P.r = [[-138, -108 - 12 * Math.sin(b * Math.PI)], [15, -158]]; P.m = 'smile'; if (sit) P.lean = 3 * Math.sin(b * Math.PI); break;
      case 'zarowki': a = Math.sin(b * Math.PI); P.r = [-1, 1].map(z => [z * 106 + 4 * a, -300 + 5 * Math.cos(b * Math.PI * 2)]); P.nad = [1.25 * a, 1.25 * a]; P.m = md(b, 4) < 1 ? 'happy' : 'smile'; break;
      case 'wycieraczki': a = .8 * Math.cos(b * Math.PI); P.r = [-1, 1].map(z => [z * 142 + 80 * Math.sin(a), -138 - 92 * Math.cos(a)]); P.nad = [a * .4, a * .4]; P.lean = 3 * Math.cos(b * Math.PI); break;
      case 'pianino': P.r = [-1, 1].map(z => { const w = Math.pow(.5 + .5 * Math.cos((b + (z < 0 ? 1 : 0)) * Math.PI), 2); return [z * 66 + 10 * Math.sin(b * Math.PI / 4), -112 + 34 * w]; }); P.nad = [.5 * Math.sin(b * Math.PI * 2), -.5 * Math.sin(b * Math.PI * 2)]; P.lean = 4 * Math.sin(b * Math.PI / 2); P.m = 'happy'; break;
      case 'motorek': a = Math.cos(b * Math.PI); P.r = [-1, 1].map(z => [z * 108, -112 + 13 * a * z]); P.nad = [.8 * a, .8 * a]; P.lean = 6 * Math.sin(b * Math.PI / 4); P.m = 'happy'; break;
      case 'krzyz': { p = md(b, 2); a = p < .35 ? 1 : p < 1 ? 1 - ea((p - .35) / .6) : ea((p - 1.05) / .85); const s = md(Math.floor(b / 2) + (p < 1 ? 0 : 1), 2), z = s ? 1 : -1; P.n[s] = (sit ? 40 : 78) * a; P.r[1 - s] = [mi(-z * 84, z * 40, a), mi(-30, -34, a)]; P.r[s] = [z * mi(84, 130, a), mi(-30, -100, a)]; P.lean = z * 5 * a; P.m = a > .8 ? 'happy' : 'smile'; break; }
      case 'ptaszek': a = Math.cos(b * Math.PI); P.r = [-1, 1].map(z => [z * (180 - 16 * Math.abs(a)), -136 - 92 * a]); P.y = 9 * (1 - a); P.nad = [-.5 * a, .5 * a]; P.m = 'happy'; break;
      case 'sen': a = .5 + .5 * Math.sin(b * Math.PI / 4); P.r = [[-60, -40], [60, -40]]; P.puff = .5 * a; P.m = 'sleep'; P.lean = 2; break;
      case 'mysli': P.r = [[-40, -70], [92, -250 + 8 * Math.sin(b * Math.PI * 2)]]; P.lean = 5; P.m = 'wow'; break;
      case 'uszy': P.r = [[-84, -238], [84, -238]]; P.m = 'effort'; P.k = .25; P.lean = 3 * Math.sin(b * Math.PI); break;
      default: P.k = .06 * (1 + Math.sin(b * Math.PI / 2));
    }
    if (sit) { P.k = 0; P.y = 0; if (!/marsz|noga|krzyz/.test(r)) P.n = [0, 0]; } return P;
  };
  /* płynne przejście między dwiema pozami */
  KH.miks = (A, B, t) => { t = ea(t); const P = { ...B }; ['x', 'y', 'k', 'skul', 'lean', 'puff', 'dlon'].forEach(q => { P[q] = mi(A[q], B[q], t); }); P.n = A.n.map((v, i) => mi(v, B.n[i], t)); P.nad = A.nad.map((v, i) => mi(v, B.nad[i], t)); P.r = A.r.map((v, i) => [mi(v[0], B.r[i][0], t), mi(v[1], B.r[i][1], t)]); P.m = t < .5 ? A.m : B.m; return P; };
  /* klaśnięcia w dowolnym rytmie: h – lista uderzeń */
  KH.klaszcz = (b, h) => { const P = baza(); let o = -9, n = 99; h.forEach(x => { if (x <= b) o = Math.max(o, x); else n = Math.min(n, x); }); const a = Math.min(ea((b - o - .08) / .3), Math.min(1, (n - b) / .22)); P.r = [-1, 1].map(z => [z * mi(17, 120, a), mi(-92, -136, a)]); P.dlon = 1 - kl(a * 3); P.m = b - o < .3 ? 'happy' : 'smile'; return P; };
  KH.LISTA = ['klask', 'gora', 'tup', 'hop', 'przysiad', 'marsz', 'wachl', 'siegaj', 'krec', 'noga', 'bujaj', 'plywaj', 'maluj', 'otrzep', 'ciagnij', 'mieszaj', 'paluszki', 'zarowki', 'wycieraczki', 'pianino', 'motorek', 'krzyz', 'ptaszek'];
  /* ile miejsca zajmuje kapibara: g – w górę od ziemi, w – na boki (z pomarańczą, uniesionymi łapkami i skokiem) */
  const BOK = { siegaj: 268, rozciag: 268, bujaj: 244, maluj: 230, wycieraczki: 228, noga: 226, miejsce: 226 };
  KH.zasieg = (r, sit, czapka) => ({ g: (r === 'hop' && !sit ? 502 : r === 'radosc' ? 428 : 416) + (czapka === 'urodziny' ? 34 : 0), w: BOK[r] || 212 });
  /* największa skala, przy której cała postać mieści się w polu w × h */
  KH.wkadr = (w, h, r, sit, czapka) => { const z = KH.zasieg(r, sit, czapka); return Math.min(h / (z.g + 34), w / (2 * z.w + 16)); };
  if (typeof module !== 'undefined') module.exports = KH;
})(typeof window !== 'undefined' ? window : globalThis);
