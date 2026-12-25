/* CappyHop – moduł „Kapi słucha”. Liczy tylko głośność w pamięci: nic nie nagrywa, nie zapisuje i nie wysyła. */
(function (g) {
  const KH = g.KH = g.KH || {}, kl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  /* czysta logika: próbki (uderzenie, głośność) → moc 0…1. Liczy się głośność i to, czy klasa trafia w takt. */
  KH.Sluch = class {
    constructor() { this.tlo = []; this.prog = 0; this.gora = 0; this.moc = 0; this.nr = null; this.on = 0; this.off = []; this.krzyk = 0; this.glosno = false; this.pt = null; }
    nastaw(r) { this.tlo.push(r); }
    gotowe() { const a = this.tlo.sort((x, y) => x - y), q = a.length ? a[Math.floor(a.length * .92)] : .01; this.prog = Math.max(.012, q * 1.35); this.gora = this.prog * 4; this.tlo = []; }
    /* b – uderzenie widoczne na ekranie, r – głośność (RMS), t – sekundy */
    probka(b, r, t) {
      const dt = this.pt === null ? 0 : kl(t - this.pt, 0, .2); this.pt = t; const n = Math.round(b - .08), o = b - .08 - n; /* klasa zwykle trochę się spóźnia */
      if (this.nr === null) this.nr = n; if (n !== this.nr) { this.zamknij(); this.nr = n; }
      if (Math.abs(o) < .27) this.on = Math.max(this.on, r); else this.off.push(r);
      this.krzyk = kl(this.krzyk + (r > .42 ? dt : -dt * .8), 0, 1.6); this.glosno = this.glosno ? this.krzyk > .3 : this.krzyk > 1; const c = this.cel || 0; this.moc += (c - this.moc) * (1 - Math.exp(-dt * (c > this.moc ? 5 : 1.6))); return this.moc;
    }
    zamknij() { const w = this.off.length ? this.off.reduce((a, x) => a + x, 0) / this.off.length : 0, on = this.on; this.gora = Math.max(this.prog * 3, this.gora * .985, Math.min(on, .4)); const g = kl((on - this.prog) / (this.gora - this.prog)), rowno = kl((on / Math.max(w, this.prog * .5) - 1.15) / 4.5); this.rowno = rowno; this.cel = on < this.prog ? 0 : g * (.25 + .75 * rowno); this.on = 0; this.off = []; }
  };
  const cent = (a, p) => { const x = a.slice().sort((p1, p2) => p1 - p2); return x.length ? x[Math.floor((x.length - 1) * p)] : .01; };
  /* Ciii…: sen 0…1 rośnie w ciszy, a hałas budzi kapibarę */
  KH.SluchCiszy = class { constructor() { this.tlo = []; this.prog = .02; this.sen = 1; this.pt = null; } nastaw(r) { this.tlo.push(r); } gotowe() { this.prog = kl(cent(this.tlo, .5) * 2.2, .012, .07); this.tlo = []; } probka(b, r, t) { const dt = this.pt === null ? 0 : kl(t - this.pt, 0, .2); this.pt = t; const cel = r > this.prog ? 0 : 1; this.sen += (cel - this.sen) * (1 - Math.exp(-dt / (cel ? 2.2 : .5))); return this.sen; } };
  /* Burza: moc 0…1 to po prostu głośność ponad ciszę sali */
  KH.SluchMocy = class { constructor() { this.tlo = []; this.prog = .015; this.gora = .08; this.moc = 0; this.pt = null; } nastaw(r) { this.tlo.push(r); } gotowe() { this.prog = kl(cent(this.tlo, .3) * 1.6, .01, .1); this.gora = this.prog * 5; this.tlo = []; } probka(b, r, t) { const dt = this.pt === null ? 0 : kl(t - this.pt, 0, .2); this.pt = t; this.gora = Math.max(this.gora, Math.min(r, .5)); const cel = kl((r - this.prog) / (this.gora - this.prog)); this.moc += (cel - this.moc) * (1 - Math.exp(-dt * (cel > this.moc ? 8 : 2))); return this.moc; } };
  /* Echo: chwile, w których słychać nagły dźwięk (klaśnięcie) */
  KH.SluchEcha = class { constructor() { this.tlo = []; this.prog = .03; this.trafy = []; this.sr = 0; this.ot = -9; } nastaw(r) { this.tlo.push(r); } gotowe() { this.prog = kl(cent(this.tlo, .3) * 3, .02, .15); this.sr = 0; this.tlo = []; } probka(b, r, t) { const nagle = r > this.prog && r > this.sr * 1.7 && t - this.ot > .13; if (nagle) { this.ot = t; this.trafy.push(b - .08); } this.sr += (r - this.sr) * .35; return nagle; } };
  KH.nowySluch = co => new (co === 'cisza' ? KH.SluchCiszy : co === 'moc' ? KH.SluchMocy : co === 'trafy' ? KH.SluchEcha : KH.Sluch)();
  const N = KH.mikrofon = { rms: 0 }; let str = null, src = null, an = null, buf;
  N.wlacz = async ctx => {
    if (!g.navigator.mediaDevices || !g.navigator.mediaDevices.getUserMedia) throw Object.assign(new Error('brak'), { name: 'NotSupported' }); const s = await g.navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    N.wylacz(); str = s; src = ctx.createMediaStreamSource(s); an = ctx.createAnalyser(); an.fftSize = 2048; buf = new Float32Array(2048); src.connect(an); /* celowo bez połączenia z głośnikiem */ N.sluch = new KH.Sluch();
  };
  N.czytaj = () => { if (!an) return 0; an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i]; return N.rms = Math.sqrt(s / buf.length); };
  N.wylacz = () => { if (src) src.disconnect(); if (str) str.getTracks().forEach(t => t.stop()); str = src = an = null; N.sluch = null; N.rms = 0; };
  N.dziala = () => !!str && str.getTracks().some(t => t.readyState === 'live');
  if (typeof module !== 'undefined') module.exports = KH;
})(typeof window !== 'undefined' ? window : globalThis);
