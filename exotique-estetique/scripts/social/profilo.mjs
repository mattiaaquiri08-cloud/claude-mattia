/*
 * Foto profilo Instagram/Facebook: 3 proposte 1080x1080, con il contenuto dentro il cerchio
 * che i social ritagliano. Uso: node scripts/social/profilo.mjs (da exotique-estetique/)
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

const css = `
@font-face{font-family:DM;src:${font(`${fonts}/dm-serif-display-latin-400-normal.woff2`)}}
@font-face{font-family:DM;font-style:italic;src:${font(`${fonts}/dm-serif-display-latin-400-italic.woff2`)}}
@font-face{font-family:Geist;src:${font(resolve('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'))};font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1080px;display:grid;place-items:center;font-family:DM;overflow:hidden}`

const proposte = {
  // 1. Monogramma: le due E con la & in rosa, su cacao
  monogramma: `<body style="background:#3b2c27;color:#f4ece5">
    <div style="text-align:center">
      <p style="font-size:430px;line-height:1;letter-spacing:-.04em">E<span style="color:#d99a93;font-size:360px;margin:0 4px">&amp;</span>E</p>
      <p style="font-family:Geist;font-size:44px;letter-spacing:.42em;margin-top:10px;color:#cdbbb0;padding-left:.42em">LA STORTA</p>
    </div></body>`,
  // 2. Nome su due righe, su crema
  nome: `<body style="background:#f7f1eb;color:#3b2c27">
    <div style="text-align:center;line-height:.95">
      <p style="font-size:200px;letter-spacing:-.02em">Exotique</p>
      <p style="font-size:170px;color:#9e5a55;margin:6px 0 10px">&amp;</p>
      <p style="font-size:200px;letter-spacing:-.02em">Estetique</p>
    </div></body>`,
  // 3. Solo la & dentro un anello sottile, su rosa cipria
  ampersand: `<body style="background:#ebcbc5;color:#3b2c27">
    <div style="width:820px;height:820px;border:4px solid #3b2c27;border-radius:50%;display:grid;place-items:center;text-align:center">
      <div><p style="font-size:520px;line-height:.9">&amp;</p>
      <p style="font-family:Geist;font-size:40px;letter-spacing:.38em;margin-top:30px;padding-left:.38em">EXOTIQUE · ESTETIQUE</p></div>
    </div></body>`,
}

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const tab = await (await browser.newContext({ viewport: { width: 1080, height: 1080 } })).newPage()
for (const [nome, body] of Object.entries(proposte)) {
  await tab.setContent(`<!doctype html><html lang="it"><head><meta charset="utf-8"><style>${css}</style></head>${body}</html>`, { waitUntil: 'load' })
  await tab.evaluate(() => document.fonts.ready)
  await tab.screenshot({ path: `${out}/profilo-${nome}.jpg`, type: 'jpeg', quality: 95 })
}
await browser.close()
console.log('ok', out)
