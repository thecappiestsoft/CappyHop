/* Arkusz klatek: node tools/arkusz.js [w] [h] [sit|-] [sceny,...] → tools/out/ark-*.png (po 4 sceny, 6 klatek każda) */
'use strict';
const C = require('./chrome.js'), fs = require('fs'), path = require('path'), W = +process.argv[2] || 1600, H = +process.argv[3] || 900, sit = process.argv[4] === 'sit', out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true }); const B = await C.browser(['--mute-audio']), t = await B.tab(B.base), L = process.argv[5] ? process.argv[5].split(',') : await t.ev('KH.LISTA');
  for (let k = 0; k < L.length; k += 5) { const z = L.slice(k, k + 5), u = await t.ev(`(()=>{const w=${W},h=${H},z=${W > H ? 420 / W : 210 / W},L=${JSON.stringify(z)},a=document.createElement('canvas');a.width=w*z*6;a.height=h*z*L.length;const x=a.getContext('2d'),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');L.forEach((id,j)=>[5,14.1,18.9,26.3,33.2,37.6].forEach((b,i)=>{g.setTransform(1,0,0,1,0,0);KH.rysuj(g,w,h,{id,b,sit:${sit},mniej:false,L:s=>s.split('|')[0],silaW:()=>.6,moc:.4,glosno:false,ucho:null});x.drawImage(c,i*w*z,j*h*z,w*z,h*z)}));return a.toDataURL('image/png')})()`); fs.writeFileSync(path.join(out, `ark-${k / 5}${W > H ? '' : '-p'}${sit ? '-sit' : ''}.png`), Buffer.from(u.split(',')[1], 'base64')); }
  await B.close(); process.exit(C.bad ? 1 : 0);
})();
