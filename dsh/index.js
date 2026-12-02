// dsh-ai-video-commentary — Host half.
//
// Responsibilities:
//   1. Serve the workbench SPA (dist/) under /api/ai-video/app/.
//   2. Project store under ~/Documents/DSH AI视频解说 (one folder per project).
//   3. Material scan (local video files) and ffprobe metadata + ffmpeg thumbnails.
//   4. Job runner: spawn pipeline/runner.py, stream its JSON progress lines,
//      expose status + artifacts to the SPA. Batch creates serial queues.
//   5. Local media streaming (tts/bgm previews, chosen images) with Range.
//   6. Native Windows folder/file pickers through powershell -Command.
//   7. Proxy the DSH local OpenAI-compatible gateway for model listing.
//
// Deliberately no Config schema: all user-facing settings live inside the SPA,
// which keeps the DSH settings page free of a second surface to keep in sync.

import { spawn } from 'node:child_process'
import { createReadStream, createWriteStream, existsSync, readFileSync } from 'node:fs'
import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises'
import { createHash, randomUUID } from 'node:crypto'
import { basename, delimiter, dirname, extname, isAbsolute, join, normalize, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'
import { diffScript, learnFromScriptEdits } from '../lib/script-review.js'
import { psQuote, resolvePickerStart } from '../lib/picker.js'
import {
  BAIDU_EXE, OUTPUT_DIR, SOURCE_DIR, STARMAP_URL, loadTasks, organizeTaskFiles, parseTaskText,
  pickNewVideos, saveTasks, taskProjectConfig
} from '../lib/tasks.js'

export const name = 'dsh-ai-video-commentary'
export const inject = ['webServer']

const PKG = dirname(dirname(fileURLToPath(import.meta.url)))
const DIST = join(PKG, 'dist')
const PREFIX = '/api/ai-video'

const DATA_ROOT = process.env.DSH_AI_VIDEO_ROOT
  ? resolve(process.env.DSH_AI_VIDEO_ROOT)
  : join(homedir(), 'Documents', 'DSH AI视频解说')
const MODEL_DIR = join(DATA_ROOT, '.models')
const LEARNING_FILE = join(DATA_ROOT, 'learning.json')
const TASKS_FILE = join(DATA_ROOT, 'tasks.json')
const THUMB_DIR = join(DATA_ROOT, '.thumbs')
const PREVIEW_DIR = join(DATA_ROOT, '.preview')
const EXTERNAL_BIN = join(process.env.LOCALAPPDATA ?? '', 'DSH-AIVideo', 'bin')

function resolveTool(envName, fileName) {
  if (process.env[envName]) return process.env[envName]
  for (const candidate of [join(EXTERNAL_BIN, fileName), join(PKG, 'bin', fileName)]) {
    if (existsSync(candidate)) return candidate
  }
  return fileName
}

const FFMPEG = resolveTool('DSH_AI_VIDEO_FFMPEG', 'ffmpeg.exe')
const FFPROBE = resolveTool('DSH_AI_VIDEO_FFPROBE', 'ffprobe.exe')
const VENV_PY = join(PKG, '.venv', 'Scripts', 'python.exe')
const PIPELINE_DEPS = join(PKG, '.pipeline-deps')

function resolvePython() {
  if (process.env.DSH_AI_VIDEO_PYTHON) return process.env.DSH_AI_VIDEO_PYTHON
  const candidates = [
    process.env.DSH_DESKTOP_OFFICE_RESOURCES
      ? join(process.env.DSH_DESKTOP_OFFICE_RESOURCES, 'office-runtime', 'primary-runtime', 'dependencies', 'python', 'python.exe')
      : '',
    join(dirname(process.execPath), 'resources', 'office-runtime', 'primary-runtime', 'dependencies', 'python', 'python.exe'),
    VENV_PY
  ].filter(Boolean)
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate
  }
  return 'python'
}

const PYTHON = resolvePython()
const GATEWAY_URL = process.env.DSH_AI_VIDEO_GATEWAY || 'http://127.0.0.1:8326/v1'

const PKG_VERSION = (() => {
  try {
    return JSON.parse(readFileSync(join(PKG, 'package.json'), 'utf8')).version || '0.0.0'
  } catch {
    return '0.0.0'
  }
})()

const LIMITS = { maxMaterials: 30, maxMinutes: 180 }
const DEFAULT_MAX_MATERIALS = LIMITS.maxMaterials

const VIDEO_EXT = new Set(['.mp4', '.mov', '.mkv', '.avi', '.wmv', '.flv', '.webm', '.m4v', '.ts', '.mts'])
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.ass': 'text/plain; charset=utf-8',
  '.srt': 'text/plain; charset=utf-8'
}

// /media is deliberately narrow: previews and locally picked images only.
const MEDIA_MIME = {
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.wav': 'audio/wav',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  // 视频：逐句核对「文案 ↔ 画面」时要能直接播原片
  '.mp4': 'video/mp4',
  '.m4v': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.mkv': 'video/x-matroska',
  '.avi': 'video/x-msvideo',
  '.flv': 'video/x-flv',
  '.ts': 'video/mp2t'
}

const MODEL_TIERS = [
  { id: 'flash', label: '性能极速', charsPerPoint: 600 },
  { id: 'plus', label: '全能旗舰', charsPerPoint: 300 },
  { id: 'pro', label: '深度推理', charsPerPoint: 150 },
  { id: 'vip', label: '旗舰推理', charsPerPoint: 100 }
]

const TEMPLATES = [
  {
    id: 'shortdrama',
    name: '短剧爆款',
    desc: '字号大、金色描边、节奏强，配紧张氛围铺底',
    subtitle: {
      burn: true,
      font: 'Microsoft YaHei',
      size: 'large',
      color: '#FFFFFF',
      outline: 4,
      outlineColor: '#F0A92C',
      position: 'bottom',
      maxChars: 14,
      bilingual: false
    },
    bgm: { mode: 'builtin', preset: 'tension', volume: 0.2 }
  },
  {
    id: 'movie',
    name: '影视大片',
    desc: '白字黑边、稳重克制，配温暖铺底',
    subtitle: {
      burn: true,
      font: 'Microsoft YaHei',
      size: 'medium',
      color: '#FFFFFF',
      outline: 3,
      outlineColor: '#000000',
      position: 'bottom',
      maxChars: 16,
      bilingual: false
    },
    bgm: { mode: 'builtin', preset: 'warm', volume: 0.16 }
  },
  {
    id: 'doc',
    name: '纪录片',
    desc: '白字细边、安静干净，不使用背景音乐',
    subtitle: {
      burn: true,
      font: 'Microsoft YaHei',
      size: 'small',
      color: '#FFFFFF',
      outline: 1,
      outlineColor: '#000000',
      position: 'bottom',
      maxChars: 20,
      bilingual: false
    },
    bgm: { mode: 'none', preset: 'warm', volume: 0 }
  },
  {
    id: 'knowledge',
    name: '科普',
    desc: '白字青描边、信息密度高，配轻律动铺底',
    subtitle: {
      burn: true,
      font: 'Microsoft YaHei',
      size: 'medium',
      color: '#FFFFFF',
      outline: 3,
      outlineColor: '#00E5FF',
      position: 'bottom',
      maxChars: 16,
      bilingual: false
    },
    bgm: { mode: 'builtin', preset: 'pulse', volume: 0.12 }
  },
  { id: 'none', name: '请选择模板', desc: '', subtitle: {}, bgm: {} }
]

const BGM_PRESETS = {
  tension: {
    input: 'sine=frequency=55:duration=8',
    filter: 'tremolo=f=4:d=0.6,lowpass=f=400,volume=0.5'
  },
  warm: {
    input: 'sine=frequency=196:duration=8',
    filter: 'lowpass=f=800,volume=0.35'
  },
  pulse: {
    input: 'anoisesrc=color=pink:duration=8',
    filter: 'lowpass=f=1200,tremolo=f=6:d=0.8,volume=0.4'
  }
}

// edge-tts is driven through an inline program so no .ps1/.py file has to be
// shipped; sys.argv[1..6] carry the parameters after `-c`.
const TTS_SCRIPT = [
  'import asyncio, sys',
  'import edge_tts',
  'text, voice, rate, pitch, volume, out = sys.argv[1:7]',
  'async def main():',
  '    communicate = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, volume=volume)',
  '    with open(out, "wb") as handle:',
  '        async for chunk in communicate.stream():',
  '            if chunk.get("type") == "audio":',
  '                handle.write(chunk["data"])',
  'asyncio.run(main())'
].join('\n')

const DEFAULT_TTS_TEXT = '这是一段试听，用来确认音色与语速。'

// ── small helpers ───────────────────────────────────────────────────────────

const jobs = new Map() // projectId -> { proc, state, closeWaiters }
const batchQueues = new Map() // batchId -> { ids, index, running, finished, error }

function sendJson(res, status, value) {
  const body = JSON.stringify(value)
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(body)
}

function sendText(res, status, text, type = 'text/plain; charset=utf-8') {
  res.statusCode = status
  res.setHeader('content-type', type)
  res.end(text)
}

function readBody(req, limit = 2 * 1024 * 1024) {
  return new Promise((resolvePromise, reject) => {
    let total = 0
    const chunks = []
    req.on('data', (chunk) => {
      total += chunk.length
      if (total > limit) {
        reject(new Error('body too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf8')
      if (!text) return resolvePromise({})
      try {
        resolvePromise(JSON.parse(text))
      } catch {
        reject(new Error('invalid json'))
      }
    })
    req.on('error', reject)
  })
}

function slug(value, fallback = '') {
  const cleaned = Array.from(
    String(value ?? '')
      .normalize('NFC')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}_-]+/gu, '-')
      .replace(/^-+|-+$/g, '')
  )
    .slice(0, 64)
    .join('')
    .replace(/-+$/g, '')
  return cleaned || fallback
}

function newProjectId(name) {
  const suffix = randomUUID()
  const prefix = Array.from(slug(name, 'project')).slice(0, 63 - suffix.length).join('')
  return `${prefix}-${suffix}`
}

const projectDir = (id) => join(DATA_ROOT, slug(id))

function containedPath(root, relative) {
  const absolute = resolve(root, normalize(relative).replace(/^([/\\])+/, ''))
  return absolute === root || absolute.startsWith(root + sep) ? absolute : null
}

function sha1(value) {
  return createHash('sha1').update(value).digest('hex')
}

// Query parsing that keeps backslashes and plus signs intact: fetch/UI clients
// encode paths with encodeURIComponent, where '+' is already %2B, so a literal
// '+' in the raw query must NOT be turned into a space (URLSearchParams would).
function queryValue(url, key) {
  const raw = String(url?.search ?? '')
  const text = raw.startsWith('?') ? raw.slice(1) : raw
  if (!text) return ''
  for (const part of text.split('&')) {
    if (!part) continue
    const index = part.indexOf('=')
    const name = index < 0 ? part : part.slice(0, index)
    if (name !== key) continue
    const value = index < 0 ? '' : part.slice(index + 1)
    try {
      return decodeURIComponent(value)
    } catch {
      return value
    }
  }
  return ''
}

// Absolute + NUL-free only. Traversal is neutralised by resolve(), and callers
// still stat() the result, so a missing file can never be served.
function absoluteExistingPath(raw) {
  const value = String(raw ?? '').trim()
  if (!value || value.includes('\u0000')) return null
  if (!isAbsolute(value)) return null
  return resolve(value)
}

function normalizePercent(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback
  const text = String(value).trim()
  if (/^[+-]?\d+(\.\d+)?%$/.test(text)) return text.startsWith('-') ? text : `+${text.replace(/^\+/, '')}`
  const number = Number(text)
  if (Number.isFinite(number)) return `${number < 0 ? '' : '+'}${number}%`
  return fallback
}

function normalizeHz(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback
  const text = String(value).trim()
  if (/^[+-]?\d+(\.\d+)?(Hz|hz)$/.test(text)) return text.startsWith('-') ? text : `+${text.replace(/^\+/, '')}`
  const number = Number(text)
  if (Number.isFinite(number)) return `${number < 0 ? '' : '+'}${number}Hz`
  return fallback
}

function modelTier(id) {
  const text = String(id ?? '').toLowerCase()
  if (text.includes('flash')) return 'flash'
  if (text.includes('vip')) return 'vip'
  if (text.includes('max')) return 'vip'
  if (text.includes('pro')) return 'pro'
  return 'plus'
}

function gatewayKey() {
  if (process.env.DSH_AI_VIDEO_GATEWAY_KEY) return process.env.DSH_AI_VIDEO_GATEWAY_KEY
  const candidates = [
    join(process.env.APPDATA ?? '', 'dsh-desktop', 'harness', 'openai-gateway', 'api-key'),
    join(process.env.DSH_HOME ?? '', 'openai-gateway', 'api-key')
  ]
  for (const file of candidates) {
    try {
      const key = readFileSync(file, 'utf8').trim()
      if (key) return key
    } catch {
      /* try next */
    }
  }
  return ''
}

function pipelineEnv() {
  return {
    ...process.env,
    PYTHONUNBUFFERED: '1',
    PYTHONIOENCODING: 'utf-8',
    PYTHONPATH: [PIPELINE_DEPS, process.env.PYTHONPATH].filter(Boolean).join(delimiter),
    DSH_AI_VIDEO_FFMPEG: FFMPEG,
    DSH_AI_VIDEO_FFPROBE: FFPROBE,
    DSH_AI_VIDEO_GATEWAY: GATEWAY_URL,
    DSH_AI_VIDEO_GATEWAY_KEY: gatewayKey(),
    DSH_AI_VIDEO_MODEL_DIR: MODEL_DIR,
    DSH_AI_VIDEO_LEARNING: LEARNING_FILE,
    HF_ENDPOINT: process.env.HF_ENDPOINT || 'https://hf-mirror.com',
    HF_HUB_DISABLE_SYMLINKS_WARNING: '1'
  }
}

function loadProject(id) {
  return readFile(join(projectDir(id), 'project.json'), 'utf8').then(JSON.parse)
}

async function saveProject(id, project) {
  const dir = projectDir(id)
  await mkdir(dir, { recursive: true })
  const temp = join(dir, `project-${randomUUID()}.tmp`)
  try {
    await writeFile(temp, JSON.stringify(project, null, 2), 'utf8')
    await rename(temp, join(dir, 'project.json'))
  } finally {
    await rm(temp, { force: true })
  }
}

const projectWrites = new Map()
function withProjectLock(id, operation) {
  const key = projectDir(id)
  const pending = (projectWrites.get(key) || Promise.resolve()).catch(() => {}).then(operation)
  projectWrites.set(key, pending)
  return pending.finally(() => {
    if (projectWrites.get(key) === pending) projectWrites.delete(key)
  })
}

function updateProject(id, edit) {
  return withProjectLock(id, async () => {
    const latest = await loadProject(id)
    edit(latest)
    latest.updatedAt = new Date().toISOString()
    await saveProject(id, latest)
    return latest
  })
}

async function listProjects() {
  await mkdir(DATA_ROOT, { recursive: true })
  const entries = await readdir(DATA_ROOT, { withFileTypes: true })
  const rows = []
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue
    try {
      const project = JSON.parse(await readFile(join(DATA_ROOT, entry.name, 'project.json'), 'utf8'))
      const job = jobs.get(project.id)
      const phase = job ? job.state.phase : (project.lastPhase ?? 'created')
      rows.push({
        id: project.id,
        name: project.name,
        createdAt: project.createdAt,
        updatedAt: project.updatedAt,
        materials: (project.materials ?? []).length,
        status: phase,
        phase,
        progress: job?.state.progress ?? 0,
        stage: job?.state.stage ?? null,
        artifacts: project.artifacts ?? []
      })
    } catch {
      /* not a project folder */
    }
  }
  rows.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))
  return rows
}

function pipeFile(req, res, file, info, type) {
  res.setHeader('content-type', type)
  res.setHeader('accept-ranges', 'bytes')
  const range = req.headers.range
  if (range && /^bytes=\d*-\d*$/.test(range)) {
    const [startText, endText] = range.slice(6).split('-')
    let start = startText ? Number(startText) : 0
    let end = endText ? Number(endText) : info.size - 1
    if (!Number.isFinite(start) || start < 0) start = 0
    if (!Number.isFinite(end) || end >= info.size) end = info.size - 1
    if (end < start) {
      res.statusCode = 416
      res.setHeader('content-range', `bytes */${info.size}`)
      res.end()
      return
    }
    res.statusCode = 206
    res.setHeader('content-range', `bytes ${start}-${end}/${info.size}`)
    res.setHeader('content-length', String(end - start + 1))
    createReadStream(file, { start, end }).pipe(res)
    return
  }
  res.statusCode = 200
  res.setHeader('content-length', String(info.size))
  createReadStream(file).pipe(res)
}

// ── ffprobe / ffmpeg / python runners ──────────────────────────────────────

function runProbeWith(file, tool) {
  return new Promise((resolvePromise, reject) => {
    const args = ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', file]
    const child = spawn(tool, args, { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true })
    let out = ''
    let err = ''
    child.stdout.on('data', (chunk) => (out += chunk))
    child.stderr.on('data', (chunk) => (err += chunk))
    child.on('error', reject)
    child.on('close', (code) => {
      if (code !== 0) return reject(new Error(err.trim() || `ffprobe exited ${code}`))
      try {
        const data = JSON.parse(out)
        const video = (data.streams ?? []).find((stream) => stream.codec_type === 'video')
        resolvePromise({
          duration: Number(data.format?.duration ?? video?.duration ?? 0),
          width: Number(video?.width ?? 0),
          height: Number(video?.height ?? 0),
          codec: video?.codec_name ?? '',
          hasAudio: (data.streams ?? []).some((stream) => stream.codec_type === 'audio')
        })
      } catch (error) {
        reject(error)
      }
    })
  })
}

function runProbe(file) {
  return runProbeWith(file, FFPROBE)
}

function runFfmpegCapture(args) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(FFMPEG, args, { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true })
    let out = ''
    let err = ''
    child.stdout.on('data', (chunk) => (out += chunk))
    child.stderr.on('data', (chunk) => (err += chunk))
    child.on('error', reject)
    child.on('close', (code) => (code === 0 ? resolvePromise(out) : reject(new Error(err.trim().slice(0, 400) || `ffmpeg exited ${code}`))))
  })
}

// Runs ffmpeg to completion with a hard deadline; resolves on exit 0 only.
function runFfmpeg(args, { timeoutMs = 30000 } = {}) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(FFMPEG, args, { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true })
    let err = ''
    let settled = false
    const finish = (error) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      if (error) reject(error)
      else resolvePromise()
    }
    const timer = setTimeout(() => {
      try {
        child.kill()
      } catch {
        /* already gone */
      }
      finish(new Error('ffmpeg 超时'))
    }, timeoutMs)
    child.stdout.on('data', () => {})
    child.stderr.on('data', (chunk) => {
      err += chunk
      if (err.length > 8000) err = err.slice(-8000)
    })
    child.on('error', (error) => finish(error))
    child.on('close', (code) => {
      if (code === 0) return finish(null)
      finish(new Error(err.trim().slice(-600) || `ffmpeg exited ${code}`))
    })
  })
}


// ── 六段式审核流（转录 → 校对 → 视觉片段 → 时间线 → 剧情 → 文案） ──────────
// 后端在 pipeline/review_flow.py：只用标准库 + ffmpeg + 本地 ASR + 本地网关，
// 不 import runner，避免把整条 pipeline 和 torch 拉进这个进程。
const REVIEW_SCRIPT = join(PKG, 'pipeline', 'review_flow.py')
const REVIEW_ROOT_FALLBACK = join(DATA_ROOT, 'review')
const REVIEW_ROOT_MARKER = join(PKG, '.review-root')

// 后端探测出「ffmpeg 能落盘」的目录后会写在 marker 里；这里跟着它走，
// 否则会出现：产物在 .review-runs、宿主却只认 Documents\review → /review-file 403 路径越界。
function reviewRootDir() {
  try {
    const marked = readFileSync(REVIEW_ROOT_MARKER, 'utf8').trim()
    if (marked && existsSync(marked)) return marked   // marker 可能是乱码路径，必须校验
  } catch { /* 还没探测过 */ }
  const fromEnv = String(process.env.DSH_AI_VIDEO_REVIEW_ROOT || '').trim()
  return fromEnv || REVIEW_ROOT_FALLBACK
}

// 历史不分家：run 可能落在任一可写根里，按实际存在的位置解析
function resolveRunRoot(runId) {
  const safe = String(runId || '').replace(/[^0-9A-Za-z_.-]/g, '')
  const candidates = [reviewRootDir(), join(PKG, '.review-runs'), REVIEW_ROOT_FALLBACK]
  for (const base of candidates) {
    if (!safe) break
    if (existsSync(join(base, safe, 'state.json')) || existsSync(join(base, safe))) return base
  }
  return reviewRootDir()
}

function reviewEnv() {
  const env = { ...pipelineEnv() }
  // 只有用户显式指定时才钉死根；否则让后端自己探测并写 marker
  const explicit = String(process.env.DSH_AI_VIDEO_REVIEW_ROOT || '').trim()
  if (explicit) env.DSH_AI_VIDEO_REVIEW_ROOT = explicit
  return env
}


// 审核流与项目绑定：素材、名字、风格都从 project.json 取，前端不需要再填视频/字幕
async function reviewProjectSpec(body) {
  const projectId = String(body.projectId || '').trim()
  if (!projectId) return { ...body }
  const project = await loadProject(projectId)
  const config = project.config || {}
  const styles = Array.isArray(body.styles) && body.styles.length
    ? body.styles
    : [config.copyStyle || config.writingStyle || ''].filter(Boolean)
  return {
    ...body,
    projectId,
    projectDir: projectDir(projectId),
    materials: (project.materials || []).map((item) => item.path).filter(Boolean),
    languageCode: body.languageCode || config.videoLanguage || config.sourceLang || 'zh',
    name: body.name || project.name,
    genre: body.genre || config.genre || '',
    wordCount: Number(body.wordCount || config.narrationWords || config.wordCount || 500),
    styles,
    style: '',
    copyModel: String(body.copyModel || '').trim(),
    technique: body.technique || config.writingStyle || '',
    vlm: body.vlm === undefined ? true : Boolean(body.vlm),
    useFacts: body.useFacts === undefined ? true : Boolean(body.useFacts),
    sceneThreshold: Number(body.sceneThreshold || 0.3)
  }
}

async function runReviewJson(action, spec, { timeoutMs = 180000 } = {}) {
  await mkdir(DATA_ROOT, { recursive: true })
  const specFile = join(DATA_ROOT, `.review-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`)
  await writeFile(specFile, JSON.stringify(spec || {}), 'utf8')
  try {
    const result = await runPython([REVIEW_SCRIPT, action, '--json', specFile], { timeoutMs, env: reviewEnv() })
    const lines = String(result.out || '').split(/\r?\n/).filter((line) => line.trim().startsWith('{'))
    let payload = null
    for (let index = lines.length - 1; index >= 0; index -= 1) {
      try { payload = JSON.parse(lines[index]); break } catch { /* 继续往上找 */ }
    }
    if (!payload) {
      return { ok: false, error: result.timeout ? '审核流命令超时' : '审核流没有返回 JSON', stderr: String(result.err || '').slice(-2000) }
    }
    return payload
  } finally {
    rm(specFile, { force: true }).catch(() => {})
  }
}


// 把「文案 ↔ 画面」对应表落到项目里，渲染端（runner）按它剪，不再重新匹配
async function writePinnedShots(runId, projectId, style) {
  if (!projectId) return null
  try {
    const map = await runReviewJson('copy-map', { runId, style: style || '' }, { timeoutMs: 180000 })
    if (!map || map.ok === false || !Array.isArray(map.rows) || !map.rows.length) return null
    const outDir = join(projectDir(projectId), 'output')
    await mkdir(outDir, { recursive: true })
    const file = join(outDir, 'pinned_shots.json')
    const rows = map.rows.map((row) => ({
      no: row.no, path: row.path, t: row.t, text: row.text,
      episode: row.episode, beat: row.beat, frameFrom: row.frameFrom
    }))
    await writeFile(file, JSON.stringify({ runId, style: map.style || style || '', rows }, null, 1), 'utf8')
    return file
  } catch (error) {
    console.error('[ai-video] pinned_shots 写入失败:', String(error?.message || error))
    return null
  }
}

function spawnReviewStage(runId, stage, params) {
  const specFile = join(DATA_ROOT, `.review-stage-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`)
  const spec = { action: 'stage', runId, stage, ...(params || {}) }
  return writeFile(specFile, JSON.stringify(spec), 'utf8').then(async () => {
    // stderr 落盘：进程为什么死，下次能直接看 traceback
    const logDir = join(reviewRootDir(), String(runId).replace(/[^0-9A-Za-z_.-]/g, ''))
    await mkdir(logDir, { recursive: true }).catch(() => {})
    const logPath = join(logDir, `stage-${stage}.log`)
    let stream = null
    try { stream = createWriteStream(logPath, { flags: 'a' }) } catch { stream = null }
    // 不要 detached：DETACHED_PROCESS 会让 python 没有控制台，它再启的 ffmpeg 会各自弹窗
    const child = spawn(PYTHON, [REVIEW_SCRIPT, 'stage', '--json', specFile], {
      env: reviewEnv(), windowsHide: true, detached: false,
      stdio: ['ignore', 'ignore', stream ? 'pipe' : 'ignore']
    })
    if (stream && child.stderr) {
      child.stderr.pipe(stream)
      child.on('close', () => { try { stream.end() } catch { /* noop */ } })
    }
    child.unref()
    return { ok: true, runId, stage, pid: child.pid, log: logPath }
  })
}


function spawnReviewAction(action, spec, tag) {
  const specFile = join(DATA_ROOT, `.review-${tag || action}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`)
  return writeFile(specFile, JSON.stringify(spec), 'utf8').then(async () => {
    let stream = null
    try {
      const logDir = join(reviewRootDir(), String(spec.runId || 'unknown').replace(/[^0-9A-Za-z_.-]/g, ''))
      await mkdir(logDir, { recursive: true })
      stream = createWriteStream(join(logDir, `stage-${tag || action}.log`), { flags: 'a' })
    } catch { stream = null }
    const child = spawn(PYTHON, [REVIEW_SCRIPT, action, '--json', specFile], {
      env: reviewEnv(), windowsHide: true, detached: false,
      stdio: ['ignore', 'ignore', stream ? 'pipe' : 'ignore']
    })
    if (stream && child.stderr) {
      child.stderr.pipe(stream)
      child.on('close', () => { try { stream.end() } catch { /* noop */ } })
    }
    child.unref()
    return { ok: true, action, pid: child.pid, spec: specFile }
  })
}

async function serveReviewFile(req, res, url) {
  const runId = String(url.searchParams.get('runId') || '')
  const raw = String(url.searchParams.get('path') || '')
  const safeRun = runId.replace(/[^0-9A-Za-z_.-]/g, '')
  const baseRoot = reviewRootDir()
  const root = join(baseRoot, safeRun)
  const file = raw && isAbsolute(raw) ? normalize(raw) : normalize(join(root, raw))
  // 允许的范围：本次 run 目录 或 整个审核根（绝对路径都落在这里）
  const inside = (parent) => {
    const rel = relative(normalize(parent), file)
    return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))
  }
  if (!inside(root) && !inside(baseRoot)) {
    return sendJson(res, 403, {
      ok: false,
      error: '路径越界',
      hint: `宿主只允许读 ${baseRoot} 以内的产物（当前请求 ${file}）`
    })
  }
  const info = await stat(file).catch(() => null)
  if (!info?.isFile()) return sendJson(res, 404, { ok: false, error: '产物不存在' })
  const ext = extname(file).toLowerCase()
  const type = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
                 '.mp4': 'video/mp4', '.json': 'application/json; charset=utf-8' }[ext]
    || 'text/plain; charset=utf-8'
  res.statusCode = 200
  res.setHeader('content-type', type)
  res.setHeader('cache-control', 'no-store')
  createReadStream(file).pipe(res)
}

function runPython(args, { timeoutMs = 60000, env = pipelineEnv(), input } = {}) {
  return new Promise((resolvePromise) => {
    const child = spawn(PYTHON, args, { stdio: [input === undefined ? 'ignore' : 'pipe', 'pipe', 'pipe'], env, windowsHide: true })
    if (child.stdin) {
      child.stdin.on('error', () => {}) // A child that exits early reports its error via stderr/close.
      child.stdin.end(JSON.stringify(input), 'utf8')
    }
    let out = ''
    let err = ''
    let settled = false
    const finish = (value) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolvePromise(value)
    }
    const timer = setTimeout(() => {
      try {
        child.kill()
      } catch {
        /* already gone */
      }
      finish({ ok: false, out, err: `${err}\n超时`, timeout: true })
    }, timeoutMs)
    child.stdout.on('data', (chunk) => (out += chunk.toString('utf8')))
    child.stderr.on('data', (chunk) => {
      err += chunk.toString('utf8')
      if (err.length > 8000) err = err.slice(-8000)
    })
    child.on('error', (error) => finish({ ok: false, out, err: String(error?.message ?? error) }))
    child.on('close', (code) => finish({ ok: code === 0, out, err, code }))
  })
}

// ── route handlers ─────────────────────────────────────────────────────────

async function serveApp(req, res) {
  const url = new URL(req.url ?? '/', 'http://localhost')
  let relative = url.pathname.slice((PREFIX + '/app').length)
  if (relative === '' || relative === '/') relative = '/index.html'
  const file = containedPath(DIST, decodeURIComponent(relative))
  if (!file) return sendText(res, 400, 'bad path')
  try {
    const info = await stat(file)
    if (!info.isFile()) throw new Error('not a file')
    res.statusCode = 200
    res.setHeader('content-type', MIME[extname(file).toLowerCase()] ?? 'application/octet-stream')
    res.setHeader('cache-control', 'no-store')
    createReadStream(file).pipe(res)
  } catch {
    sendText(res, 404, 'not found')
  }
}

async function collectVideoFiles(dir, recursive) {
  const files = []
  const entries = await readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    if (entry.isFile() && VIDEO_EXT.has(extname(entry.name).toLowerCase())) files.push(join(dir, entry.name))
  }
  // recursive means exactly one extra level, which is what the UI advertises.
  if (recursive) {
    for (const entry of entries) {
      if (!entry.isDirectory()) continue
      const child = join(dir, entry.name)
      const inner = await readdir(child, { withFileTypes: true }).catch(() => [])
      for (const item of inner) {
        if (item.isFile() && VIDEO_EXT.has(extname(item.name).toLowerCase())) files.push(join(child, item.name))
      }
    }
  }
  return files
}

async function scanMaterials(body) {
  const dir = String(body.dir ?? '').trim()
  if (!dir) throw new Error('缺少素材目录')
  const recursive = Boolean(body.recursive)
  const requested = Number(body.limit)
  const limit = Math.max(1, Math.min(200, Number.isFinite(requested) && requested > 0 ? Math.floor(requested) : DEFAULT_MAX_MATERIALS))

  const info = await stat(dir).catch(() => null)
  let files = []
  if (info?.isDirectory()) files = await collectVideoFiles(dir, recursive)
  else if (info?.isFile()) files = [dir]
  else throw new Error('素材目录不存在')

  files.sort((a, b) => basename(a).localeCompare(basename(b), 'zh-CN'))
  const total = files.length
  const selected = files.slice(0, limit)

  const materials = []
  for (const file of selected) {
    const fileInfo = await stat(file).catch(() => null)
    if (!fileInfo?.isFile()) continue
    let probe
    try {
      probe = await runProbe(file)
    } catch {
      continue
    }
    materials.push({
      path: file,
      name: basename(file),
      size: fileInfo.size,
      duration: probe.duration,
      width: probe.width,
      height: probe.height,
      codec: probe.codec,
      hasAudio: probe.hasAudio,
      thumb: `${PREFIX}/thumb?path=${encodeURIComponent(file)}&t=0.5`
    })
  }

  return {
    dir,
    recursive,
    limit,
    total,
    truncated: total > limit,
    materials,
    totalDuration: materials.reduce((sum, item) => sum + (Number(item.duration) || 0), 0)
  }
}

async function serveThumb(req, res, url) {
  const target = absoluteExistingPath(queryValue(url, 'path'))
  if (!target) return sendJson(res, 404, { error: '缺少或非法的素材路径' })
  const info = await stat(target).catch(() => null)
  if (!info?.isFile()) return sendJson(res, 404, { error: '素材不存在' })

  const requestedTime = Number(queryValue(url, 't'))
  const time = Number.isFinite(requestedTime) && requestedTime >= 0 ? Math.min(requestedTime, 3600) : 0.5
  const cacheName = `${sha1(`${target}\u0000${info.mtimeMs}\u0000${info.size}\u0000${time}`)}.jpg`
  const cached = join(THUMB_DIR, cacheName)

  await mkdir(THUMB_DIR, { recursive: true }).catch(() => {})
  let cachedInfo = existsSync(cached) ? await stat(cached).catch(() => null) : null
  if (!cachedInfo || !cachedInfo.isFile() || cachedInfo.size < 100) {
    try {
      await runFfmpeg(['-y', '-ss', String(time), '-i', target, '-frames:v', '1', '-vf', 'scale=320:-2', '-q:v', '5', cached], { timeoutMs: 30000 })
    } catch {
      /* handled below: a failed frame is a 404, never a 500 */
    }
    cachedInfo = await stat(cached).catch(() => null)
  }
  if (!cachedInfo || !cachedInfo.isFile() || cachedInfo.size < 100) {
    return sendJson(res, 404, { error: '缩略图生成失败' })
  }

  res.statusCode = 200
  res.setHeader('content-type', 'image/jpeg')
  res.setHeader('cache-control', 'public, max-age=3600')
  res.setHeader('content-length', String(cachedInfo.size))
  createReadStream(cached).pipe(res)
}

async function serveMedia(req, res, url) {
  const target = absoluteExistingPath(queryValue(url, 'path'))
  if (!target) return sendJson(res, 403, { error: '缺少或非法的媒体路径' })
  const type = MEDIA_MIME[extname(target).toLowerCase()]
  if (!type) return sendJson(res, 403, { error: '不支持的媒体类型' })
  const info = await stat(target).catch(() => null)
  if (!info?.isFile()) return sendJson(res, 404, { error: '媒体文件不存在' })
  pipeFile(req, res, target, info, type)
}

function runPowerShell(script, timeoutMs) {
  return new Promise((resolvePromise) => {
    const child = spawn('powershell.exe', ['-NoProfile', '-STA', '-Command', script], {
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true
    })
    let out = ''
    let err = ''
    let settled = false
    const finish = (value) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolvePromise(value)
    }
    const timer = setTimeout(() => {
      try {
        child.kill()
      } catch {
        /* already gone */
      }
      finish({ ok: false, out: '', err: 'timeout' })
    }, timeoutMs)
    child.stdout.on('data', (chunk) => (out += chunk.toString('utf8')))
    child.stderr.on('data', (chunk) => (err += chunk.toString('utf8')))
    child.on('error', (error) => finish({ ok: false, out: '', err: String(error?.message ?? error) }))
    child.on('close', (code) => finish({ ok: code === 0, out, err }))
  })
}

function pickerLines(out) {
  return String(out ?? '')
    .replace(/\uFEFF/g, '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

async function chooseFolder(body) {
  // Start at 原片 unless the caller has a better idea; the dialog is the entry
  // point for "which drama do I commentate today", so it must never open on
  // the last folder the user happened to visit.
  const start = resolvePickerStart({
    initial: body?.initial,
    defaultDir: body?.defaultDir,
    fallback: SOURCE_DIR
  })
  const description = String(body?.description ?? '').trim().slice(0, 80) || '选择文件夹'
  const script = [
    'Add-Type -AssemblyName System.Windows.Forms;',
    '$d=New-Object System.Windows.Forms.FolderBrowserDialog;',
    "$d.Description='" + psQuote(description) + "';",
    '$d.ShowNewFolderButton=$true;',
    start ? `$d.SelectedPath='${psQuote(start)}';` : '',
    "if($d.ShowDialog() -eq 'OK'){[Console]::OutputEncoding=[Text.Encoding]::UTF8; Write-Output $d.SelectedPath}"
  ]
    .filter(Boolean)
    .join(' ')
  const result = await runPowerShell(script, 300000)
  const lines = pickerLines(result.out)
  return {
    path: result.ok && lines.length ? lines[lines.length - 1] : '',
    start
  }
}

const FILE_FILTER = '视频文件|*.mp4;*.mov;*.mkv;*.avi;*.wmv;*.flv;*.webm;*.m4v;*.ts;*.mts|所有文件|*.*'

async function chooseFiles(body, multiple) {
  const start = resolvePickerStart({
    initial: body?.initial,
    defaultDir: body?.defaultDir,
    fallback: body?.fallback === null ? '' : SOURCE_DIR,
    asFile: true
  })
  const title = String(body?.title ?? '').trim().slice(0, 80) || (multiple ? '选择素材视频' : '选择文件')
  const script = [
    'Add-Type -AssemblyName System.Windows.Forms;',
    '$d=New-Object System.Windows.Forms.OpenFileDialog;',
    `$d.Multiselect=${multiple ? '$true' : '$false'};`,
    `$d.Filter='${FILE_FILTER}';`,
    "$d.Title='" + psQuote(title) + "';",
    start ? `$d.InitialDirectory='${psQuote(start)}';` : '',
    "if($d.ShowDialog() -eq 'OK'){[Console]::OutputEncoding=[Text.Encoding]::UTF8; $d.FileNames | ForEach-Object { Write-Output $_ }}"
  ]
    .filter(Boolean)
    .join(' ')
  const result = await runPowerShell(script, multiple ? 600000 : 300000)
  const lines = pickerLines(result.out)
  if (multiple) return { paths: result.ok ? lines : [], start }
  return { path: result.ok && lines.length ? lines[0] : '', start }
}

async function ttsPreview(body) {
  const text = String(body?.text ?? '').trim() || DEFAULT_TTS_TEXT
  const voice = String(body?.voice ?? '').trim() || 'zh-CN-XiaoxiaoNeural'
  const rate = normalizePercent(body?.rate, '+0%')
  const pitch = normalizeHz(body?.pitch, '+0Hz')
  const volume = normalizePercent(body?.volume, '+0%')

  const hash = sha1([text, voice, rate, pitch, volume].join('\u0000'))
  const file = join(PREVIEW_DIR, `tts-${hash}.mp3`)
  await mkdir(PREVIEW_DIR, { recursive: true })

  const existing = existsSync(file) ? await stat(file).catch(() => null) : null
  if (!existing || !existing.isFile() || existing.size < 512) {
    const result = await runPython(['-c', TTS_SCRIPT, text, voice, rate, pitch, volume, file], { timeoutMs: 60000 })
    const fresh = await stat(file).catch(() => null)
    if (!result.ok || !fresh || fresh.size < 512) {
      throw new Error((result.err || 'edge-tts 合成失败').trim().slice(-600))
    }
  }

  return {
    url: `${PREFIX}/media?path=${encodeURIComponent(file)}`,
    voice,
    rate,
    pitch,
    volume,
    text
  }
}

async function bgmLibrary() {
  const dirs = [join(PKG, 'assets', 'bgm'), join(DATA_ROOT, 'bgm')]
  const items = []
  for (const dir of dirs) {
    if (!existsSync(dir)) continue
    let entries = []
    try {
      entries = await readdir(dir, { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      if (!entry.isFile()) continue
      const ext = extname(entry.name).toLowerCase()
      if (!['.mp3', '.m4a', '.wav', '.aac', '.flac', '.ogg', '.opus'].includes(ext)) continue
      const full = join(dir, entry.name)
      const info = await stat(full).catch(() => null)
      if (!info?.isFile()) continue
      items.push({
        name: basename(entry.name, ext),
        file: entry.name,
        path: full,
        size: info.size,
        source: dir.startsWith(join(PKG, 'assets')) ? 'builtin' : 'user',
        url: `${PREFIX}/media?path=${encodeURIComponent(full)}`
      })
    }
  }
  items.sort((a, b) => a.file.localeCompare(b.file, 'zh-Hans-CN'))
  return { dirs, count: items.length, items }
}

async function bgmPreview(body) {
  const preset = String(body?.preset ?? 'tension').trim().toLowerCase() || 'tension'
  const spec = BGM_PRESETS[preset]
  if (!spec) throw new Error(`未知的 BGM 预设: ${preset}`)

  const requestedSeconds = Number(body?.seconds)
  const seconds = Math.max(2, Math.min(30, Number.isFinite(requestedSeconds) && requestedSeconds > 0 ? requestedSeconds : 8))
  const requestedGain = Number(body?.volume)
  const filter = Number.isFinite(requestedGain)
    ? `${spec.filter},volume=${Math.max(0, Math.min(2, requestedGain)).toFixed(2)}`
    : spec.filter
  const input = spec.input.replace(/duration=\d+(\.\d+)?/, `duration=${seconds}`)

  const hash = sha1([preset, input, filter, seconds].join('\u0000'))
  const file = join(PREVIEW_DIR, `bgm-${hash}.m4a`)
  await mkdir(PREVIEW_DIR, { recursive: true })

  const existing = existsSync(file) ? await stat(file).catch(() => null) : null
  if (!existing || !existing.isFile() || existing.size < 512) {
    try {
      await runFfmpeg(
        ['-y', '-f', 'lavfi', '-i', input, '-t', String(seconds), '-af', filter, '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', file],
        { timeoutMs: 30000 }
      )
    } catch (error) {
      return { error: String(error?.message ?? error) }
    }
    const fresh = await stat(file).catch(() => null)
    if (!fresh || !fresh.isFile() || fresh.size < 512) return { error: 'BGM 合成失败' }
  }

  return { url: `${PREFIX}/media?path=${encodeURIComponent(file)}`, preset, seconds }
}

// ── job runner ─────────────────────────────────────────────────────────────

function startJob(project, mode) {
  const id = project.id
  const state = {
    phase: 'starting',
    progress: 0,
    stage: null,
    message: '启动管线',
    log: [],
    startedAt: new Date().toISOString(),
    endedAt: null,
    error: null,
    artifacts: project.artifacts ?? []
  }
  const record = { proc: null, state, closeWaiters: [] }
  jobs.set(id, record)

  const env = {
    ...pipelineEnv(),
    DSH_AI_VIDEO_MODE: mode
  }

  const child = spawn(PYTHON, [join(PKG, 'pipeline', 'runner.py'), '--project', projectDir(id)], {
    cwd: join(PKG, 'pipeline'),
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true
  })
  record.proc = child

  const onLine = (line) => {
    const text = line.trim()
    if (!text) return
    state.log.push(text)
    if (state.log.length > 400) state.log.splice(0, state.log.length - 400)
    try {
      const event = JSON.parse(text)
      if (event.phase) state.phase = event.phase
      if (event.stage) state.stage = event.stage
      if (Number.isFinite(event.progress)) state.progress = Math.max(0, Math.min(100, event.progress))
      if (event.message) state.message = event.message
      if (Array.isArray(event.artifacts)) state.artifacts = event.artifacts
    } catch {
      state.message = text.slice(0, 200)
    }
  }
  let buffer = ''
  child.stdout.on('data', (chunk) => {
    buffer += chunk.toString('utf8')
    let index
    while ((index = buffer.indexOf('\n')) >= 0) {
      onLine(buffer.slice(0, index))
      buffer = buffer.slice(index + 1)
    }
  })
  let stderr = ''
  child.stderr.on('data', (chunk) => {
    stderr += chunk.toString('utf8')
    if (stderr.length > 8000) stderr = stderr.slice(-8000)
  })
  child.on('close', (code) => {
    state.endedAt = new Date().toISOString()
    state.proc = null
    // `record.proc` must be cleared too; otherwise any later /run for the same
    // project is refused with 409 forever (the ChildProcess object stays truthy).
    record.proc = null
    if (code === 0) {
      // The pipeline itself emits the terminal `plan` phase for plan / script_only
      // runs. Do not overwrite it with `done`, otherwise the UI cannot tell
      // "only a script was produced" from "a finished video exists".
      if (!['plan', 'review'].includes(state.phase)) {
        state.phase = 'done'
        state.progress = 100
        state.message = '完成'
      }
    } else {
      state.phase = 'failed'
      state.error = (stderr.trim() || `pipeline exited ${code}`).slice(-2000)
      state.message = '管线失败'
    }
    state.stage = state.phase
    state.log.push(JSON.stringify({ phase: state.phase, progress: state.progress, message: state.message }))
    if (jobs.get(id) === record) {
      updateProject(id, (latest) => {
        latest.lastPhase = state.phase
        latest.artifacts = state.artifacts
      }).catch((error) => ctxLogger.warn?.('保存任务状态失败', error.message))
    }
    const waiters = record.closeWaiters.splice(0, record.closeWaiters.length)
    for (const waiter of waiters) {
      try {
        waiter()
      } catch {
        /* a broken waiter must not break the job record */
      }
    }
  })
  return { jobId: id, state }
}

function waitJobClose(id) {
  return new Promise((resolveDone) => {
    const record = jobs.get(id)
    if (!record || !record.proc) return resolveDone()
    record.closeWaiters.push(resolveDone)
  })
}

// Serial queue: the next project's pipeline only starts after the previous
// child process emitted 'close'.
async function runBatchQueue(batchId, mode) {
  const queue = batchQueues.get(batchId)
  if (!queue) return
  for (const id of [...queue.ids]) {
    const project = await loadProject(id).catch(() => null)
    if (!project) {
      queue.index += 1
      continue
    }
    queue.running = id
    try {
      startJob(project, mode)
    } catch (error) {
      queue.error = String(error?.message ?? error)
    }
    queue.index += 1
    await waitJobClose(id)
    queue.running = null
  }
  queue.finished = true
  queue.finishedAt = new Date().toISOString()
}

async function createBatch(body) {
  const baseName = String(body.name ?? '未命名项目').slice(0, 60) || '未命名项目'
  const requested = Number(body.count)
  const count = Math.max(1, Math.min(10, Number.isFinite(requested) ? Math.floor(requested) : 1))
  const config = body.config && typeof body.config === 'object' ? body.config : {}
  const materials = Array.isArray(body.materials) ? body.materials : []
  const mode = body.mode === 'plan' ? 'plan' : 'full'
  const stamp = Date.now().toString(36)

  const batchId = `batch-${stamp}-${randomUUID().slice(0, 8)}`
  const projects = []
  for (let index = 1; index <= count; index += 1) {
    const name = `${baseName}（${index}）`
    const id = newProjectId(name)
    const now = new Date().toISOString()
    const project = {
      id,
      name,
      createdAt: now,
      updatedAt: now,
      lastPhase: 'created',
      batchId,
      config: JSON.parse(JSON.stringify(config)),
      materials: JSON.parse(JSON.stringify(materials)),
      artifacts: []
    }
    await saveProject(id, project)
    projects.push({ id, name })
  }

  batchQueues.set(batchId, {
    ids: projects.map((item) => item.id),
    index: 0,
    running: null,
    finished: false,
    error: null,
    mode,
    createdAt: new Date().toISOString()
  })
  void runBatchQueue(batchId, mode).catch((error) => {
    const queue = batchQueues.get(batchId)
    if (queue) {
      queue.error = String(error?.message ?? error)
      queue.finished = true
    }
  })

  return { projects, jobIds: projects.map((item) => item.id), batchId }
}

// ── 星图任务：下载（调本机百度网盘）/ 导入原片 / 自动开解说 ──────────────────

function openWithShell(target) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn('cmd.exe', ['/c', 'start', '', target], { windowsHide: true, detached: true })
    child.on('error', reject)
    child.on('close', (code) => (code === 0 ? resolvePromise(true) : reject(new Error(`start exited ${code}`))))
  })
}

async function downloadTask(task) {
  if (!task.shareUrl) throw new Error('任务没有网盘链接')
  if (!existsSync(BAIDU_EXE)) throw new Error(`找不到百度网盘客户端：${BAIDU_EXE}`)
  const url = task.shareUrl
  // 1) 先把链接复制到剪贴板（客户端「新建链接任务」可直接 Ctrl+V）
  const clip = spawn('cmd.exe', ['/c', `echo ${url.replace(/[&|<>^]/g, ' ')}| clip`], { windowsHide: true })
  await new Promise((resolvePromise) => clip.on('close', resolvePromise))
  // 2) 唤起客户端：已在跑时它通常不带参数，所以再开一次尝试
  spawn(BAIDU_EXE, [url], { windowsHide: false, detached: true }).unref()
  // 3) 兜底：浏览器打开分享页，点「下载」会拉起客户端保存框（最稳的路径）
  spawn('cmd.exe', ['/c', 'start', '', url], { windowsHide: true, detached: true }).unref()
  return {
    launched: true,
    client: BAIDU_EXE,
    url,
    targetDir: SOURCE_DIR,
    hint: '浏览器已打开分享页：点「下载」→ 客户端弹出保存框，选到「原片」目录即可；链接也已复制到剪贴板'
  }
}

async function importTask(task, quietMs = 0, usedCovers = [], windowEnd = 0) {
  const organized = await organizeTaskFiles(task, quietMs, usedCovers, windowEnd)
  if (!organized.videos.length) {
    throw new Error(`原片目录还没有下载完成的视频：${SOURCE_DIR}`)
  }
  const materials = []
  for (const path of organized.videos.slice(0, 40)) {
    const info = await runProbe(path).catch(() => null)
    materials.push({
      path,
      name: path.split(/[\\/]/).pop() || '',
      size: info?.size ?? 0,
      duration: info?.duration ?? 0,
      width: info?.width ?? 0,
      height: info?.height ?? 0,
      codec: info?.codec ?? ''
    })
  }
  const now = new Date().toISOString()
  const id = newProjectId(task.title || '星图任务')
  const project = {
    id,
    name: String(task.title || '星图任务').slice(0, 60),
    createdAt: now,
    updatedAt: now,
    lastPhase: 'created',
    config: { ...taskProjectConfig(), coverPoster: organized.cover || '' },
    materials,
    artifacts: []
  }
  await saveProject(id, project)
  task.projectId = id
  task.status = 'running'
  task.importedAt = now
  task.folder = organized.folder
  task.cover = organized.cover || ''
  // patched: 导入后不自动出脚本，等用户在工作台手动开
  return {
    projectId: id,
    materials: materials.length,
    folder: organized.folder,
    cover: organized.cover || ''
  }
}

function windowEndFor(tasks, task) {
  const sorted = [...tasks].sort((a, b) => Date.parse(a.createdAt || 0) - Date.parse(b.createdAt || 0))
  const index = sorted.findIndex((item) => item.id === task.id)
  const next = index >= 0 ? sorted[index + 1] : null
  return next ? Date.parse(next.createdAt || 0) : 0
}

async function autoImportTasks() {
  const tasks = await loadTasks(TASKS_FILE)
  let touched = false
  for (const task of tasks) {
    if (task.status !== 'downloading') continue
    try {
      const used = tasks.map((item) => item.cover).filter(Boolean)
      const result = await importTask(task, 15000, used, windowEndFor(tasks, task))
      touched = true
      task.status = 'review'
      task.note = `已自动建项目：${result.projectId}（${result.materials} 个素材，封面${result.cover ? '已归档' : '未匹配'}）`
    } catch {
      // 还没下完就跳过，等下一轮
    }
  }
  if (touched) await saveTasks(TASKS_FILE, tasks)
  return touched
}

setInterval(() => { void autoImportTasks().catch(() => {}) }, 45000).unref()

// ── dispatcher ─────────────────────────────────────────────────────────────

async function handleApi(req, res) {
  const url = new URL(req.url ?? '/', 'http://localhost')
  const path = url.pathname
  const method = req.method ?? 'GET'

  try {
    if (path === `${PREFIX}/health`) {
      return sendJson(res, 200, {
        ok: true,
        name,
        dataRoot: DATA_ROOT,
        python: PYTHON,
        ffmpeg: FFMPEG,
        gateway: GATEWAY_URL,
        version: PKG_VERSION
      })
    }

    if (path === `${PREFIX}/app` || path.startsWith(`${PREFIX}/app/`)) {
      return serveApp(req, res)
    }

    if (path === `${PREFIX}/state`) {
      return sendJson(res, 200, {
        dataRoot: DATA_ROOT,
        python: PYTHON,
        ffmpeg: FFMPEG,
        ffprobe: FFPROBE,
        gateway: GATEWAY_URL,
        ffmpegReady: existsSync(FFMPEG),
        pythonReady: existsSync(PYTHON) || PYTHON === 'python',
        sourceDir: SOURCE_DIR,
        outputDir: OUTPUT_DIR,
        version: PKG_VERSION,
        limits: { ...LIMITS }
      })
    }

    if (path === `${PREFIX}/templates`) {
      return sendJson(res, 200, { templates: TEMPLATES })
    }

    if (path === `${PREFIX}/models`) {
      // The gateway may be down in dev; the UI must keep rendering, so a failed
      // listing degrades to an empty array instead of a 500.
      let models = []
      let gatewayError = null
      try {
        const key = gatewayKey()
        const response = await fetch(`${GATEWAY_URL}/models`, {
          headers: key ? { authorization: `Bearer ${key}` } : {},
          signal: AbortSignal.timeout(5000)
        })
        const data = await response.json()
        models = (data?.data ?? []).map((item) => ({
          ...item,
          name: item?.name || item?.id || '',
          tier: modelTier(item?.id)
        }))
      } catch (error) {
        gatewayError = String(error?.message ?? error)
      }
      const payload = { models, tiers: MODEL_TIERS }
      if (gatewayError) payload.gatewayError = gatewayError
      return sendJson(res, 200, payload)
    }

    if (path === `${PREFIX}/scan` && method === 'POST') {
      const body = await readBody(req)
      // 兜底：没传目录但给了项目 → 用项目的素材目录 / 已存素材的父目录
      let dir = String(body.dir || '').trim()
      if (!dir && body.projectId) {
        const project = await loadProject(slug(String(body.projectId))).catch(() => null)
        const config = project?.config || {}
        dir = String(config.sourceDir || '').trim()
        if (!dir) {
          const first = (project?.materials || [])[0]
          if (first?.path) dir = dirname(String(first.path))
        }
      }
      if (!dir) {
        return sendJson(res, 400, {
          ok: false,
          error: '缺少素材目录',
          hint: '这个任务里没有解析出原片目录，请先点「选择文件夹」指定一部剧的文件夹（里面放第1集.mp4 这样的文件）'
        })
      }
      try {
        return sendJson(res, 200, await scanMaterials({ ...body, dir }))
      } catch (error) {
        return sendJson(res, 400, { ok: false, error: String(error?.message ?? error), dir })
      }
    }

    if (path === `${PREFIX}/thumb`) {
      return serveThumb(req, res, url)
    }

    if (path === `${PREFIX}/media`) {
      return serveMedia(req, res, url)
    }

    // ── 审核流 ────────────────────────────────────────────────────────────



    // ── 纯原片高光剪辑 ───────────────────────────────────────────────────
    if (path === `${PREFIX}/review-file` && method === 'GET') { /* 见下方统一处理 */ }
    if (path.endsWith('/highlight') && path.startsWith(`${PREFIX}/review/`) && method === 'POST') {
      const runId = path.slice(`${PREFIX}/review/`.length, -'/highlight'.length)
      const body = await readBody(req)
      const code = [
        'import json, sys, pathlib',
        'sys.path.insert(0, ' + JSON.stringify(join(PKG, 'pipeline')) + ')',
        'import review_flow as rf',
        'import highlight',
        'req = json.loads(sys.stdin.read())',
        'run_id = req["runId"]',
        'run = rf.run_dir(run_id, create=False)',
        'state = rf.load_state(run_id)',
        'story = json.loads((run / "03-assets.json").read_text(encoding="utf-8"))',
        'rows = highlight.plan(story, state["materials"], state.get("episodeOffsets") or [],',
        '                      target_seconds=float(req.get("target") or 60))',
        '(run / "06-highlight-plan.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8")',
        'info = highlight.render(rows, run / "highlight", bgm=str(req.get("bgm") or ""),',
        '                        bgm_gain_db=float(req.get("bgmGainDb") if req.get("bgmGainDb") is not None else -26))',
        'print(json.dumps({"ok": True, **info, "plan": len(rows)}, ensure_ascii=False))'
      ].join('\n')
      const result = await runPython(['-c', code], { timeoutMs: 900000, input: { ...body, runId } })
      let payload = null
      try { payload = JSON.parse((result.out || '').trim().split('\n').pop()) } catch { payload = null }
      if (!payload) {
        return sendJson(res, 500, { ok: false, error: String(result.err || '高光剪辑失败').slice(-600) })
      }
      return sendJson(res, 200, payload)
    }

    // ── 原片混剪（纯原声、无解说，整片提速） ──────────────────────────────
    if (path === `${PREFIX}/recut` && method === 'POST') {
      const body = await readBody(req)
      const dir = absoluteExistingPath(body.dir)
      if (!dir || !existsSync(dir)) {
        return sendJson(res, 400, { ok: false, error: '请先选一部剧的原片文件夹' })
      }
      const target = Math.min(900, Math.max(30, Number(body.target) || 210))
      const speed = Math.min(2, Math.max(1, Number(body.speed) || 1.12))
      const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12)
      const outDir = join(DATA_ROOT, 'recut', `${stamp}-${randomUUID()}`)
      await mkdir(outDir, { recursive: true })
      const outFile = join(outDir, `原片混剪-${stamp}.mp4`)
      const specFile = join(outDir, 'spec.json')
      await writeFile(specFile, JSON.stringify({
        dir,
        out: outFile,
        work: join(outDir, 'work'),
        target,
        speed,
        segMin: Math.min(20, Math.max(2, Number(body.segMin) || 5)),
        segMax: Math.min(40, Math.max(4, Number(body.segMax) || 14)),
        mode: String(body.mode || 'even'),
        runDir: String(body.runDir || ''),
        bgm: String(body.bgm || ''),
        bgmGainDb: Number(body.bgmGainDb ?? -26)
      }), 'utf8')
      const code = [
        'import json, sys',
        'sys.path.insert(0, ' + JSON.stringify(join(PKG, 'pipeline')) + ')',
        'import recut',
        'spec = json.loads(open(sys.argv[1], encoding="utf-8").read())',
        'info = recut.build(spec["dir"], spec["out"], spec["work"],',
        '                   target_seconds=float(spec["target"]), speed=float(spec["speed"]),',
        '                   seg_min=float(spec["segMin"]), seg_max=float(spec["segMax"]),',
        '                   mode=spec.get("mode") or "even", run_dir=spec.get("runDir") or "",',
        '                   bgm=spec.get("bgm") or "", bgm_gain_db=float(spec.get("bgmGainDb") or -26))',
        'print(json.dumps(info, ensure_ascii=False))'
      ].join('\n')
      const result = await runPython(['-c', code, specFile], { timeoutMs: 1800000 })
      let payload = null
      try { payload = JSON.parse((result.out || '').trim().split('\n').pop()) } catch { payload = null }
      if (!payload?.ok) {
        return sendJson(res, 500, { ok: false, error: String(result.err || '原片混剪失败').slice(-600) })
      }
      return sendJson(res, 200, {
        ...payload,
        url: `${PREFIX}/media?path=${encodeURIComponent(payload.file)}`
      })
    }

    // ── 本地 ASR 服务状态 ─────────────────────────────────────────────────
    if (path === `${PREFIX}/asr/status` && method === 'GET') {
      const code = [
        'import json, sys',
        'sys.path.insert(0, ' + JSON.stringify(join(PKG, 'pipeline')) + ')',
        'import review_flow as rf',
        'ok = rf._asr_health()',
        'print(json.dumps({"ok": ok, "url": rf.ASR_URL}, ensure_ascii=False))'
      ].join('\n')
      const result = await runPython(['-c', code], { timeoutMs: 20000 })
      let payload = { ok: false, url: 'http://127.0.0.1:7860' }
      try { payload = JSON.parse((result.out || '').trim().split('\n').pop()) } catch { /* keep */ }
      return sendJson(res, 200, payload)
    }

    if (path === `${PREFIX}/asr/start` && method === 'POST') {
      const code = [
        'import json, sys',
        'sys.path.insert(0, ' + JSON.stringify(join(PKG, 'pipeline')) + ')',
        'import review_flow as rf',
        'ok, why = rf._ensure_asr_service()',
        'print(json.dumps({"ok": ok, "why": why}, ensure_ascii=False))'
      ].join('\n')
      const result = await runPython(['-c', code], { timeoutMs: 90000 })
      let payload = { ok: false, why: '启动失败' }
      try { payload = JSON.parse((result.out || '').trim().split('\n').pop()) } catch { /* keep */ }
      return sendJson(res, payload.ok ? 200 : 500, payload)
    }

    // ── 音色克隆 ──────────────────────────────────────────────────────────
    if (path === `${PREFIX}/voice/clone` && method === 'GET') {
      const projectId = String(url.searchParams.get('projectId') || '')
      let config = {}
      if (projectId) {
        try { config = (await loadProject(projectId)).config || {} } catch { config = {} }
      }
      const code = [
        'import json, sys',
        'sys.path.insert(0, ' + JSON.stringify(join(PKG, 'pipeline')) + ')',
        'import voice_clone',
        'cfg = json.loads(sys.stdin.read() or "{}")',
        'ok, why = voice_clone.clone_available({"voiceClone": cfg})',
        'print(json.dumps({"ok": ok, "why": why}, ensure_ascii=False))'
      ].join('\n')
      const result = await runPython(['-c', code], { timeoutMs: 30000, input: config.voiceClone || {} })
      let payload = { ok: false, why: '探测失败' }
      try { payload = JSON.parse((result.out || '').trim().split('\n').pop()) } catch { /* keep default */ }
      return sendJson(res, 200, { ...payload, config: config.voiceClone || null })
    }

    if (path === `${PREFIX}/voice/reference` && method === 'POST') {
      const body = await readBody(req)
      const video = String(body.video || '')
      if (!video || !existsSync(video)) return sendJson(res, 400, { ok: false, error: '源视频不存在' })
      const target = join(DATA_ROOT, 'ref', `${randomUUID()}.wav`)
      await mkdir(dirname(target), { recursive: true })
      const code = [
        'import json, sys',
        'sys.path.insert(0, ' + JSON.stringify(join(PKG, 'pipeline')) + ')',
        'import voice_clone',
        'req = json.loads(sys.stdin.read())',
        'print(json.dumps(voice_clone.extract_reference(req["video"], req["start"], req["end"], req["target"]), ensure_ascii=False))'
      ].join('\n')
      const input = { video, start: Number(body.start) || 0, end: Number(body.end ?? 8), target }
      const result = await runPython(['-c', code], { timeoutMs: 120000, input })
      let payload = null
      try { payload = JSON.parse((result.out || '').trim().split('\n').pop()) } catch { payload = null }
      if (!payload) return sendJson(res, 500, { ok: false, error: (result.err || '提取失败').slice(-400) })
      return sendJson(res, 200, { ok: true, ...payload, url: `${PREFIX}/media?path=${encodeURIComponent(payload.path)}` })
    }
    if (path === `${PREFIX}/review` && method === 'GET') {
      return sendJson(res, 200, await runReviewJson('list', {}, { timeoutMs: 60000 }))
    }
    if (path === `${PREFIX}/review` && method === 'POST') {
      const body = await readBody(req)
      try {
        const spec = await reviewProjectSpec(body)
        if (!(spec.materials || []).length && !spec.video) {
          return sendJson(res, 400, { ok: false, error: '这个项目还没有素材：先去「素材」页扫描或添加文件' })
        }
        const result = await runReviewJson('start', spec, { timeoutMs: 60000 })
        return sendJson(res, result.ok === false ? 400 : 200, result)
      } catch (error) {
        return sendJson(res, 400, { ok: false, error: String(error?.message ?? error) })
      }
    }
    if (path === `${PREFIX}/review-file` && method === 'GET') {
      return serveReviewFile(req, res, url)
    }
    if (path.startsWith(`${PREFIX}/review/`)) {
      const [runId, verb] = path.slice(`${PREFIX}/review/`.length).split('/')
      if (!verb && method === 'GET') {
        const result = await runReviewJson('state', { runId }, { timeoutMs: 60000 })
        return sendJson(res, result.ok === false ? 404 : 200, result)
      }
      if (verb === 'stage' && method === 'POST') {
        const body = await readBody(req)
        if (!body.stage) return sendJson(res, 400, { ok: false, error: '缺少 stage' })
        try {
          return sendJson(res, 200, await spawnReviewStage(runId, body.stage, body.params || {}))
        } catch (error) {
          return sendJson(res, 500, { ok: false, error: String(error?.message ?? error) })
        }
      }
      if (verb === 'apply' && method === 'POST') {
        const body = await readBody(req)
        try {
          const state = await runReviewJson('state', { runId }, { timeoutMs: 60000 })
          const projectId = state?.state?.projectId || body.projectId || ''
          const spec = {
            runId,
            style: body.style || '',
            projectDir: projectId ? projectDir(projectId) : ''
          }
          const applied = await runReviewJson('apply', spec, { timeoutMs: 60000 })
          if (applied.ok === false) return sendJson(res, 400, applied)
          if (projectId) {
            await updateProject(projectId, (project) => {
              project.config = { ...project.config, sourceMode: 'custom', customScript: String(applied.text || ''), videoSpeed: 1 }
            })
          }
          // 确认文案的同时把「每句 → 哪一帧」写死，渲染端照它剪
          const pinnedFile = await writePinnedShots(runId, projectId, body.style || '')
          return sendJson(res, 200, { ...applied, projectId, pinned: pinnedFile, next: 'render-from-review' })
        } catch (error) {
          return sendJson(res, 400, { ok: false, error: String(String(error?.message ?? error)) })
        }
      }
      if (verb === 'run' && method === 'POST') {
        const body = await readBody(req)
        try {
          const state = await runReviewJson('state', { runId }, { timeoutMs: 60000 })
          const projectId = state?.state?.projectId || body.projectId || ''
          const spec = {
            runId, force: Boolean(body.force), autoApply: body.autoApply !== false,
            style: body.style || '',
            copyModel: String(body.copyModel || '').trim(),
            wordCountAuto: body.wordCountAuto !== false,
            projectDir: projectId ? projectDir(projectId) : ''
          }
          return sendJson(res, 200, await spawnReviewAction('run-all', spec, 'runall'))
        } catch (error) {
          return sendJson(res, 500, { ok: false, error: String(error?.message ?? error) })
        }
      }
      if (verb === 'verdict' && method === 'POST') {
        const body = await readBody(req)
        const result = await runReviewJson('verdict', { runId, ...body }, { timeoutMs: 60000 })
        return sendJson(res, result.ok === false ? 400 : 200, result)
      }
      if (verb === 'reset' && method === 'POST') {
        const body = await readBody(req)
        const result = await runReviewJson('reset', { runId, ...body }, { timeoutMs: 60000 })
        return sendJson(res, result.ok === false ? 400 : 200, result)
      }
      // 第 6 步之后：逐句「文案 ↔ 画面」清单（只读预览，不落盘）
      if (verb === 'copy-map' && (method === 'GET' || method === 'POST')) {
        const body = method === 'POST' ? await readBody(req).catch(() => ({})) : {}
        const style = body.style || url.searchParams.get('style') || ''
        try {
          const result = await runReviewJson('copy-map', { ...(body || {}), runId, style }, { timeoutMs: 180000 })
          return sendJson(res, result.ok === false ? 400 : 200, result)
        } catch (error) {
          return sendJson(res, 500, { ok: false, error: String(error?.message ?? error) })
        }
      }
      return sendJson(res, 405, { ok: false, error: `不支持的审核流操作: ${verb || method}` })
    }

    if (path === `${PREFIX}/choose-folder` && (method === 'POST' || method === 'GET')) {
      const body = method === 'POST' ? await readBody(req).catch(() => ({})) : {}
      return sendJson(res, 200, await chooseFolder(body))
    }

    if (path === `${PREFIX}/choose-files` && (method === 'POST' || method === 'GET')) {
      const body = method === 'POST' ? await readBody(req).catch(() => ({})) : {}
      return sendJson(res, 200, await chooseFiles(body, true))
    }

    if (path === `${PREFIX}/choose-file` && (method === 'POST' || method === 'GET')) {
      const body = method === 'POST' ? await readBody(req).catch(() => ({})) : {}
      return sendJson(res, 200, await chooseFiles(body, false))
    }

    if (path === `${PREFIX}/tts/preview` && method === 'POST') {
      const body = await readBody(req)
      try {
        return sendJson(res, 200, await ttsPreview(body))
      } catch (error) {
        return sendJson(res, 500, { error: String(error?.message ?? error) })
      }
    }

    if (path === `${PREFIX}/bgm/library` && (method === 'GET' || method === 'POST')) {
      return sendJson(res, 200, await bgmLibrary())
    }

    if (path === `${PREFIX}/bgm/preview` && method === 'POST') {
      const body = await readBody(req)
      const result = await bgmPreview(body)
      if (result.error) return sendJson(res, 500, { error: result.error })
      return sendJson(res, 200, result)
    }

    if (path === `${PREFIX}/tasks` && method === 'GET') {
      const tasks = await loadTasks(TASKS_FILE)
      return sendJson(res, 200, { tasks, sourceDir: SOURCE_DIR })
    }

    if (path === `${PREFIX}/tasks` && method === 'POST') {
      const body = await readBody(req)
      const parsed = parseTaskText(body.text || '')
      if (!parsed) return sendJson(res, 400, { error: '粘贴内容为空' })
      const tasks = await loadTasks(TASKS_FILE)
      const task = {
        id: `task-${Date.now().toString(36)}`,
        title: parsed.title,
        drama: parsed.drama,
        shareUrl: parsed.shareUrl || String(body.shareUrl || ''),
        status: parsed.shareUrl ? '待下载' : '缺网盘链接',
        note: '',
        createdAt: new Date().toISOString(),
        projectId: ''
      }
      tasks.unshift(task)
      await saveTasks(TASKS_FILE, tasks)
      return sendJson(res, 200, { task, tasks })
    }

    if (path === `${PREFIX}/tasks/open-starmap` && method === 'POST') {
      try {
        await openWithShell(STARMAP_URL)
        return sendJson(res, 200, { ok: true, url: STARMAP_URL })
      } catch (error) {
        return sendJson(res, 500, { error: String(error?.message ?? error) })
      }
    }

    if (path.startsWith(`${PREFIX}/tasks/`)) {
      const rest = decodeURIComponent(path.slice((PREFIX + '/tasks/').length))
      const [taskId, action] = rest.split('/')
      const tasks = await loadTasks(TASKS_FILE)
      const task = tasks.find((item) => item.id === taskId)
      if (!task) return sendJson(res, 404, { error: '任务不存在' })
      if (action === 'download' && method === 'POST') {
        try {
          const info = await downloadTask(task)
          task.status = 'downloading'
          task.startedAt = new Date().toISOString()
          task.note = `链接已复制 + 分享页已打开 + 客户端已唤起 → 保存到 ${SOURCE_DIR}（浏览器点「下载」最稳）`
          await saveTasks(TASKS_FILE, tasks)
          return sendJson(res, 200, { ...info, task })
        } catch (error) {
          return sendJson(res, 500, { error: String(error?.message ?? error) })
        }
      }
      if (action === 'import' && method === 'POST') {
        try {
          const used = tasks.map((item) => item.cover).filter(Boolean)
          const result = await importTask(task, 0, used, windowEndFor(tasks, task))
          task.status = 'review'
          task.note = `已建项目 ${result.projectId}（${result.materials} 个素材，封面${result.cover ? '已归档' : '未匹配'}），默认 200–300 秒`
          await saveTasks(TASKS_FILE, tasks)
          return sendJson(res, 200, { ...result, task })
        } catch (error) {
          return sendJson(res, 400, { error: String(error?.message ?? error) })
        }
      }
      if (action === 'reset' && method === 'POST') {
        task.status = task.shareUrl ? '待下载' : '缺网盘链接'
        task.note = ''
        await saveTasks(TASKS_FILE, tasks)
        return sendJson(res, 200, { task })
      }
      if (!action && method === 'DELETE') {
        await saveTasks(TASKS_FILE, tasks.filter((item) => item.id !== taskId))
        return sendJson(res, 200, { ok: true })
      }
    }

    if (path === `${PREFIX}/batch` && method === 'POST') {
      const body = await readBody(req)
      return sendJson(res, 200, await createBatch(body))
    }

    if (path === `${PREFIX}/projects` && method === 'GET') {
      return sendJson(res, 200, { projects: await listProjects() })
    }

    if (path === `${PREFIX}/projects` && method === 'POST') {
      const body = await readBody(req)
      const id = newProjectId(body.name)
      const now = new Date().toISOString()
      const project = {
        id,
        name: String(body.name ?? '未命名项目').slice(0, 60),
        createdAt: now,
        updatedAt: now,
        lastPhase: 'created',
        config: body.config ?? {},
        materials: body.materials ?? [],
        artifacts: []
      }
      await saveProject(id, project)
      return sendJson(res, 200, { project })
    }

    if (path.startsWith(`${PREFIX}/projects/`)) {
      const rest = decodeURIComponent(path.slice((PREFIX + '/projects/').length))
      const [rawId, action, ...tail] = rest.split('/')
      const project = await loadProject(rawId).catch(() => null)
      if (!project) return sendJson(res, 404, { error: 'project not found' })
      const id = project.id

      if (!action && method === 'GET') return sendJson(res, 200, { project, job: jobs.get(id)?.state ?? null })


    // ── 文案 ↔ 画面对照 / 微调 ────────────────────────────────────────────
    if (action === 'edl' && !tail.length && method === 'GET') {
      const file = join(projectDir(id), 'output', 'edl.json')
      if (!existsSync(file)) return sendJson(res, 404, { ok: false, error: '还没有 EDL，先跑一次匹配' })
      const raw = JSON.parse(await readFile(file, 'utf8'))
      const rows = Array.isArray(raw) ? raw : (raw.edl || [])
      return sendJson(res, 200, {
        ok: true,
        rows: rows.map((row, index) => ({
          index,
          kind: row.kind || '',
          material: String(row.name || basename(String(row.material || ''))),
          path: String(row.material || ''),
          start: Number(row.start || 0),
          duration: Number(row.duration || 0),
          timelineStart: Number(row.timelineStart || 0),
          score: row.alignmentScore === undefined || row.alignmentScore === null ? null : Number(row.alignmentScore),
          text: String(row.text || '').replace(/\n/g, ' ')
        }))
      })
    }
    if (action === 'edl' && !tail.length && method === 'POST') {
      const body = await readBody(req)
      const file = join(projectDir(id), 'output', 'edl.json')
      if (!existsSync(file)) return sendJson(res, 404, { ok: false, error: '还没有 EDL' })
      const raw = JSON.parse(await readFile(file, 'utf8'))
      const rows = Array.isArray(raw) ? raw : (raw.edl || [])
      const index = Number(body.index)
      const delta = Number(body.delta)
      if (!Number.isInteger(index) || !Number.isFinite(delta) || !rows[index]) {
        return sendJson(res, 400, { ok: false, error: 'index/delta 不合法' })
      }
      const row = rows[index]
      const next = Math.max(0, Number(row.start || 0) + delta)
      row.start = Math.round(next * 1000) / 1000
      row.manualShift = true
      await writeFile(file, JSON.stringify(raw, null, 1), 'utf8')
      return sendJson(res, 200, { ok: true, index, start: row.start })
    }

    if (action === 'voice' && !tail.length && method === 'GET') {
      const work = join(projectDir(id), 'work')
      const candidates = ['voice.m4a', 'voice.mp3', 'voice.wav']
      const found = candidates.map((name) => join(work, name)).find((file) => existsSync(file))
      if (!found) return sendJson(res, 404, { ok: false, error: '还没有配音文件（先跑配音阶段）' })
      const info = await stat(found).catch(() => null)
      return sendJson(res, 200, {
        ok: true,
        file: found,
        bytes: info?.size ?? 0,
        url: `${PREFIX}/media?path=${encodeURIComponent(found)}`,
        ttsLines: (await readdir(work).catch(() => [])).filter((name) => /^tts_\d+\.mp3$/.test(name)).length
      })
    }

      if (!action && method === 'DELETE') {
        await withProjectLock(id, () => rm(projectDir(id), { recursive: true, force: true }))
        jobs.delete(id)
        return sendJson(res, 200, { ok: true })
      }
      if (action === 'update' && method === 'POST') {
        const body = await readBody(req)
        const updated = await updateProject(id, (latest) => {
          if (Array.isArray(body.materials)) latest.materials = body.materials
          if (body.config != null) latest.config = body.config
          if (body.name != null) latest.name = body.name
        })
        return sendJson(res, 200, { project: updated })
      }
      if (action === 'publish') {
        const publishPath = join(projectDir(id), 'output', 'publish.json')
        if (!existsSync(publishPath)) return sendJson(res, 404, { error: '还没有发布文案（先生成脚本）' })
        return sendJson(res, 200, JSON.parse(await readFile(publishPath, 'utf8')))
      }
      if (action === 'script') {
        const outDir = join(projectDir(id), 'output')
        const reviewPath = join(outDir, 'script_review.json')
        if (method === 'GET') {
          if (!existsSync(reviewPath)) return sendJson(res, 404, { error: '还没生成脚本' })
          return sendJson(res, 200, JSON.parse(await readFile(reviewPath, 'utf8')))
        }
        if (method === 'POST') {
          const body = await readBody(req)
          const lines = (body.lines || []).map((text) => String(text).trim()).filter(Boolean)
          if (!lines.length) return sendJson(res, 400, { error: '脚本为空' })
          const draftPath = join(outDir, 'script_draft.json')
          let oldLines = []
          let previousReview = null
          try {
            oldLines = JSON.parse(await readFile(draftPath, 'utf8')).lines || []
          } catch {}
          if (existsSync(reviewPath)) {
            try {
              previousReview = JSON.parse(await readFile(reviewPath, 'utf8'))
              if (!oldLines.length) oldLines = previousReview.lines || []
            } catch {}
          }
          await mkdir(outDir, { recursive: true })
          await writeFile(draftPath, JSON.stringify({ title: body.title ?? '', lines: oldLines }, null, 1), 'utf8')
          const payload = {
            title: body.title ?? '',
            lines,
            chars: lines.join('').length,
            targetChars: body.targetChars ?? null,
            runId: previousReview?.runId ?? null,
            style: previousReview?.style ?? '',
            editedAt: new Date().toISOString()
          }
          await writeFile(reviewPath, JSON.stringify(payload, null, 1), 'utf8')
          const changed = diffScript(oldLines, lines)
          const learned = await learnFromScriptEdits(LEARNING_FILE, changed)
          return sendJson(res, 200, { ok: true, changed: changed.length, learned })
        }
      }
      if (action === 'publish-douyin' && method === 'POST') {
        const body = await readBody(req)
        const mode = body?.mode === 'publish' ? 'publish' : 'fill'
        const finalPath = join(projectDir(id), 'output', 'final.mp4')
        if (!existsSync(finalPath)) return sendJson(res, 400, { error: '还没有成片，先渲染' })
        const publishPath = join(projectDir(id), 'output', 'publish.json')
        let title = project.name
        let desc = ''
        let topics = ''
        if (existsSync(publishPath)) {
          try {
            const data = JSON.parse(await readFile(publishPath, 'utf8'))
            title = data.title || title
            desc = data.description || ''
            topics = (data.hashtags ?? []).map((tag) => String(tag).replace(/^#/, '')).join(',')
          } catch { /* 文案读不出来就用项目名 */ }
        }
        const publisherDir = join(PKG, '..', 'douyin-publisher')
        const script = join(publisherDir, 'publish_video.py')
        if (!existsSync(script)) return sendJson(res, 404, { error: `找不到发布器：${script}` })
        const venvPython = join(PKG, '..', 'xianyu-seller', '.venv', 'Scripts', 'python.exe')
        const python = existsSync(venvPython) ? venvPython : PYTHON
        // Playwright 的临时目录必须落在工作区内，否则沙箱会 EPERM
        const tmpDir = join(PKG, '.publish-tmp')
        await mkdir(tmpDir, { recursive: true }).catch(() => null)
        const logPath = join(DATA_ROOT, 'publish.log')
        let logFd = null
        try {
          logFd = openSync(logPath, 'a')
        } catch { /* 日志打不开就退回忽略输出 */ }
        // 优先用 3:4 预裁海报（保留剧名文字），没有就退回原始封面图
        const cover34 = join(projectDir(id), 'output', 'cover_3x4.jpg')
        const coverPath = existsSync(cover34) ? cover34 : join(projectDir(id), 'output', 'cover.jpg')
        const child = spawn(python, [
          script,
          '--file', finalPath,
          '--title', String(title).slice(0, 55),
          '--desc', String(desc).slice(0, 900),
          '--topics', topics,
          '--cover', coverPath,
          '--task', String(project.name || '').slice(0, 30),
          '--mode', mode
        ], {
          cwd: publisherDir,
          env: { ...process.env, TEMP: tmpDir, TMP: tmpDir, PYTHONIOENCODING: 'utf-8' },
          detached: false,
          stdio: ['ignore', logFd ?? 'ignore', logFd ?? 'ignore'],
          windowsHide: false
        })
        child.on('exit', () => {
          if (logFd !== null) {
            try { closeSync(logFd) } catch { /* ignore */ }
            logFd = null
          }
        })
        child.unref()
        return sendJson(res, 200, { launched: true, file: finalPath, mode, title, python, log: logPath })
      }
      if (action === 'export-jianying' && method === 'POST') {
        const runningJob = jobs.get(id)
        if (runningJob?.proc && runningJob.proc.exitCode === null) {
          return sendJson(res, 409, { error: '任务正在运行' })
        }
        const { state } = startJob(project, 'export-jianying')
        return sendJson(res, 200, { jobId: id, state })
      }
      if (action === 'resume' && method === 'POST') {
        const reviewPath = join(projectDir(id), 'output', 'script_review.json')
        if (!existsSync(reviewPath)) return sendJson(res, 400, { error: '先保存脚本' })
        // 没有对应表就按当前剧本回推一份，保证成片与预览一致
        if (!existsSync(join(projectDir(id), 'output', 'pinned_shots.json'))) {
          const review = await readFile(reviewPath, 'utf8').then((text) => JSON.parse(text)).catch(() => null)
          const runIdForMap = review?.runId
          if (runIdForMap) await writePinnedShots(runIdForMap, id, review?.style || '')
        }
        const runningJob = jobs.get(id)
        if (runningJob?.proc && runningJob.proc.exitCode === null) {
          return sendJson(res, 409, { error: '任务正在运行' })
        }
        const { state } = startJob(project, 'render-from-review')
        return sendJson(res, 200, { jobId: id, state })
      }
      if (action === 'run' && method === 'POST') {
        const body = await readBody(req)
        return await withProjectLock(id, async () => {
          const proc = jobs.get(id)?.proc
          if (proc && proc.exitCode === null && proc.signalCode === null) {
            return sendJson(res, 409, { error: '任务正在运行' })
          }
          const latest = await loadProject(id)
          if (Array.isArray(body.materials)) latest.materials = body.materials
          if (body.config) latest.config = body.config
          latest.updatedAt = new Date().toISOString()
          await saveProject(id, latest)
          const mode = ['plan', 'review', 'render-from-review', 'rematch', 'render-existing'].includes(body.mode) ? body.mode : 'full'
          const { state } = startJob(latest, mode)
          return sendJson(res, 200, { jobId: id, state })
        })
      }
      if (action === 'status') {
        const job = jobs.get(id)
        if (job) return sendJson(res, 200, { state: job.state })
        try {
          const saved = JSON.parse(await readFile(join(projectDir(id), 'job.json'), 'utf8'))
          return sendJson(res, 200, { state: saved })
        } catch {
          return sendJson(res, 200, {
            state: {
              phase: 'idle',
              progress: 0,
              stage: null,
              message: '未运行',
              log: [],
              artifacts: project.artifacts ?? []
            }
          })
        }
      }
      if (action === 'cancel' && method === 'POST') {
        const job = jobs.get(id)
        if (job?.proc) job.proc.kill()
        return sendJson(res, 200, { ok: true })
      }
      if (action === 'artifact' && tail.length) {
        const relative = tail.join('/')
        const base = projectDir(id)
        const file = containedPath(base, relative)
        if (!file) return sendText(res, 400, 'bad path')
        try {
          const info = await stat(file)
          if (!info.isFile()) throw new Error('not a file')
          res.statusCode = 200
          res.setHeader('content-type', MIME[extname(file).toLowerCase()] ?? 'application/octet-stream')
          res.setHeader('content-length', String(info.size))
          const range = req.headers.range
          if (range && /^bytes=\d*-\d*$/.test(range)) {
            const [startText, endText] = range.slice(6).split('-')
            const start = startText ? Number(startText) : 0
            const end = endText ? Number(endText) : info.size - 1
            res.statusCode = 206
            res.setHeader('content-range', `bytes ${start}-${end}/${info.size}`)
            res.setHeader('content-length', String(end - start + 1))
            createReadStream(file, { start, end }).pipe(res)
            return
          }
          createReadStream(file).pipe(res)
        } catch {
          sendText(res, 404, 'not found')
        }
        return
      }
      return sendJson(res, 404, { error: 'unknown project action' })
    }

    return sendJson(res, 404, { error: 'not found' })
  } catch (error) {
    ctxLogger.error?.('ai-video-commentary route failed', error)
    if (!res.headersSent) sendJson(res, 500, { error: String(error?.message ?? error) })
    else res.end()
  }
}

let ctxLogger = {}

// ── plugin entry ───────────────────────────────────────────────────────────

export function apply(ctx, config) {
  ctxLogger = ctx.logger ?? {}
  const server = ctx.webServer
  if (!server) {
    ctx.logger?.warn?.('ai-video-commentary: webServer unavailable; plugin inactive')
    return
  }
  ctx.effect(
    () => server.register({ kind: 'prefix', path: PREFIX, handler: (req, res) => { void handleApi(req, res) } }),
    'ai-video-commentary: api routes'
  )
  ctx.logger?.info?.(`ai-video-commentary ready (data=${DATA_ROOT}, dist=${DIST})`)
}
