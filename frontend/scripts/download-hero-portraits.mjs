/**
 * Скачивает портреты из heroes-fandom.generated.json в public/heroes/
 * и переписывает portraitUrl на локальные /heroes/*.png
 *
 * Wikia часто не отдаёт картинки в <img> с другого origin без Referer — локальные файлы решают это.
 *
 * Запуск из папки frontend: node scripts/download-hero-portraits.mjs
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const jsonPath = join(root, 'src/data/heroes-fandom.generated.json')
const outDir = join(root, 'public/heroes')

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (compatible; MLBB-frontend-portrait-fetch/1.0; educational project)',
  Referer: 'https://mobile-legends.fandom.com/',
  Accept: 'image/png,image/webp,image/*;q=0.8',
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

/** Безопасное имя файла из wikiTitle (Chang'e → chang-e, Yi_Sun-shin → yi-sun-shin). */
function portraitSlug(wikiTitle) {
  return wikiTitle
    .replace(/_/g, '-')
    .replace(/'/g, '-')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

async function downloadOne(url, destPath) {
  const res = await fetch(url, { headers: FETCH_HEADERS })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 500) throw new Error(`too small ${buf.length} ${url}`)
  writeFileSync(destPath, buf)
}

async function main() {
  const raw = JSON.parse(readFileSync(jsonPath, 'utf8'))
  mkdirSync(outDir, { recursive: true })

  const entries = Object.entries(raw)
  let ok = 0
  let fail = 0

  for (let i = 0; i < entries.length; i++) {
    const [ruName, row] = entries[i]
    const wikiTitle = row.wikiTitle || ruName
    const slug = portraitSlug(wikiTitle)
    const destPath = join(outDir, `${slug}.png`)
    const remote = row.portraitUrl

    if (!remote || !remote.startsWith('http')) {
      console.error('skip (no url)', ruName)
      fail += 1
      continue
    }

    try {
      if (!existsSync(destPath)) {
        await downloadOne(remote, destPath)
        await sleep(200)
      }
      row.portraitUrl = `/heroes/${slug}.png`
      ok += 1
      console.error('ok', i + 1, '/', entries.length, slug)
    } catch (e) {
      console.error('FAIL', ruName, wikiTitle, e.message)
      fail += 1
    }
  }

  writeFileSync(jsonPath, JSON.stringify(raw, null, 2), 'utf8')
  console.log('Updated', jsonPath, 'ok=', ok, 'fail=', fail, 'dir=', outDir)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
