import { build } from 'esbuild'
import { mkdir, copyFile, readFile, writeFile, readdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, extname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const outdir = join(root, 'dist')
await mkdir(outdir, { recursive: true })

await build({
  entryPoints: [join(root, 'web/src/main.jsx')],
  bundle: true,
  minify: false,
  sourcemap: false,
  format: 'iife',
  target: ['chrome110'],
  outfile: join(outdir, 'app.js'),
  loader: { '.js': 'jsx' },
  define: {
    'process.env.NODE_ENV': '"production"',
    __UI_BUILD__: JSON.stringify(new Date().toISOString())
  },
  logLevel: 'info'
})

const html = await readFile(join(root, 'web/index.html'), 'utf8')
// 每次构建都换资源 URL：内嵌 iframe 的缓存再顽固也会拿新文件
const buildTag = Date.now().toString(36)
const stamped = html
  .replace('./styles.css', `./styles.css?v=${buildTag}`)
  .replace('./app.js', `./app.js?v=${buildTag}`)
await writeFile(join(outdir, 'index.html'), stamped, 'utf8')
await copyFile(join(root, 'web/src/styles.css'), join(outdir, 'styles.css'))

// ── BGM library index ────────────────────────────────────────────────────────
// Served statically so the picker keeps working even before the Host half is
// reloaded; the Host's /bgm/library route supersedes it once available.
const AUDIO_EXT = new Set(['.mp3', '.m4a', '.wav', '.aac', '.flac', '.ogg', '.opus'])
const LIB_DIRS = [
  { dir: join(root, 'assets', 'bgm'), source: 'builtin' },
  { dir: join(homedir(), 'Documents', 'DSH AI视频解说', 'bgm'), source: 'user' }
]

const items = []
for (const entry of LIB_DIRS) {
  if (!existsSync(entry.dir)) continue
  let dirents = []
  try {
    dirents = await readdir(entry.dir, { withFileTypes: true })
  } catch {
    continue
  }
  for (const dirent of dirents) {
    if (!dirent.isFile()) continue
    const ext = extname(dirent.name).toLowerCase()
    if (!AUDIO_EXT.has(ext)) continue
    const full = join(entry.dir, dirent.name)
    const info = await stat(full).catch(() => null)
    if (!info?.isFile()) continue
    items.push({
      name: basename(dirent.name, extname(dirent.name)),
      file: dirent.name,
      path: full,
      size: info.size,
      source: entry.source
    })
  }
}
items.sort((a, b) => a.file.localeCompare(b.file, 'zh-Hans-CN'))
await writeFile(
  join(outdir, 'bgm-library.json'),
  JSON.stringify({ dirs: LIB_DIRS.map((e) => e.dir), count: items.length, items }, null, 1),
  'utf8'
)

console.log(
  `built dist/app.js, dist/index.html, dist/styles.css, dist/bgm-library.json (${items.length} tracks)`
)
