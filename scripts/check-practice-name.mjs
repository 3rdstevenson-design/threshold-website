// Lars, 2026-12-17: the Threshold name and logo are off the site while the brand is on hold; he goes by his own name
// (lib/site.ts: SITE_NAME, PRACTICE_NAME, LEGAL_NAME). package.json "build" runs this twice:
//   node scripts/check-practice-name.mjs           before the build: pages, components and data files, comments ignored
//   node scripts/check-practice-name.mjs --built   after the build: every prerendered page, everything a visitor sees
// Either run fails the build if the name comes back. Still allowed: the old domain thresholdhp.com (the dr.lars@ address
// until it moves, the forwarding host, the unsubscribe key string), Vercel's preview address for the threshold-website
// project, Tailwind's threshold-purple colour class, the
// IntersectionObserver `threshold` option, and the Sheet's real name, "Threshold guide signups", in alerts only Lars sees.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const built = process.argv.includes('--built')

function files(dir, test) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    if (name === '__tests__' || name === 'node_modules') return []
    if (statSync(p).isDirectory()) return files(p, test)
    return test(p) ? [p] : []
  })
}

// Drop block comments, JSX comments and line comments (but not the // in https://), so code notes can still say
// where copy came from (threshold-coaching-brain paths and the like).
const stripComments = (text) =>
  text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`\\])\/\/.*$/gm, '$1')

const allowed = (text) =>
  text
    .replace(/thresholdhp\.com/gi, '')
    // Vercel preview builds point share-card URLs at the project's own address (threshold-website-git-<branch>-….vercel.app).
    .replace(/threshold-website[\w-]*\.vercel\.app/gi, '')
    .replace(/threshold-purple/g, '')
    .replace(/Threshold guide signups/g, '')

const hits = []
if (built) {
  const dir = join(root, process.env.NEXT_DIST_DIR || '.next', 'server')
  if (!existsSync(dir)) {
    console.error(`No build output at ${relative(root, dir)}. Run next build first.`)
    process.exit(1)
  }
  for (const f of files(dir, (p) => /\.(html|rsc)$|\.(txt|xml)\.body$/.test(p))) {
    const text = allowed(readFileSync(f, 'utf8'))
    const m = text.match(/.{0,60}threshold.{0,60}/i)
    if (m) hits.push(`${relative(root, f)}: …${m[0]}…`)
  }
} else {
  for (const dir of ['app', 'components', 'lib']) {
    for (const f of files(join(root, dir), (p) => /\.(tsx?|mdx?|json|css)$/.test(p))) {
      const lines = allowed(stripComments(readFileSync(f, 'utf8'))).split('\n')
      lines.forEach((line, i) => {
        // Capitalised or all caps is the name; lowercase "threshold" stays legal in code (the observer option).
        if (/Threshold|THRESHOLD/.test(line) || /\bthreshold\b(?!\s*:)/.test(line.replace(/\{\s*threshold:/g, '')))
          hits.push(`${relative(root, f)}:${i + 1}: ${line.trim().slice(0, 140)}`)
      })
    }
  }
}

if (hits.length) {
  console.error(
    `The Threshold name is off the site (Lars, 2026-12-17). Take it out${built ? ' of these built pages' : ''}:\n${hits.join('\n')}`,
  )
  process.exit(1)
}
console.log(`Practice-name check passed${built ? ' (built pages)' : ''}.`)
