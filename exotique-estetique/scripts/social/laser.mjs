/*
 * Carosello sul laser a diodo per Instagram e Facebook (3 immagini 1080x1350).
 * Dati e frasi da src/content.ts (highlights.laser, testi di Naomi): niente di inventato.
 * Uso: node scripts/social/laser.mjs (da exotique-estetique/)
 */
import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(resolve(execSync('npm root -g').toString().trim(), 'playwright/index.mjs')).href)

const out = resolve('../consegna/social')
// Con «--carosello <inizio> <totale>» produce solo le slide 2-3 come seguito del carosello Black Friday
const ci = process.argv.indexOf('--carosello')
const combo = ci > 0 ? { start: Number(process.argv[ci + 1]), total: Number(process.argv[ci + 2]) } : null
mkdirSync(out, { recursive: true })
const b64 = (f) => readFileSync(f).toString('base64')
const fonts = resolve('node_modules/@fontsource/dm-serif-display/files')
const font = (f) => `url(data:font/woff2;base64,${b64(f)})`
const img = (f) => `data:image/webp;base64,${b64(resolve(f))}`

const css = `
@font-face{font-family:DM;src:${font(`${fonts}/dm-serif-display-latin-400-normal.woff2`)}}
@font-face{font-family:DM;font-style:italic;src:${font(`${fonts}/dm-serif-display-latin-400-italic.woff2`)}}
@font-face{font-family:Geist;src:${font(resolve('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'))};font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#1c1311;color:#f4ece5;font-family:Geist;position:relative;overflow:hidden}
.brand{position:absolute;top:64px;left:90px;right:90px;display:flex;justify-content:space-between;align-items:baseline}
.brand p{font-family:DM;font-size:40px}.brand p span,.acc{color:#d99a93}
.brand small{font-size:24px;letter-spacing:.3em;text-transform:uppercase;color:#cdbbb0}
.foot{position:absolute;bottom:64px;left:90px;right:90px;display:flex;justify-content:space-between;font-size:28px;color:#cdbbb0;border-top:1px solid rgba(244,236,229,.2);padding-top:28px}
.dots{position:absolute;top:1190px;left:0;right:0;display:flex;justify-content:center;gap:14px}
.dots i{width:12px;height:12px;border-radius:50%;background:rgba(244,236,229,.3)}.dots i.on{background:#d99a93}
.eyebrow{font-size:26px;letter-spacing:.3em;text-transform:uppercase;color:#d99a93;font-weight:500}
h1,h2{font-family:DM;font-weight:400;letter-spacing:-.02em}
.chip{display:inline-block;border:2px solid rgba(244,236,229,.35);padding:16px 26px;font-size:30px;margin:0 12px 14px 0}
`
const frame = (n, body) => `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="brand"><p>Exotique <span>&amp;</span> Estetique</p><small>La Storta</small></div>
${body}
<div class="dots">${Array.from({ length: combo?.total ?? 3 }, (_, j) => `<i class="${j === (combo ? combo.start + n - 1 : n) ? 'on' : ''}"></i>`).join('')}</div>
<p class="foot"><span>exotiqueestetique.com</span><span>WhatsApp 388 090 3695</span></p></body></html>`

const slides = [
  frame(0, `
  <div style="position:absolute;top:250px;left:90px;right:90px">
    <p class="eyebrow">Epilazione · uomo e donna</p>
    <h1 style="font-size:210px;line-height:.95;margin-top:30px">Laser<br><i class="acc">a diodo</i></h1>
    <p style="margin-top:70px;display:flex;align-items:baseline;gap:20px;font-family:DM">
      <span style="font-size:190px;line-height:1;font-variant-numeric:lining-nums">14,90 €</span>
      <span style="font-family:Geist;font-size:40px;color:#cdbbb0">a zona piccola</span></p>
    <p style="margin-top:18px;font-size:36px;color:#e7dbd2">Baffetto, sottomento o ascelle</p>
    <div style="margin-top:60px"><span class="chip">Prima prova gratuita</span><span class="chip">Sconto 20% junior</span></div>
  </div>`),
  frame(1, `
  <div style="position:absolute;top:240px;left:90px;right:90px">
    <p class="eyebrow">Come funziona</p>
    <h2 style="font-size:96px;line-height:1.02;margin-top:26px">Un percorso <i class="acc">su misura</i>, non uguale per tutti.</h2>
    <ol style="list-style:none;margin-top:70px;display:flex;flex-direction:column;gap:44px;font-size:36px;line-height:1.4;color:#e7dbd2">
      <li style="display:flex;gap:30px"><b style="font-family:DM;font-weight:400;font-size:64px;color:#d99a93;line-height:.9">1</b>Valutiamo insieme pelle e pelo.</li>
      <li style="display:flex;gap:30px"><b style="font-family:DM;font-weight:400;font-size:64px;color:#d99a93;line-height:.9">2</b>Decidiamo il percorso più adatto a te.</li>
      <li style="display:flex;gap:30px"><b style="font-family:DM;font-weight:400;font-size:64px;color:#d99a93;line-height:.9">3</b>I primi cambiamenti si vedono già dalle prime sedute.</li>
    </ol>
    <p style="margin-top:70px;font-size:26px;line-height:1.5;color:#a8958b">I risultati variano da persona a persona. In gravidanza, in allattamento e con alcune terapie il trattamento va valutato con attenzione.</p>
  </div>`),
  frame(2, `
  <div style="position:absolute;top:200px;left:90px;width:900px;height:700px;overflow:hidden">
    <img src="${img('src/assets/photo/real/naomi.webp')}" style="width:100%;height:100%;object-fit:cover;object-position:50% 22%"></div>
  <div style="position:absolute;top:940px;left:90px;right:90px;border-left:4px solid #d99a93;padding-left:36px">
    <p style="font-family:DM;font-style:italic;font-size:50px;line-height:1.15">“Ero scettica verso i macchinari: con questo laser ho cambiato idea.”</p>
    <p style="margin-top:22px;font-size:28px;color:#cdbbb0">Naomi, titolare</p>
  </div>`),
]

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const tab = await (await browser.newContext({ viewport: { width: 1080, height: 1350 } })).newPage()
for (const [i, html] of slides.entries()) {
  if (combo && i === 0) continue
  await tab.setContent(html, { waitUntil: 'load' })
  await tab.evaluate(() => document.fonts.ready)
  await tab.screenshot({ path: combo ? `${out}/black-friday-laser-${combo.start + i}.jpg` : `${out}/laser-${i + 1}.jpg`, type: 'jpeg', quality: 92 })
}
await browser.close()
console.log('ok', out)
