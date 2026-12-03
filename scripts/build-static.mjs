// Static export for Cloudflare Pages (writes ./out).
//
// 1. Runs `next build` with STATIC_EXPORT=true (cross-platform, no shell env syntax).
// 2. Flattens segment prefetch files. On Windows, Next's export joins segment paths
//    with backslashes, so `__next.blog.$d$slug.__PAGE__.txt` is written as the folder
//    tree `__next.blog/$d$slug/__PAGE__.txt` and the client router's prefetch 404s.
//    On macOS/Linux there are no such folders and this step does nothing.
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'

const require = createRequire(import.meta.url)
const nextBin = require.resolve('next/dist/bin/next')

const result = spawnSync(process.execPath, [nextBin, 'build'], {
  stdio: 'inherit',
  env: { ...process.env, STATIC_EXPORT: 'true' },
})
if (result.status !== 0) process.exit(result.status ?? 1)

const listFiles = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name)
    return e.isDirectory() ? listFiles(p) : [p]
  })

let flattened = 0
const walk = dir => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const full = path.join(dir, entry.name)
    if (!entry.name.startsWith('__next.')) {
      walk(full)
      continue
    }
    for (const file of listFiles(full)) {
      const rel = path.relative(full, file).split(path.sep).join('.')
      fs.renameSync(file, path.join(dir, `${entry.name}.${rel}`))
      flattened++
    }
    fs.rmSync(full, { recursive: true, force: true })
  }
}

walk(path.join(process.cwd(), 'out'))
console.log(`build-static: flattened ${flattened} segment prefetch file(s)`)
