// Gera as imagens de prévia social (1200x630, JPEG) de cada projeto e guia no build.
// Identidade: fundo Carbono, brilho na cor do projeto, banner do projeto à direita, título,
// descrição e logo da Whiskline. Saem em dist/og/ (não entram no repositório).
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import sharp from 'sharp'

const W = 1200
const H = 630
const BANNER_W = 520
const LOGO = path.resolve('../brand-kit/01-press-kit/logos/logo-horizontal.png')
const MASCOT = path.resolve('src/assets/brand/icon-no-glow.webp')
const MASCOT_SIZE = 430
const CACHE_DIR = path.resolve('node_modules/.cache/og-banners')
const FONT = "'Segoe UI', 'DejaVu Sans', 'Liberation Sans', Arial, sans-serif"

const escapeXml = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Quebra o texto em linhas de até `max` caracteres; a última termina em "…" se o texto sobrar.
function wrapText(text, max, maxLines) {
  const lines = []
  let line = ''
  const words = String(text).trim().split(/\s+/)
  for (let i = 0; i < words.length; i++) {
    const next = line ? `${line} ${words[i]}` : words[i]
    if (next.length <= max) {
      line = next
      continue
    }
    lines.push(line)
    line = words[i]
    if (lines.length === maxLines) {
      line = ''
      lines[maxLines - 1] = `${lines[maxLines - 1].replace(/[\s.,;:!?-]+$/, '')}…`
      break
    }
  }
  if (line) lines.push(line)
  return lines.slice(0, maxLines)
}

// Banner do projeto: local (public/) ou remoto (imgur etc., com cache e limite de tempo).
// Se não der para obter, a arte sai sem ele: a prévia nunca depende da rede para existir.
async function loadBanner(source) {
  try {
    if (!/^https?:\/\//.test(source)) return fs.readFileSync(path.join('public', new URL(source).pathname))
    fs.mkdirSync(CACHE_DIR, { recursive: true })
    const cached = path.join(CACHE_DIR, crypto.createHash('sha1').update(source).digest('hex'))
    if (fs.existsSync(cached)) return fs.readFileSync(cached)
    const res = await fetch(source, { signal: AbortSignal.timeout(10000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const buffer = Buffer.from(await res.arrayBuffer())
    fs.writeFileSync(cached, buffer)
    return buffer
  } catch (error) {
    console.warn(`[og] sem banner para ${source}: ${error.message}`)
    return null
  }
}

function textLayer({ label, title, description, accent, mascot }) {
  const titleLines = wrapText(title, 15, 2)
  const descLines = wrapText(description, 36, mascot ? 4 : 3)
  const titleSize = titleLines.length > 1 || title.length > 12 ? 64 : 80
  const titleY = 250
  const descY = titleY + (titleLines.length - 1) * (titleSize + 4) + 70
  const tspans = (lines, x, size) =>
    lines.map((l, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : size}">${escapeXml(l)}</tspan>`).join('')
  const labelWidth = label.length * 13 + 40
  return `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect x="72" y="92" width="${labelWidth}" height="40" rx="20" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-opacity="0.7"/>
    <text x="${72 + labelWidth / 2}" y="119" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="700" letter-spacing="3" fill="${accent}">${escapeXml(label)}</text>
    <text x="72" y="${titleY}" font-family="${FONT}" font-size="${titleSize}" font-weight="800" font-style="italic" fill="#E8FBF4">${tspans(titleLines, 72, titleSize + 4)}</text>
    <text x="72" y="${descY}" font-family="${FONT}" font-size="28" fill="#E8FBF4" fill-opacity="0.72">${tspans(descLines, 72, 40)}</text>
  </svg>`
}

function backgroundLayer(accent) {
  return `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0D1B15"/><stop offset="1" stop-color="#07110D"/>
      </linearGradient>
      <radialGradient id="glow" cx="0.82" cy="0.2" r="0.7">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.38"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    <rect x="0" y="0" width="8" height="${H}" fill="${accent}"/>
  </svg>`
}

// degradê sobre a borda esquerda do banner, para ele nascer do fundo e não ter um corte seco
const fadeLayer = `
  <svg width="${BANNER_W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#07110D"/><stop offset="0.55" stop-color="#07110D" stop-opacity="0"/>
    </linearGradient></defs>
    <rect width="${BANNER_W}" height="${H}" fill="url(#f)"/>
  </svg>`

async function renderOgImage(card) {
  const layers = []
  if (card.mascot) {
    // páginas fixas: o mascote da marca no lugar do banner de projeto
    const mascot = await sharp(MASCOT).resize(MASCOT_SIZE, MASCOT_SIZE, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer()
    layers.push({ input: mascot, left: W - BANNER_W + (BANNER_W - MASCOT_SIZE) / 2, top: (H - MASCOT_SIZE) / 2 })
  }
  const banner = card.mascot ? null : await loadBanner(card.banner)
  if (banner) {
    const image = await sharp(banner).resize(BANNER_W, H, { fit: 'cover', position: 'centre' }).toBuffer()
    layers.push({ input: image, left: W - BANNER_W, top: 0 }, { input: Buffer.from(fadeLayer), left: W - BANNER_W, top: 0 })
  }
  layers.push({ input: Buffer.from(textLayer(card)), left: 0, top: 0 })
  const logo = await sharp(LOGO).resize({ width: 230 }).toBuffer()
  layers.push({ input: logo, left: 72, top: H - 100 })
  return sharp(Buffer.from(backgroundLayer(card.accent))).composite(layers).jpeg({ quality: 84, mozjpeg: true }).toBuffer()
}

export async function generateOgImages(outDir, cards) {
  fs.mkdirSync(`${outDir}/og`, { recursive: true })
  await Promise.all(
    cards.map(async (card) => {
      fs.writeFileSync(`${outDir}${card.file}`, await renderOgImage(card))
    }),
  )
}
