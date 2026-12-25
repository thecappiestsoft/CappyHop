/* CappyHop – zegar: uderzenia liczone z jednego źródła czasu (dźwięku). Zmiana tempa nie przesuwa bieżącego uderzenia. */
(function (g) {
  const KH = g.KH = g.KH || {};
  KH.Zegar = class {
    constructor(teraz) { this.teraz = teraz; this.t0 = 0; this.b0 = 0; this.v = 1; this.stop = null; }
    start(bpm, tempo = 1, za = .25) { this.bpm = bpm; this.v = bpm * tempo / 60; this.b0 = 0; this.t0 = this.teraz() + za; this.stop = null; }
    b(t = this.teraz()) { return this.stop !== null ? this.stop : this.b0 + (t - this.t0) * this.v; }
    czas(b) { return this.t0 + (b - this.b0) / this.v; }
    tempo(x) { const t = this.teraz(), b = this.b0 + (t - this.t0) * this.v; if (this.stop === null) { this.b0 = b; this.t0 = t; } this.v = this.bpm * x / 60; }
    pauza() { if (this.stop === null) this.stop = this.b(); }
    wznow() { if (this.stop !== null) { this.b0 = this.stop; this.t0 = this.teraz(); this.stop = null; } }
  };
  if (typeof module !== 'undefined') module.exports = KH;
})(typeof window !== 'undefined' ? window : globalThis);
