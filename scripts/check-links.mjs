#!/usr/bin/env node
/**
 * Link checker — run with:  npm run check:links
 *
 * Reads every external URL out of src/data/*.ts and tests it over the network,
 * then confirms the local files the site links to (resume, favicons) exist.
 * Exits with code 1 if any link is definitively broken, so it can gate CI.
 *
 * LinkedIn answers automated requests with HTTP 999 / 403 regardless of whether
 * the profile exists, so those are reported as "manual" rather than failures.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dataDir = join(root, 'src', 'data')

const urls = new Map() // url -> [files]
for (const file of readdirSync(dataDir).filter((f) => f.endsWith('.ts'))) {
  const text = readFileSync(join(dataDir, file), 'utf8')
  for (const m of text.matchAll(/https?:\/\/[^\s'"`)<>]+/g)) {
    const url = m[0].replace(/[.,;]+$/, '')
    urls.set(url, [...(urls.get(url) ?? []), file])
  }
}

const botWalls = /linkedin\.com/
const UA =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 link-check'

async function check(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        headers: { 'user-agent': UA, accept: 'text/html,*/*' },
        signal: AbortSignal.timeout(20000),
      })
      if (res.ok) return { state: 'ok', detail: `${res.status}${res.redirected ? ` → ${res.url}` : ''}` }
      if (method === 'GET') {
        if (botWalls.test(url) && [403, 429, 999].includes(res.status))
          return { state: 'manual', detail: `${res.status} (site blocks bots — open it in a browser)` }
        return { state: 'fail', detail: `HTTP ${res.status}` }
      }
    } catch (err) {
      if (method === 'GET') return { state: 'fail', detail: String(err?.cause?.code ?? err?.message ?? err) }
    }
  }
  return { state: 'fail', detail: 'unreachable' }
}

console.log(`Checking ${urls.size} external links…\n`)
const results = await Promise.all([...urls.keys()].map(async (u) => [u, await check(u)]))

let failed = 0
for (const [url, r] of results) {
  const icon = r.state === 'ok' ? '✔' : r.state === 'manual' ? '?' : '✘'
  if (r.state === 'fail') failed++
  console.log(`${icon} ${url}\n    ${r.detail}  (${[...new Set(urls.get(url))].join(', ')})`)
}

console.log('\nLocal files:')
for (const f of ['Shivam_Singh_Resume.pdf', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'og-image.png']) {
  const ok = existsSync(join(root, 'public', f))
  if (!ok) failed++
  console.log(`${ok ? '✔' : '✘'} public/${f}`)
}

console.log(failed ? `\n${failed} problem(s) found.` : '\nAll links look good.')
process.exit(failed ? 1 : 0)
