/* Duży ekran i kółko z rogu w tych samych chwilach: node tools/porownaj.js [sit|-] [ruchy,...] → tools/out/por-*.png */
'use strict';
const C = require('./chrome.js'), fs = require('fs'), path = require('path'), sit = process.argv[2] === 'sit', out = path.join(__dirname, 'out');
(async () => {
  fs.mkdirSync(out, { recursive: true }); const B = await C.browser(['--mute-audio']), t = await B.tab(B.base), L = process.argv[3] ? process.argv[3].split(',') : await t.ev('KH.LISTA');
  for (let k = 0; k < L.length; k += 4) { const u = await t.ev(`(()=>{const L=${JSON.stringify(L.slice(k, k + 4))},K=230,N=8,a=document.createElement('canvas');a.width=K*N;a.height=(K+110)*L.length;const x=a.getContext('2d'),c=document.createElement('canvas');c.width=1066;c.height=600;const g=c.getContext('2d');L.forEach((id,j)=>{for(let i=0;i<N;i++){const b=20+i*.5+.12;g.setTransform(1,0,0,1,0,0);KH.rysuj(g,1066,600,{id,b,sit:${sit},mniej:false,L:s=>s.split('|')[0],silaW:()=>.6,moc:.4,glosno:false,ucho:null});x.drawImage(c,233,0,600,600,i*K,j*(K+110),K,K);x.drawImage(c,1066-222,600-222,222,222,i*K+60,j*(K+110)+K,110,110)}});return a.toDataURL('image/png')})()`); fs.writeFileSync(path.join(out, `por-${k / 4}${sit ? '-sit' : ''}.png`), Buffer.from(u.split(',')[1], 'base64')); }
  await B.close(); process.exit(C.bad ? 1 : 0);
})();
