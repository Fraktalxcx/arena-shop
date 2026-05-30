/**
 * Скачивает с mobile-legends.fandom.com (MediaWiki API + portable infobox):
 * portraitUrl, role, lane, difficulty, tags (specialty), summary.
 *
 * Запуск: из папки frontend — `node scripts/scrape-fandom-heroes.mjs`
 * Выход: src/data/heroes-fandom.generated.json
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const WIKI_API = 'https://mobile-legends.fandom.com/api.php'

const ruToWiki = JSON.parse(readFileSync(join(__dirname, 'hero-ru-to-wiki-title.json'), 'utf8'))

const ROLE_MAP = [
  ['tank', 'Танк'],
  ['fighter', 'Боец'],
  ['assassin', 'Убийца'],
  ['mage', 'Маг'],
  ['support', 'Поддержка'],
  ['marksman', 'Стрелок'],
]

const LANE_MAP = [
  ['exp lane', 'Линия опыта'],
  ['gold lane', 'Линия золота'],
  ['mid lane', 'Мид'],
  ['middle', 'Мид'],
  ['jungle', 'Лес'],
  ['roam', 'Роум'],
]

const DIFF_MAP = [
  ['difficult', 'Высокая'],
  ['hard', 'Высокая'],
  ['high', 'Высокая'],
  ['moderate', 'Средняя'],
  ['medium', 'Средняя'],
  ['easy', 'Низкая'],
  ['low', 'Низкая'],
]

const TAG_EN_RU = {
  damage: 'Урон',
  burst: 'Взрывной урон',
  control: 'Контроль',
  'crowd control': 'Контроль',
  chase: 'Преследование',
  poke: 'Пок',
  regen: 'Реген',
  support: 'Поддержка',
  guard: 'Защита',
  charge: 'Врыв',
  initiator: 'Инициация',
  push: 'Пуш',
  reap: 'Добивание',
  'magic damage': 'Магический урон',
  'physical damage': 'Физический урон',
  heal: 'Лечение',
  speed: 'Скорость',
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

async function wikiGet(params) {
  const u = new URL(WIKI_API)
  Object.entries(params).forEach(([k, v]) => u.searchParams.set(k, String(v)))
  const res = await fetch(u)
  if (!res.ok) throw new Error(`${res.status} ${u}`)
  return res.json()
}

function infoboxValue(html, source) {
  const re = new RegExp(
    `data-source="${source}"[\\s\\S]*?<div class="pi-data-value[^"]*"[^>]*>([\\s\\S]*?)</div>`,
    'i',
  )
  const m = html.match(re)
  if (!m) return ''
  return m[1]
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseRoles(roleText) {
  const t = roleText.toLowerCase()
  for (const [en, ru] of ROLE_MAP) {
    if (t.includes(en)) return ru
  }
  return 'Боец'
}

function parseLane(laneText) {
  const t = laneText.toLowerCase()
  for (const [en, ru] of LANE_MAP) {
    if (t.includes(en)) return ru
  }
  if (t.includes('roam')) return 'Роум'
  return 'Линия опыта'
}

function parseDifficulty(diffText) {
  const t = diffText.toLowerCase()
  for (const [en, ru] of DIFF_MAP) {
    if (t.includes(en)) return ru
  }
  return 'Средняя'
}

function translateTag(s) {
  const k = s.toLowerCase().trim()
  for (const [en, ru] of Object.entries(TAG_EN_RU)) {
    if (k.includes(en)) return ru
  }
  const cleaned = s.replace(/\([^)]*\)/g, '').trim()
  return cleaned.length > 24 ? cleaned.slice(0, 22) + '…' : cleaned
}

function parseTags(specialtyText) {
  const parts = specialtyText
    .replace(/<[^>]+>/g, ' ')
    .split(/[,/•·|]/g)
    .map((s) => s.trim())
    .filter((s) => s.length > 1)
  const out = []
  for (const p of parts) {
    const ru = translateTag(p)
    if (ru && !out.includes(ru)) out.push(ru)
    if (out.length >= 3) break
  }
  return out.length ? out : ['Универсал']
}

function leadSummary(html) {
  const idx = html.indexOf('mw-parser-output')
  const slice = idx >= 0 ? html.slice(idx, idx + 120000) : html
  const paragraphs = [...slice.matchAll(/<p>([^<]{25,600})<\/p>/g)].map((m) => m[1])
  for (const raw of paragraphs) {
    const t = raw.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    if (t.length < 40) continue
    if (/^\s*\d+\s*$/.test(t)) continue
    return t.slice(0, 240)
  }
  return ''
}

async function fetchPortraitMap(wikiTitles) {
  const unique = [...new Set(wikiTitles)]
  const out = {}
  const batch = 45
  for (let i = 0; i < unique.length; i += batch) {
    const chunk = unique.slice(i, i + batch)
    const data = await wikiGet({
      action: 'query',
      format: 'json',
      titles: chunk.join('|'),
      prop: 'pageimages',
      pithumbsize: 400,
    })
    for (const p of Object.values(data.query?.pages || {})) {
      if (p.missing || p.invalid) continue
      const url = p.thumbnail?.source
      if (url) out[p.title] = url
    }
    await sleep(400)
  }
  return out
}

async function main() {
  const entries = Object.entries(ruToWiki)
  const wikiTitles = entries.map(([, w]) => w)
  console.error('Fetching portraits batch…')
  const portraits = await fetchPortraitMap(wikiTitles)

  const out = {}
  let n = 0
  for (const [ruName, wikiTitle] of entries) {
    n += 1
    const data = await wikiGet({
      action: 'parse',
      format: 'json',
      page: wikiTitle,
      prop: 'text',
    })
    const html = data.parse?.text?.['*'] || ''
    const roleEn = infoboxValue(html, 'role')
    const laneEn = infoboxValue(html, 'lane')
    const diffEn =
      infoboxValue(html, 'difficulty') ||
      infoboxValue(html, 'hero_difficulty') ||
      infoboxValue(html, 'difficult')

    const spec =
      infoboxValue(html, 'specialty') ||
      infoboxValue(html, 'specialities') ||
      infoboxValue(html, 'special')

    const wikiDisplayTitle = wikiTitle.replace(/_/g, ' ')
    let portraitUrl = portraits[wikiDisplayTitle] || portraits[wikiTitle] || ''

    if (!portraitUrl) {
      const q = await wikiGet({
        action: 'query',
        format: 'json',
        titles: wikiTitle,
        prop: 'pageimages',
        pithumbsize: 400,
      })
      const page = Object.values(q.query?.pages || {})[0]
      portraitUrl = page?.thumbnail?.source || ''
    }

    let summary = leadSummary(html)
    if (!summary) {
      const alias = infoboxValue(html, 'alias')
      summary = alias
        ? `${ruName} — ${alias.slice(0, 200)}`
        : `${ruName} — герой Mobile Legends: Bang Bang (описание с вики Fandom).`
    }

    out[ruName] = {
      wikiTitle,
      portraitUrl,
      role: parseRoles(roleEn || 'fighter'),
      lane: parseLane(laneEn || 'exp lane'),
      difficulty: parseDifficulty(diffEn || 'moderate'),
      tags: parseTags(spec || 'Damage'),
      summary,
    }
    console.error('hero', n, '/', entries.length, ruName)
    await sleep(400)
  }

  const outPath = join(root, 'src/data/heroes-fandom.generated.json')
  writeFileSync(outPath, JSON.stringify(out, null, 2), 'utf8')
  console.log('Wrote', outPath)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
