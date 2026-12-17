// Makes the share card (public/og-default.png) and the browser icons (app/favicon.ico, app/apple-icon.png) from HTML, so
// they match the site's type. Made 2026-12-17 when the Threshold logo came off (Lars): his name, a purple rule, "Reston,
// Virginia" and his portrait on the card; white "LS" on Threshold Purple for the icons. Dev-only, never part of the build.
// Playwright isn't a dependency here; this borrows Development/pdf-lead-magnets' copy (or set PLAYWRIGHT_DIR).
//   node scripts/render-brand-images.mjs . /tmp/brand og icons sheet
// then copy og-default.png to public/, apple-icon.png to app/, and pack icon-16/32/48.png into app/favicon.ico.
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
const require = createRequire(process.env.PLAYWRIGHT_DIR || '/Users/larsstevenson/Code/Development/pdf-lead-magnets/node_modules/')
const { chromium } = require('playwright')

const [siteArg, out, ...what] = process.argv.slice(2)
const site = resolve(siteArg)
mkdirSync(out, { recursive: true })
// data: URLs, because a page set with setContent can't load file:// fonts or images.
const font = (f) => `data:font/woff2;base64,${readFileSync(`${site}/app/fonts/${f}`).toString('base64')}`
const png = (f) => `data:image/png;base64,${readFileSync(`${site}/public/${f}`).toString('base64')}`
const FONTS = `
@font-face{font-family:Cormorant;src:url(${font('cormorant-garamond-latin-500-normal.woff2')}) format('woff2');font-weight:500}
@font-face{font-family:Cormorant;src:url(${font('cormorant-garamond-latin-600-normal.woff2')}) format('woff2');font-weight:600}
@font-face{font-family:Nunito;src:url(${font('nunito-sans-latin-wght-normal.woff2')}) format('woff2');font-weight:200 1000}
@font-face{font-family:Montserrat;src:url(${font('montserrat-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
html,body{margin:0;padding:0;background:transparent}`

const OG = `<!doctype html><html><head><style>${FONTS}
body{width:1200px;height:630px;background:#fff;overflow:hidden;position:relative}
.text{position:absolute;left:92px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center}
.name{font-family:Cormorant;font-weight:500;font-size:80px;line-height:1;letter-spacing:-0.015em;color:#0D0D18;white-space:nowrap}
.rule{width:64px;height:3px;background:#7002AB;margin:36px 0 30px}
.place{font-family:Nunito;font-weight:600;font-size:30px;line-height:1.3;color:#5A5A6E}
/* Taller than the card, so the cut-out's soft bottom edge falls outside it and the frame crops his legs cleanly. */
.photo{position:absolute;right:44px;bottom:-78px;height:708px}
</style></head><body>
<div class="text"><div class="name">Dr. Lars Stevenson</div><div class="rule"></div><div class="place">Reston, Virginia</div></div>
<img class="photo" src="${png('lars-smile.png')}" alt="">
</body></html>`

// The monogram: white initials on Threshold Purple (the colours stay his, Lars 2026-12-16).
const icon = (s, { text = 'LS', family = 'Cormorant', weight = 600, scale = 0.62, radius = 0.1, dy = 0.02 } = {}) =>
  `<div style="width:${s}px;height:${s}px;background:#7002AB;border-radius:${Math.round(s * radius)}px;display:flex;align-items:center;justify-content:center;overflow:hidden">
<span style="font-family:${family};font-weight:${weight};font-size:${Math.round(s * scale)}px;line-height:1;color:#fff;letter-spacing:-0.03em;transform:translateY(${(s * dy).toFixed(1)}px)">${text}</span></div>`

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 1 })
async function shot(html, w, h, file, transparent = false) {
  await page.setViewportSize({ width: w, height: h })
  await page.setContent(html, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `${out}/${file}`, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } })
  console.log('wrote', file)
}
const doc = (body) => `<!doctype html><html><head><style>${FONTS}</style></head><body>${body}</body></html>`

if (what.includes('og')) await shot(OG, 1200, 630, 'og-default.png')
if (what.includes('icons')) {
  for (const s of [16, 32, 48]) await shot(doc(icon(s)), s, s, `icon-${s}.png`, true)
  // Apple touch icon: full bleed, iOS rounds the corners itself.
  await shot(doc(icon(180, { radius: 0 })), 180, 180, 'apple-icon.png')
}
if (what.includes('sheet')) {
  const cands = [
    ['A: LS, serif', {}],
    ['B: L, serif', { text: 'L', scale: 0.78 }],
    ['C: LS, sans', { family: 'Montserrat', weight: 700, scale: 0.5, dy: 0 }],
  ]
  const row = (label, o) => `<div style="display:flex;align-items:center;gap:28px;margin:18px 0">
<div style="width:120px;font:600 15px Nunito;color:#3A3A48">${label}</div>
${[16, 32, 64].map((s) => `<div style="width:${s}px">${icon(s, o)}</div>`).join('')}
<div style="font:14px Nunito;color:#5A5A6E;margin-left:8px">16 · 32 · 64 px</div></div>`
  await shot(doc(`<div style="background:#fff;padding:20px 28px;width:560px">${cands.map(([l, o]) => row(l, o)).join('')}</div>`), 616, 330, 'icon-sheet.png')
}
await browser.close()
