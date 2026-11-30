/*
 * Carosello Black Friday per Instagram e Facebook (4 immagini 1080x1350).
 * Prezzi «prima» = somme del listino in src/content.ts; prezzi promo = proposta
 * da confermare con Naomi. Uso: node scripts/social/black-friday.mjs (da exotique-estetique/)
 */
import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(resolve(execSync('npm root -g').toString().trim(), 'playwright/index.mjs')).href)

const fonts = resolve('node_modules/@fontsource/dm-serif-display/files')
const geist = resolve('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')
const out = resolve('../consegna/social')
// I font vanno incorporati: una pagina caricata con setContent non legge file locali
const font = (f) => `url(data:font/woff2;base64,${readFileSync(f).toString('base64')})`
mkdirSync(out, { recursive: true })

const periodo = 'Dal 1 al 7 dicembre'
const slides = [
  { word: 'Viso', promo: 'Pulizia viso con massaggio\n+ BB Glow', before: 175, after: 139 },
  { word: 'Glow', promo: 'BB Glow\npacchetto 3 sedute', before: 240, after: 199 },
  { word: 'Corpo', promo: 'Massaggio Exotique\n50 minuti', before: 95, after: 75 },
  { word: 'Mani', promo: 'Semipermanente mani\n+ pedicure estetico', before: 63, after: 49 },
  { word: 'Laser', promo: 'Laser, 3 zone piccole\nbaffetto, sottomento\no ascelle', before: 44.7, after: 35 },
]
// Il carosello continua con le 2 slide di laser.mjs (come funziona, Naomi): pallini totali
const TOTAL = slides.length + 2

/* Fiocco rosa cipria disegnato in SVG, con ombre ad acquerello */
const bow = `
<svg viewBox="0 0 400 300" width="560" height="420" aria-hidden="true">
  <defs>
    <radialGradient id="g" cx="50%" cy="40%" r="70%">
      <stop offset="0" stop-color="#f6d9d3"/><stop offset=".6" stop-color="#e9b5ab"/><stop offset="1" stop-color="#c98a80"/>
    </radialGradient>
    <linearGradient id="t" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eebfb6"/><stop offset="1" stop-color="#d3958b"/>
    </linearGradient>
  </defs>
  <path d="M188 150 C160 170 140 200 120 238 L150 230 L164 246 C175 210 185 185 196 160 Z" fill="url(#t)"/>
  <path d="M212 150 C240 170 260 200 280 238 L250 230 L236 246 C225 210 215 185 204 160 Z" fill="url(#t)"/>
  <path d="M196 140 C150 70 60 40 30 80 C5 115 40 175 100 185 C140 190 175 170 196 158 Z" fill="url(#g)"/>
  <path d="M204 140 C250 70 340 40 370 80 C395 115 360 175 300 185 C260 190 225 170 204 158 Z" fill="url(#g)"/>
  <path d="M190 135 C150 95 90 80 70 100 C95 95 150 115 186 150 Z" fill="#fbeae6" opacity=".55"/>
  <path d="M210 135 C250 95 310 80 330 100 C305 95 250 115 214 150 Z" fill="#fbeae6" opacity=".55"/>
  <rect x="178" y="128" width="44" height="44" rx="16" fill="#d99a93"/>
  <rect x="186" y="134" width="20" height="10" rx="5" fill="#f6d9d3" opacity=".7"/>
</svg>`

const euro = (n) => n.toLocaleString('it-IT', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })

const page = (s, i) => `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>
@font-face{font-family:DM;src:${font(`${fonts}/dm-serif-display-latin-400-normal.woff2`)}}
@font-face{font-family:DM;font-style:italic;src:${font(`${fonts}/dm-serif-display-latin-400-italic.woff2`)}}
@font-face{font-family:Geist;src:${font(geist)};font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#1c1311;color:#f4ece5;font-family:Geist;position:relative;overflow:hidden}
.brand{position:absolute;top:64px;left:0;right:0;text-align:center;font-family:DM;font-size:40px;letter-spacing:-.01em}
.brand span{color:#d99a93}
.word{position:absolute;top:150px;left:0;right:0;text-align:center;font-family:DM;font-style:italic;font-size:200px;line-height:1;color:#f4ece5}
.box{position:absolute;left:330px;top:500px;width:420px;height:330px;border:3px solid #f4ece5}
.line{position:absolute;top:828px;height:3px;background:#f4ece5}
.bow{position:absolute;left:260px;top:370px}
.bf{position:absolute;top:668px;left:0;right:0;text-align:center}
.bf b{display:block;font-weight:300;font-size:66px;line-height:1.1;letter-spacing:.18em;color:#fff;text-shadow:0 2px 18px rgba(0,0,0,.35)}
.bf b+b{font-weight:800}
.promo{position:absolute;top:900px;left:90px;right:90px;display:flex;justify-content:space-between;align-items:center;gap:40px}
.promo .t{font-size:32px;letter-spacing:.2em;text-transform:uppercase;color:#d99a93;font-weight:500;line-height:1.45;white-space:pre-line}
.promo .t small{display:block;font-size:22px;letter-spacing:.3em;color:#cdbbb0;margin-bottom:14px}
.price{text-align:right;font-family:DM;white-space:nowrap;font-variant-numeric:lining-nums}
.price s{display:block;font-size:56px;color:#cdbbb0;text-decoration-thickness:3px;text-decoration-color:#d99a93}
.price strong{display:block;font-weight:400;font-size:120px;line-height:1;color:#f0b9b0}
.price strong i{font-style:normal;font-size:60px}
.foot{position:absolute;bottom:64px;left:90px;right:90px;display:flex;justify-content:space-between;font-size:28px;color:#cdbbb0;letter-spacing:.04em;border-top:1px solid rgba(244,236,229,.2);padding-top:28px}
.dots{position:absolute;top:1205px;left:0;right:0;display:flex;justify-content:center;gap:14px}
.dots i{width:12px;height:12px;border-radius:50%;background:rgba(244,236,229,.3)}
.dots i.on{background:#d99a93}
</style></head><body>
<p class="brand">Exotique <span>&amp;</span> Estetique</p>
<p class="word">${s.word}</p>
<div class="box"></div><div class="line" style="left:0;width:330px"></div><div class="line" style="left:750px;width:330px"></div>
<div class="bow">${bow}</div>
<p class="bf"><b>BLACK</b><b>FRIDAY</b></p>
<div class="promo"><p class="t"><small>Promo ${i + 1} · ${periodo}</small>${s.promo}</p>
<p class="price"><s>${euro(s.before)} €</s><strong>${euro(s.after)}<i> €</i></strong></p></div>
<div class="dots">${Array.from({ length: TOTAL }, (_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
<p class="foot"><span>exotiqueestetique.com</span><span>WhatsApp 388 090 3695</span></p>
</body></html>`

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1350 } })
const tab = await ctx.newPage()
for (const [i, s] of slides.entries()) {
  await tab.setContent(page(s, i), { waitUntil: 'load' })
  await tab.evaluate(() => document.fonts.ready)
  await tab.screenshot({ path: `${out}/black-friday-laser-${i + 1}.jpg`, type: 'jpeg', quality: 92 })
}
await browser.close()
console.log('ok', out)
// Slide 6-7: le stesse di laser.mjs, numerate nel carosello unico
execSync(`node scripts/social/laser.mjs --carosello ${slides.length} ${TOTAL}`, { stdio: 'inherit' })
