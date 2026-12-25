/* CappyHop – układanie rozgrzewek: spokojny początek, żywiej w środku, wyciszenie na końcu. */
(function (g) {
  const KH = g.KH = g.KH || {};
  KH.losy = z => { let s = (z >>> 0) || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  KH.tasuj = (a, los) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(los() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  KH.STYLE = { spokojna: 'spokojnie|calm', zwykla: 'w sam raz|just right', zywa: 'energicznie|lively' }; KH.MINUTY = [1, 3, 5, 10, 15];
  const sek = (id, tempo) => KH.dl(id) * 60 / KH.SCENY[id].bpm / (KH.SCENY[id].bpm === 60 ? 1 : tempo);
  KH.sekundy = (kol, tempo = 1) => kol.reduce((s, id) => s + sek(id, tempo), 0);
  /* spokojna: oddechy trwające n uderzeń przy 60 na minutę */
  KH.spokoj = (n, w = 'oddech') => KH.nowa({ ruch: 'oddech', bpm: 60, spokojna: true, w, n: w === 'sen' ? 'Drzemka|Nap' : w === 'rozciag' ? 'Przeciąganie|Stretching' : 'Oddech|Breathing', tlo: ['#20305f', '#2c4680'], fazy: [['spokoj', 0, n]], teraz: () => w });
  /* min: minuty, styl, los – generator; zwraca listę scen */
  KH.rozgrzewka = (min, styl, los, tempo = 1, L = null) => {
    const cel = min * 60, koniec = KH.spokoj(16), zy = r => KH.RUCHY[r].zy, dozw = KH.LISTA.filter(r => styl !== 'spokojna' || zy(r) < 3), kol = min > 1 ? ['miejsce'] : [], uzyte = new Map(); let ost = null, tan = !(L && min >= 5), odPrzerwy = 0; const stala = sek(koniec, tempo);
    for (let i = 0; i < 80; i++) {
      const teraz = KH.sekundy(kol, tempo) + stala, zostalo = cel - teraz; if (zostalo < 12.5 / tempo) break; const u = teraz / cel;
      if (min >= 5 && odPrzerwy >= (styl === 'zywa' ? 5 : 4) && zostalo > 70) { kol.push(KH.spokoj(8)); odPrzerwy = 0; ost = null; continue; }
      if (!tan && u > .55 && zostalo > 60) { tan = true; kol.push(KH.taniec(KH.tasuj([...uzyte.keys()].filter(r => !/noga|paluszki/.test(r)), los).slice(0, 5), L)); ost = 'tup'; odPrzerwy++; continue; }
      const chce = u < .2 ? 1 : u > .85 ? 1 : styl === 'spokojna' ? 1.4 : styl === 'zywa' ? (ost && zy(ost) === 3 ? 2 : 2.8) : (ost && zy(ost) >= 2 ? 1.4 : 2.4);
      const naj = KH.tasuj(dozw, los).filter(r => r !== ost && !(ost && zy(ost) === 3 && zy(r) === 3)).map(r => [r, Math.abs(zy(r) - chce) + 4 * (uzyte.get(r) || 0)]).sort((a, b) => a[1] - b[1])[0][0];
      kol.push(naj); uzyte.set(naj, (uzyte.get(naj) || 0) + 1); ost = naj; odPrzerwy++;
    }
    kol.push(koniec); return kol;
  };
  KH.wyciszenie = min => min <= 1 ? [KH.spokoj(32), KH.spokoj(24, 'sen')] : min <= 2 ? [KH.spokoj(32), KH.spokoj(48, 'rozciag'), KH.spokoj(40, 'sen')] : [KH.spokoj(48), KH.spokoj(64, 'rozciag'), KH.spokoj(24), KH.spokoj(48, 'sen')];
  if (typeof module !== 'undefined') module.exports = KH;
})(typeof window !== 'undefined' ? window : globalThis);
