/*
 * Post di metà dicembre «Pronte per le feste» (1 immagine 1080x1350).
 * Prezzi dal listino in src/content.ts. Uso: node scripts/social/natale.mjs (da exotique-estetique/)
 */
import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const { chromium } = await import(pathToFileURL(resolve(execSync('npm root -g').toString().trim(), 'playwright/index.mjs')).href)

const out = resolve('../consegna/social')
mkdirSync(out, { recursive: true })
const fonts = resolve('node_modules/@fontsource/dm-serif-display/files')
const font = (f) => `url(data:font/woff2;base64,${readFileSync(f).toString('base64')})`

const voci = [
  ['Pulizia viso con massaggio', '55 €'],
  ['Trucco sera', '60 €'],
  ['Piega', 'da 18 €'],
  ['Semipermanente mani', '28 €'],
]

const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><style>
@font-face{font-family:DM;src:${font(`${fonts}/dm-serif-display-latin-400-normal.woff2`)}}
@font-face{font-family:DM;font-style:italic;src:${font(`${fonts}/dm-serif-display-latin-400-italic.woff2`)}}
@font-face{font-family:Geist;src:${font(resolve('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'))};font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#1c1311;color:#f4ece5;font-family:Geist;position:relative;overflow:hidden}
.brand{position:absolute;top:64px;left:90px;right:90px;display:flex;justify-content:space-between;align-items:baseline}
.brand p{font-family:DM;font-size:40px}.acc{color:#d99a93}
.brand small{font-size:24px;letter-spacing:.3em;text-transform:uppercase;color:#cdbbb0}
.stars{position:absolute;top:210px;right:110px;font-size:46px;color:#d99a93;letter-spacing:22px}
h1{position:absolute;top:250px;left:90px;right:90px;font-family:DM;font-weight:400;font-size:150px;line-height:.98;letter-spacing:-.02em}
.sub{position:absolute;top:600px;left:90px;right:90px;font-size:34px;line-height:1.45;color:#e7dbd2}
ul{position:absolute;top:720px;left:90px;right:90px;list-style:none;border-top:1px solid rgba(244,236,229,.2)}
li{display:flex;align-items:baseline;gap:20px;padding:20px 0;border-bottom:1px solid rgba(244,236,229,.2);font-size:36px}
li span:first-child{flex:1}
li b{font-family:DM;font-weight:400;font-size:48px;color:#f0b9b0;font-variant-numeric:lining-nums}
.foot{position:absolute;bottom:64px;left:90px;right:90px;display:flex;justify-content:space-between;font-size:28px;color:#cdbbb0;border-top:1px solid rgba(244,236,229,.2);padding-top:28px}
</style></head><body>
<div class="brand"><p>Exotique <span class="acc">&amp;</span> Estetique</p><small>La Storta</small></div>
<p class="stars">✦ ✦ ✦</p>
<h1>Pronte<br>per le <i class="acc">feste</i></h1>
<p class="sub">Viso luminoso, trucco, piega e mani perfette:<br>prenota il tuo momento prima di Natale.</p>
<ul>${voci.map(([n, p]) => `<li><span>${n}</span><b>${p}</b></li>`).join('')}</ul>
<p class="foot"><span>exotiqueestetique.com</span><span>WhatsApp 388 090 3695</span></p>
</body></html>`

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const tab = await (await browser.newContext({ viewport: { width: 1080, height: 1350 } })).newPage()
await tab.setContent(html, { waitUntil: 'load' })
await tab.evaluate(() => document.fonts.ready)
await tab.screenshot({ path: `${out}/natale-feste.jpg`, type: 'jpeg', quality: 92 })
await browser.close()
console.log('ok', out)
