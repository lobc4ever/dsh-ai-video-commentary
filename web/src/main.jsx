import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'

const API = '/api/ai-video'

// ── 常量清单（与 spec §6 对齐）─────────────────────────────────────────────

const VOICES = [
  { id: 'zh-CN-XiaoxiaoNeural', name: '晓晓 · 女声自然' },
  { id: 'zh-CN-YunxiNeural', name: '云希 · 男声年轻' },
  { id: 'zh-CN-YunjianNeural', name: '云健 · 男声浑厚' },
  { id: 'zh-CN-XiaoyiNeural', name: '晓伊 · 女声活泼' },
  { id: 'zh-CN-YunyangNeural', name: '云扬 · 男声新闻' },
  { id: 'zh-CN-YunxiaNeural', name: '云夏 · 男声少年' },
  { id: 'zh-CN-XiaoxuanNeural', name: '晓萱 · 女声温柔' },
  { id: 'zh-CN-YunfengNeural', name: '云枫 · 男声磁性' },
  { id: 'zh-HK-HiuGaaiNeural', name: '曉佳 · 粤语女声' },
  { id: 'zh-TW-HsiaoChenNeural', name: '曉臻 · 台湾女声' },
  { id: 'zh-CN-XiaochenNeural', name: '晓辰 · 女声知性' },
  { id: 'zh-CN-YunzeNeural', name: '云泽 · 男声沉稳' }
]

const SOURCE_LANGS = [
  ['zh', '中文'], ['yue', '粤语'], ['en', '英语'], ['jp', '日语'], ['kor', '韩语'],
  ['fra', '法语'], ['de', '德语'], ['spa', '西班牙语'], ['ru', '俄语'], ['it', '意大利语'],
  ['th', '泰语'], ['vie', '越南语'], ['fil', '菲律宾语'], ['hi', '印地语'], ['nl', '荷兰语'],
  ['uk', '乌克兰语'], ['tr', '土耳其语'], ['id', '印尼语'], ['ar', '阿拉伯语'], ['sr', '塞尔维亚语'],
  ['ms', '马来语'], ['pt', '葡萄牙语']
]

const OUTPUT_LANGS = SOURCE_LANGS.slice(0, 12)

const GENRES = [
  ['drama', '都市/情感', '婚姻、财产、亲戚算计；用「房子/存款/协议/离婚」这类都市道具，情绪落在脸面与利益上。'],
  ['period', '年代/家庭', '七八十年代的厂区、供销社、工分、粮票；不要出现手机、微信、外卖这类现代词。'],
  ['ancient', '古装/宅斗', '侯府、嫡庶、退婚、诰命、宗族；措辞半文半白，不用现代口语梗。'],
  ['suspense', '悬疑/犯罪', '线索、证据、动机、误导；每段留一个疑点，别提前点破真凶。'],
  ['action', '动作/冒险', '目标、危险升级、正面对抗、关键抉择；动词密度高，少铺垫心理。'],
  ['comedy', '喜剧/轻松', '误会、身份反差、连续翻车；笑点后面必须接剧情推进。'],
  ['scifi', '科幻/玄幻', '先把设定规则说清（能力/代价/限制），再写规则被打破的后果。'],
  ['rural', '农村/逆袭', '地、房、彩礼、兄弟分家、村里口舌；语气直白，少书面词。']
]

const WRITING_STYLES = [
  ['drama_viral', '短剧爆款解说(增强)', '插件增强档：倒叙钩子 → 规则交代 → 被压迫史 → 真相揭露 → 反杀布局 → 爽点兑现，按抖音 2–3 分钟高完播标定。'],
  ['short', '短剧解说式', '提炼全片高光做开篇钩子，再以快节奏线性叙事铺陈剧情并引爆核心反转，结构紧凑、悬念丛生。'],
  ['movie', '影视解说式', '以电影化旁白讲清人物、动机与主线，信息密度高，强调名场面与主题。'],
  ['narrative', '叙事解说式', '按时间顺序完整讲故事，起承转合清楚，适合长剧与连续追更。'],
  ['creative', '创意解说式', '用比喻、设问、反差等创意手法重构剧情，语言有记忆点。'],
  ['meme_narrative', '梗叙事解说式', '网感梗叙事，弹幕既视感，适合狗血、沙雕、强反转短剧。'],
  ['topic_introduction', '话题引入式', '先抛出一个话题或问题，再用剧情作为论据展开，结尾回扣话题。'],
  ['role_perspective', '角色视角式', '以剧中某个角色的第一视角讲述，代入感强。'],
  ['time_line_disorder', '时间线打乱式', '倒叙/插叙打乱时间线，先给结果再回溯原因，制造悬念。']
]

const STYLE_TAG = {
  drama_viral: '短剧',
  shortdrama_v2: '短剧', shortdrama_v1: '短剧', movie_fast: '影视', movie_deep: '影视',
  doc_nature: '纪录片', knowledge: '科普', suspense: '悬疑', emotion: '情感',
  humor: '幽默', commentary: '评论', story: '故事', ad_short: '带货'
}

const COPY_STYLES = [
  '第三人称剧情', '轻松口语化', '简洁直接', '幽默诙谐', '夸张戏剧', '严肃叙事', '故事化叙述',
  '感性抒情', '冷静理智', '讽刺批判', '悬疑神秘', '专业分析', '富有画面感'
]

const VIDEO_DURATIONS = [
  ['auto', '自动时长'],
  ['75_90', '15~20秒（62~83字）'],
  ['150_200', '30~40秒（124~166字）'],
  ['300_400', '60~90秒（248~373字）'],
  ['600_800', '120~150秒（497~621字）'],
  ['950_1500', '200~300秒（828~1242字）'],
  ['220_300', '220~300秒（911~1242字）'],
  ['1800_2200', '300~400秒（1242~1656字）'],
  ['4000_5000', '10分钟以上（2484字起）']
]
const TITLE_FORMULAS = ['自动', '三段式冲突标题', '合集解说式标题', '高概念钩子标题', '灵魂拷问式标题', '身份/动机反转标题', '情感/命运对比标题']
const TITLE_WORD_COUNTS = ['5-10', '10-15', '15-20', '20-25', '25-30', '30-35']
const TEXT_MODEL_TIERS = [
  ['fast-model-flash', '性能极速（600字/点）'],
  ['high-model-plus', '全能旗舰（300字/点）'],
  ['high-model-pro', '深度推理（150字/点）'],
  ['high-model-vip', '旗舰推理（100字/点）']
]
const TEXT_MODEL_UNIT = {
  'fast-model-flash': 600,
  'high-model-plus': 300,
  'high-model-pro': 150,
  'high-model-vip': 100
}

const QUALITY = {
  normal: {
    label: '常规', ppm: 3, whisper: 'small',
    desc: '适合普通素材索引，效果和成本更均衡（每分钟 消耗 3 点）'
  },
  high: {
    label: '精细', ppm: 8, whisper: 'medium',
    desc: '转写更准，长句与口语识别更稳（每分钟 消耗 8 点）'
  },
  ultra: {
    label: '极致', ppm: 20, whisper: 'large-v3',
    desc: '复杂对白/多语种/强噪声场景（每分钟 消耗 20 点，CPU 很慢）'
  }
}

const SUBTITLE_MODES = [['auto', '自动识别字幕'], ['none', '无字幕'], ['existing', '原片字幕']]
const SUBTITLE_MODE_LABEL = { auto: '自动识别字幕', none: '无字幕', existing: '原片字幕' }

const FONTS = [['Microsoft YaHei', '微软雅黑'], ['Source Han Sans SC', '思源黑体'], ['SimHei', '黑体'], ['SimSun', '宋体']]
const SUB_SIZES = [['small', '小', 0.056], ['medium', '中', 0.072], ['large', '大', 0.088]]
const SUB_COLORS = [['#FFFFFF', '白'], ['#FFD75E', '黄'], ['#5BE1E6', '青'], ['#FF8FB1', '粉']]
const OUTLINE_COLORS = [['#000000', '黑'], ['#FFFFFF', '白'], ['#6B7280', '灰']]
const SUB_POSITIONS = [['bottom', '底部'], ['middle', '中部'], ['top', '顶部'], ['mask', '跟随原字幕区（打码）']]

const MASK_MODES = [['blur', '模糊'], ['mosaic', '马赛克']]
const MASK_REGIONS = [['auto', '原字幕区（推荐，自动）'], ['lower', '下方区域'], ['custom', '自定义']]
// 打码区域与管线口径一致：auto=画面 60% 起、高 22%（覆盖 66%–74% 原字幕与 76%–78% 水印）
const MASK_REGION_PRESETS = {
  auto: { top: 0.655, height: 0.09 },
  lower: { top: 0.72, height: 0.1 }
}
const MASK_TOP_RANGE = [0.3, 0.9]
const MASK_HEIGHT_RANGE = [0.06, 0.35]
const MASK_HINT_STYLE = { fontSize: 11.5, lineHeight: 1.6, color: 'var(--muted)' }


const BGM_MODES = [['none', '无'], ['builtin', '内置铺底'], ['file', '本地文件']]
const BGM_PRESETS = [['tension', '紧张'], ['warm', '温暖'], ['pulse', '律动']]
const UI_BUILD = typeof __UI_BUILD__ === 'undefined' ? 'dev' : __UI_BUILD__

/** 复制文本：先走 Clipboard API，被拒（iframe 没权限）就退回 execCommand，再不行交给手动复制框。 */
const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch { /* 继续用兜底 */ }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', 'readonly')
    area.style.position = 'fixed'
    area.style.top = '-1000px'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    area.setSelectionRange(0, area.value.length)
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

/** 强制重载界面：先把 app.js/styles.css 以 no-cache 重新拉一遍，再带版本参数刷新页面。 */
const hardReload = async () => {
  const stamp = Date.now()
  try {
    await Promise.all([
      fetch(`/api/ai-video/app/app.js?ts=${stamp}`, { cache: 'reload' }),
      fetch(`/api/ai-video/app/styles.css?ts=${stamp}`, { cache: 'reload' })
    ])
  } catch { /* 拉不到也照样刷新 */ }
  const url = new URL(window.location.href)
  url.searchParams.set('v', String(stamp))
  window.location.replace(url.toString())
}
const BGM_LABEL = { tension: '紧张', warm: '温暖', pulse: '律动' }

// 星图任务默认出片配置（导出目录/片尾由管线取默认值）
const TASK_CONFIG = {
  genre: 'drama',
  voice: 'zh-CN-YunxiNeural',
  rate: '+10%',
  volume: '+25%',
  writingStyle: 'drama_viral',
  videoDuration: '220_300',
  aspect: '9:16',
  resolution: '1080P',
  fps: 25,
  narrationMode: 'insert',
  sourceMode: 'auto',
  matchSourceLoudness: true,
  bgmMode: 'none',
  bgmPreset: 'tension'
}

const ASPECTS = [['16:9', '横屏 16:9'], ['9:16', '竖屏 9:16'], ['1:1', '方形 1:1'], ['4:3', '横屏 4:3']]
const RESOLUTIONS = [['1080P', '1080P'], ['720P', '720P']]
const FPS = [['25', '25fps'], ['30', '30fps']]
const RATES = [['-20%', '-20%'], ['-10%', '-10%'], ['+0%', '+0%'], ['+10%', '+10%'], ['+20%', '+20%'], ['+30%', '+30%']]
const VOLUMES = [['-50%', '-50%'], ['-25%', '-25%'], ['+0%', '+0%'], ['+25%', '+25%'], ['+50%', '+50%']]
const PITCHES = [['-20Hz', '-20Hz'], ['-10Hz', '-10Hz'], ['+0Hz', '+0Hz'], ['+10Hz', '+10Hz'], ['+20Hz', '+20Hz']]

const TEMPLATES = [
  {
    id: 'none', name: '请选择模板', desc: '不套用模板',
    subtitle: null, bgm: null
  },
  {
    id: 'shortdrama', name: '短剧爆款', desc: '金色大字幕 · 紧张铺底',
    subtitle: { color: '#FFD75E', size: 'large', outline: 4, position: 'bottom', maxChars: 14, ratio: 0.072 },
    bgm: { bgmMode: 'builtin', bgmPreset: 'tension', bgmVolume: 1.0, bgmDuck: true }
  },
  {
    id: 'movie', name: '影视大片', desc: '白色大字幕 · 温暖铺底',
    subtitle: { color: '#FFFFFF', size: 'large', outline: 3, position: 'bottom', maxChars: 16, ratio: 0.072 },
    bgm: { bgmMode: 'builtin', bgmPreset: 'warm', bgmVolume: 1.0, bgmDuck: true }
  },
  {
    id: 'doc', name: '纪录片', desc: '青色字幕 · 安静铺底',
    subtitle: { color: '#5BE1E6', size: 'medium', outline: 2, position: 'bottom', maxChars: 20 },
    bgm: { bgmMode: 'builtin', bgmPreset: 'warm', bgmVolume: 1.0, bgmDuck: true }
  },
  {
    id: 'knowledge', name: '科普解说', desc: '白字黑边 · 律动铺底',
    subtitle: { color: '#FFFFFF', size: 'medium', outline: 4, position: 'bottom', maxChars: 18 },
    bgm: { bgmMode: 'builtin', bgmPreset: 'pulse', bgmVolume: 1.0, bgmDuck: true }
  }
]

const DEFAULT_CONFIG = {
  title: '',
  tags: ['短剧', '轻松口语化'],
  sourceMode: 'auto',
  customScript: '',
  narrationMode: 'insert',
  genre: 'drama',
  writingStyle: 'drama_viral',
  copyStyle: '第三人称剧情',
  hotOpening: true,
  autoRoleNames: false,
  titleMode: 'auto',
  titleChars: '20-25',
  titleText: '',
  contentGuide: '',
  factOverrides: '',
  timelineMode: 'normal',
  videoDuration: 'auto',
  videoBackground: '',
  videoSerialInfo: '',
  referenceText: '',
  titleCreationFormula: '自动',
  titleWordCount: '',
  textModelId: 'fast-model-flash',
  addOriginalDensity: 'auto',
  narrateFragmentMaterialCount: 1,
  highMatchMode: false,
  enableMaterialTrimLimit: false,
  materialTrimHeadSec: 0,
  materialTrimTailSec: 0,
  sourceLang: 'zh',
  outputLang: 'zh',
  subtitleMode: 'auto',
  trimIntroOutro: false,
  indexQuality: 'high',
  model: 'deepseek-account/deepseek-flash',
  highQuality: false,
  safetyReview: false,
  projectCount: 1,
  aspect: '9:16',
  resolution: '1080P',
  fps: 25,
  template: 'none',
  exportDir: '',
  outroPath: '',
  outroEnabled: true,
  targetChars: 0,
  whisperModel: 'auto',
  voice: 'zh-CN-YunxiNeural',
  rate: '+10%',
  pitch: '+0Hz',
  volume: '+25%',
  narrationVolume: 1.0,
  matchSourceLoudness: true,
  subtitle: {
    burn: true,
    font: 'Microsoft YaHei',
    size: 'medium',
    color: '#FFD75E',
    outline: 3,
    outlineColor: '#000000',
    position: 'mask',
    maxChars: 9,
    bilingual: false,
    maskOriginal: true,
    maskMode: 'blur',
    maskRegion: 'auto',
    maskTop: 0.655,
    maskHeight: 0.09,
    maskInsetX: 0.06
  },
  bgmMode: 'builtin',
  bgmPreset: 'tension',
  bgm: '',
  bgmVolume: 1.0,
  bgmFadeIn: 0.8,
  bgmFadeOut: 1.2,
  bgmDuck: true,
  bgmSkipHook: true,
  openByRelationLines: 0
}

const REVIEW_STEPS = [
  { key: 'asr', no: 1, title: '转录字幕', subtitle: '语音识别' },
  { key: 'proofread', no: 2, title: '校对字幕', subtitle: '文本校验' },
  { key: 'shots', no: 3, title: '判断视觉片段', subtitle: '内容决策' },
  { key: 'timeline', no: 4, title: '分析时间线', subtitle: '视觉理解' },
  { key: 'plot', no: 5, title: '理解视频剧情', subtitle: '内容理解' },
  { key: 'copy', no: 6, title: '生成解说文案', subtitle: '文案生成' }
]
const REVIEW_STATUS = { pending: '等待', running: '执行中', done: '已完成', failed: '失败' }
const PIPE_PHASES = {
  starting: { label: '启动管线', step: 1 },
  probe: { label: '探测素材', step: 1 },
  asr: { label: '语音识别', step: 1 },
  script: { label: '写解说脚本', step: 6 },
  tts: { label: '配音合成', step: 6 },
  match: { label: '匹配画面', step: 4 },
  render: { label: '渲染成片', step: 4 },
  export: { label: '导出', step: 4 },
  done: { label: '完成', step: 6 },
  plan: { label: '脚本已出（待渲）', step: 6 }
}
const REVIEW_VERDICT = { pending: '待审核', accurate: '✓ 准确', inaccurate: '✗ 不准确' }

const TABS = [
  ['review', '工作流'],
  ['recut', '原片混剪'],
  ['basic', '基本'],
  ['voice', '配音'],
  ['subtitle', '字幕'],
  ['bgm', '背景音乐'],
  ['script', '脚本'],
  ['materials', '素材'],
  ['tasks', '任务']
]

const RUN_PHASES = new Set(['starting', 'running', 'probe', 'asr', 'script', 'tts', 'match', 'render', 'export'])
const DONE_PHASES = new Set(['done', 'plan', 'review', 'failed', 'idle', 'canceled'])

const CUSTOM_TEMPLATES_KEY = 'aiv.customTemplates.v1'

// ── 工具函数 ──────────────────────────────────────────────────────────────

async function api(path, options = {}) {
  let response
  const { timeoutMs = 30000, ...rest } = options
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), Math.max(1000, timeoutMs))
  try {
    response = await fetch(API + path, {
      headers: { 'content-type': 'application/json' },
      signal: ctrl.signal,
      ...rest
    })
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new Error(`请求超时（${Math.round(timeoutMs / 1000)}s）；后台可能还在跑，刷新一下看最新状态`)
    }
    throw new Error('无法连接插件 Host（' + (error?.message || 'network') + '）')
  } finally {
    clearTimeout(timer)
  }
  const text = await response.text()
  let data = {}
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    data = { raw: text }
  }
  if (!response.ok) {
    const detail = data && data.error ? data.error : typeof data.raw === 'string' && data.raw.length < 160 ? data.raw : ''
    throw new Error(`HTTP ${response.status}${detail ? ' · ' + detail : ''}`)
  }
  return data
}

// 静默调用：失败返回 fallback，不抛错、不弹横幅
async function apiSoft(path, options, fallback) {
  try {
    return await api(path, options)
  } catch {
    return fallback
  }
}

async function fetchJson(path) {
  const response = await fetch(API + path)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const text = await response.text()
  return JSON.parse(text)
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

const countChars = (text) => Array.from(String(text == null ? '' : text)).length

// padded=true 时输出 HH:MM:SS（素材卡角标），否则 M:SS（表格/摘要）
const fmtDuration = (seconds, padded = false) => {
  const total = Math.max(0, Math.round(Number(seconds) || 0))
  const hours = Math.floor(total / 3600)
  const mins = Math.floor((total % 3600) / 60)
  const secs = total % 60
  if (padded || hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${mins}:${String(secs).padStart(2, '0')}`
}

const fmtSpoken = (seconds) => {
  const total = Math.max(0, Math.round(Number(seconds) || 0))
  const mins = Math.floor(total / 60)
  const secs = total % 60
  if (!mins) return `${secs} 秒`
  return `${mins} 分 ${String(secs).padStart(2, '0')} 秒`
}

const fmtSize = (bytes) => {
  const value = Number(bytes) || 0
  if (!value) return '—'
  if (value > 1024 * 1024 * 1024) return `${(value / 1024 / 1024 / 1024).toFixed(2)} GB`
  return `${(value / 1024 / 1024).toFixed(1)} MB`
}

// 打码带按管线口径换算成比例：auto=0.60/0.22，lower=0.72/0.18，custom 用 maskTop/maskHeight（并做 clamp）
const maskBand = (subtitle) => {
  const sub = subtitle || {}
  const requested = sub.maskRegion === 'custom' || MASK_REGION_PRESETS[sub.maskRegion] ? sub.maskRegion : 'auto'
  const insetX = clamp(Number(sub.maskInsetX) || 0.06, 0, 0.2)
  if (requested === 'custom') {
    return {
      region: 'custom',
      top: clamp(Number(sub.maskTop) || 0.6, MASK_TOP_RANGE[0], MASK_TOP_RANGE[1]),
      height: clamp(Number(sub.maskHeight) || 0.22, MASK_HEIGHT_RANGE[0], MASK_HEIGHT_RANGE[1]),
      insetX
    }
  }
  return { region: requested, ...MASK_REGION_PRESETS[requested], insetX }
}

const maskRangeText = (subtitle) => {
  const band = maskBand(subtitle)
  return `画面高度 ${Math.round(band.top * 100)}%–${Math.round((band.top + band.height) * 100)}%`
}

const maskRegionHint = (subtitle) => {
  const sub = subtitle || {}
  if (sub.maskRegion === 'lower') return '字幕行偏下时使用：约画面高度 72%–82%，左右至少留白 3%'
  if (sub.maskRegion === 'custom') return `手动指定 ${maskRangeText(sub)}；仍会自动收紧到字幕行、左右至少留白 3%`
  return '自动检测原字幕的紧范围，只模糊字幕行本身（不糊大色块），左右至少留白 3%；未检测到字幕的片段不打码'
}

const thumbUrl = (path, t = 0.5) => `${API}/thumb?path=${encodeURIComponent(path || '')}&t=${t}`
const mediaUrl = (url) => (!url ? '' : url.startsWith('http') || url.startsWith('/') ? url : `${API}/media?path=${encodeURIComponent(url)}`)
const artifactUrl = (id, path) =>
  `${API}/projects/${encodeURIComponent(id)}/artifact/${String(path).split('/').map(encodeURIComponent).join('/')}`

// ── BGM 曲库选择器：内置 assets/bgm + 数据目录 bgm 两处合并，带试听 ──────────
function BgmLibrary({ value, onPick }) {
  const [items, setItems] = useState([])
  const [dirs, setDirs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [keyword, setKeyword] = useState('')
  const [playing, setPlaying] = useState('')

  useEffect(() => {
    let alive = true
    const apply = (data) => {
      if (!alive) return
      setItems(Array.isArray(data?.items) ? data.items : [])
      setDirs(Array.isArray(data?.dirs) ? data.dirs : [])
      setError('')
    }
    // 优先走 Host 动态扫描（含自定义目录、实时刷新）；
    // Host 未重载时降级到构建期生成的静态索引，保证刷新页面即可用。
    api('/bgm/library')
      .then(apply)
      .catch(() =>
        fetch(`${API}/app/bgm-library.json`)
          .then((response) => (response.ok ? response.json() : Promise.reject(new Error('曲库索引不可用'))))
          .then(apply)
      )
      .catch((err) => {
        if (alive) setError(err?.message || String(err))
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  const list = useMemo(() => {
    const text = keyword.trim().toLowerCase()
    if (!text) return items
    return items.filter((item) => String(item.name || '').toLowerCase().includes(text))
  }, [items, keyword])

  const toggle = (item) => {
    const url = mediaUrl(item.path)
    setPlaying((current) => (current === url ? '' : url))
  }

  return (
    <div className="bgmlib">
      <div className="inlinerow" style={{ marginTop: 12 }}>
        <input
          className="ti grow"
          placeholder="搜索曲名…"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
        <span className="statechip">{loading ? '加载中' : `${list.length} / ${items.length}`}</span>
      </div>

      {error ? <div className="inlinewarn">曲库读取失败：{error}</div> : null}

      <div className="bgmlist">
        {list.map((item) => {
          const active = value === item.path
          const isPlaying = playing === mediaUrl(item.path)
          return (
            <div key={item.path} className={'bgmrow' + (active ? ' on' : '')}>
              <button
                type="button"
                className="mini bgmplay"
                title={isPlaying ? '停止试听' : '试听'}
                onClick={() => toggle(item)}
              >
                {isPlaying ? '■' : '▶'}
              </button>
              <button
                type="button"
                className="bgmname"
                title={item.path}
                onClick={() => onPick(item.path)}
              >
                {item.name}
              </button>
              <span className="bgmsize">{((item.size || 0) / 1048576).toFixed(1)} MB</span>
              {active ? <span className="statechip on">已选</span> : null}
            </div>
          )
        })}
        {!loading && !list.length ? (
          <div className="bgmempty">{items.length ? '没有匹配的曲目' : '曲库为空'}</div>
        ) : null}
      </div>

      {playing ? (
        <audio
          key={playing}
          className="audiobar"
          controls
          autoPlay
          src={playing}
          onEnded={() => setPlaying('')}
        />
      ) : null}

      <div className="notes">
        <p>内置曲库：<code>{dirs[0] || ''}</code></p>
        <p>自定义目录：<code>{dirs[1] || ''}</code>（放入 mp3 后重新打开本页即刷新）</p>
      </div>
    </div>
  )
}


const withDefaults = (incoming) => {
  const source = { ...(incoming && typeof incoming === 'object' ? incoming : {}) }
  // 旧项目可能只有 ducking；管线以 bgmDuck 优先，统一收敛到一个字段
  const legacyDuck = source.ducking
  delete source.ducking
  // 旧 project.json 没有打码字段：这里补默认值并把非法值收敛到管线口径
  const subtitle = { ...DEFAULT_CONFIG.subtitle, ...(source.subtitle || {}) }
  subtitle.maskOriginal = !!subtitle.maskOriginal
  subtitle.maskMode = subtitle.maskMode === 'mosaic' ? 'mosaic' : 'blur'
  subtitle.maskRegion = subtitle.maskRegion === 'custom' || MASK_REGION_PRESETS[subtitle.maskRegion] ? subtitle.maskRegion : 'auto'
  subtitle.maskTop = clamp(Number(subtitle.maskTop) || DEFAULT_CONFIG.subtitle.maskTop, MASK_TOP_RANGE[0], MASK_TOP_RANGE[1])
  subtitle.maskHeight = clamp(Number(subtitle.maskHeight) || DEFAULT_CONFIG.subtitle.maskHeight, MASK_HEIGHT_RANGE[0], MASK_HEIGHT_RANGE[1])
  subtitle.maskInsetX = clamp(Number(subtitle.maskInsetX) || DEFAULT_CONFIG.subtitle.maskInsetX, 0, 0.2)
  const merged = {
    ...DEFAULT_CONFIG,
    ...source,
    subtitle
  }
  if (typeof merged.bgmDuck !== 'boolean') merged.bgmDuck = legacyDuck !== false
  // 旧项目没有这两个字段：默认「BGM 跳过爆款开头」开、「开头两句只用身份」2 句
  if (typeof merged.bgmSkipHook !== 'boolean') merged.bgmSkipHook = true
  if (!Number.isFinite(Number(merged.openByRelationLines))) merged.openByRelationLines = 0
  return merged
}

// 模板里的 BGM 用 {mode,preset,volume}，config 里是 bgmMode/bgmPreset/bgmVolume
const normalizeTemplateBgm = (bgm) => {
  if (!bgm || typeof bgm !== 'object') return null
  const patch = {}
  const mode = bgm.mode ?? bgm.bgmMode
  const preset = bgm.preset ?? bgm.bgmPreset
  const volume = bgm.volume ?? bgm.bgmVolume
  if (mode) patch.bgmMode = mode
  if (preset) patch.bgmPreset = preset
  if (typeof volume === 'number' && Number.isFinite(volume)) patch.bgmVolume = volume
  return Object.keys(patch).length ? patch : null
}

const readTab = () => {
  const raw = String(window.location.hash || '').replace(/^#/, '')
  const query = new URLSearchParams(String(window.location.search || ''))
  const candidate = raw || query.get('tab') || ''
  return TABS.some(([id]) => id === candidate) ? candidate : 'basic'
}

const loadCustomTemplates = () => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CUSTOM_TEMPLATES_KEY) || '[]')
    return Array.isArray(parsed) ? parsed.filter((item) => item && item.id && item.name) : []
  } catch {
    return []
  }
}

const normalizeMaterials = (list) =>
  (Array.isArray(list) ? list : [])
    .filter((item) => item && item.path)
    .map((item) => ({
      path: String(item.path),
      name: item.name || String(item.path).split(/[\\/]/).pop() || '素材',
      size: Number(item.size) || 0,
      duration: Number(item.duration) || 0,
      width: Number(item.width) || 0,
      height: Number(item.height) || 0,
      codec: item.codec || '',
      hasAudio: item.hasAudio !== false,
      thumb: item.thumb || ''
    }))

const scriptLines = (data) => {
  if (!data) return []
  const arr = Array.isArray(data) ? data : data.lines || data.sentences || data.cues || []
  if (Array.isArray(arr) && arr.length) {
    return arr
      .map((item) => (typeof item === 'string' ? item : item?.text || item?.content || ''))
      .map((text) => String(text).trim())
      .filter(Boolean)
  }
  const text =
    typeof data === 'string'
      ? data
      : data.text || data.full_text || data.fullText || data.script || data.content || ''
  return String(text)
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
}

const transcriptRows = (data) => {
  if (!data) return []
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data.materials)
      ? data.materials
      : Array.isArray(data.files)
        ? data.files
        : data.segments
          ? [data]
          : Array.isArray(data.results)
            ? data.results
            : []
  return list.map((item, index) => {
    const segments = Array.isArray(item?.segments) ? item.segments : []
    return {
      key: `${index}-${item?.name || item?.path || index}`,
      name: item?.name || String(item?.path || '').split(/[\\/]/).pop() || `素材 ${index + 1}`,
      segments: segments.length || Number(item?.segments) || 0,
      language: item?.language || data?.language || '',
      chars: segments.reduce((sum, seg) => sum + countChars(seg?.text || ''), 0)
    }
  })
}

// ── 基础控件 ──────────────────────────────────────────────────────────────

const Chevron = () => (
  <span className="chev" aria-hidden="true">
    <svg width="9" height="6" viewBox="0 0 9 6" fill="none">
      <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
)

const toOptions = (options) =>
  (options || []).map((item) => {
    if (Array.isArray(item)) return { value: item[0], label: item[1] ?? item[0] }
    if (item && typeof item === 'object') return { value: item.value, label: item.label ?? item.value }
    return { value: item, label: item }
  })

function Select({ value, options, onChange, ariaLabel, className = '' }) {
  return (
    <span className={`sel ${className}`}>
      <select value={value} aria-label={ariaLabel} onChange={(event) => onChange(event.target.value)}>
        {toOptions(options).map((option) => (
          <option key={String(option.value)} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <Chevron />
    </span>
  )
}

function Switch({ on, onChange, label }) {
  return (
    <button
      type="button"
      className={`switch ${on ? 'on' : ''}`}
      aria-pressed={on ? 'true' : 'false'}
      aria-label={label}
      onClick={() => onChange(!on)}
    >
      <i />
    </button>
  )
}

function Seg({ value, options, onChange, className = '' }) {
  return (
    <div className={`seg ${className}`}>
      {toOptions(options).map((option) => (
        <button
          type="button"
          key={String(option.value)}
          className={String(value) === String(option.value) ? 'on' : ''}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function SectionTitle({ children, className = '' }) {
  return <div className={`sectitle ${className}`}>{children}</div>
}

function Range({ value, min, max, step, onChange, suffix = '' }) {
  return (
    <div className="range">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <span className="rangeval">
        {typeof value === 'number' ? Number(value.toFixed(2)) : value}
        {suffix}
      </span>
    </div>
  )
}

function InfoIcon() {
  return (
    <span className="infoicon" aria-hidden="true">
      i
    </span>
  )
}

// ── 素材卡 ────────────────────────────────────────────────────────────────

function MaterialCard({ item, label, active, onRemove, onSelect }) {
  const [broken, setBroken] = useState(false)
  useEffect(() => {
    setBroken(false)
  }, [item.path])
  return (
    <div className={`mcard ${active ? 'sel' : ''}`} onClick={() => onSelect(item.path)} title={item.path}>
      <div className="mthumb">
        {broken || !item.path ? (
          <div className="mph" />
        ) : (
          <img
            src={thumbUrl(item.path)}
            alt={item.name}
            loading="lazy"
            onError={() => setBroken(true)}
          />
        )}
        <button
          type="button"
          className="mdel"
          aria-label="移除素材"
          onClick={(event) => {
            event.stopPropagation()
            onRemove(item.path)
          }}
        >
          ✕
        </button>
        <span className="mdur">{fmtDuration(item.duration, true)}</span>
      </div>
      <div className="mlabel">{label}</div>
    </div>
  )
}

// ── 字幕实时预览 ──────────────────────────────────────────────────────────

function SubtitlePreview({ subtitle, aspect }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const width = canvas.width
    const height = canvas.height
    const grad = ctx.createLinearGradient(0, 0, width, height)
    grad.addColorStop(0, '#191c22')
    grad.addColorStop(1, '#0d0f13')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, width, height)
    ctx.strokeStyle = 'rgba(255,255,255,.04)'
    ctx.lineWidth = 2
    ctx.strokeRect(1, 1, width - 2, height - 2)

    const ratio = Number(subtitle.ratio ?? (SUB_SIZES.find(([id]) => id === subtitle.size) || SUB_SIZES[1])[2])
    const size = Math.max(10, Math.round(height * ratio))
    const band = maskBand(subtitle)
    const masking = !!subtitle.maskOriginal
    const bandTop = Math.round(band.top * height)
    const bandHeight = Math.max(2, Math.round(band.height * height))
    const bandX = Math.round(clamp(band.insetX || 0, 0, 0.2) * width)
    const bandW = Math.max(2, width - bandX * 2)

    // 打码带示意（不是真实模糊）：灰黑半透明矩形 + 模糊横条/马赛克小方块 + 斜线纹理；左右留白不碰边框
    if (masking) {
      ctx.save()
      ctx.fillStyle = 'rgba(6,7,9,.82)'
      ctx.fillRect(bandX, bandTop, bandW, bandHeight)
      ctx.beginPath()
      ctx.rect(bandX, bandTop, bandW, bandHeight)
      ctx.clip()
      if (subtitle.maskMode === 'blur') {
        for (let y = bandTop; y < bandTop + bandHeight; y += 6) {
          ctx.fillStyle = `rgba(255,255,255,${0.012 + ((y / 6) % 3) * 0.012})`
          ctx.fillRect(bandX, y, bandW, 3)
        }
      } else {
        const cell = 20
        for (let y = bandTop; y < bandTop + bandHeight; y += cell) {
          for (let x = bandX; x < bandX + bandW; x += cell) {
            ctx.fillStyle = ((x / cell + y / cell) % 2 === 0) ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.03)'
            ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2)
          }
        }
      }
      ctx.strokeStyle = 'rgba(255,255,255,.12)'
      ctx.lineWidth = 6
      for (let x = bandX - bandHeight; x < bandX + bandW + bandHeight; x += 28) {
        ctx.beginPath()
        ctx.moveTo(x, bandTop + bandHeight)
        ctx.lineTo(x + bandHeight, bandTop)
        ctx.stroke()
      }
      ctx.restore()
      ctx.save()
      ctx.setLineDash([8, 6])
      ctx.strokeStyle = 'rgba(255,255,255,.3)'
      ctx.lineWidth = 2
      ctx.strokeRect(bandX + 1, bandTop + 1, bandW - 2, bandHeight - 2)
      ctx.restore()
      ctx.save()
      ctx.fillStyle = 'rgba(255,255,255,.6)'
      ctx.font = `600 ${Math.max(11, Math.round(height * 0.021))}px "Microsoft YaHei",sans-serif`
      ctx.textAlign = 'left'
      ctx.textBaseline = 'top'
      ctx.fillText(
        `原片字幕打码 · ${subtitle.maskMode === 'blur' ? '模糊' : '马赛克'} · ${maskRangeText(subtitle)} · 左右留白 ${Math.round((band.insetX || 0) * 100)}%`,
        bandX + 14,
        bandTop + 8
      )
      ctx.restore()
    }

    const anchorY =
      subtitle.position === 'top'
        ? height * 0.2
        : subtitle.position === 'middle'
          ? height * 0.5
          : subtitle.position === 'mask' && masking
            ? (band.top + band.height / 2 - 0.02) * height
            : height * 0.82
    const lines = subtitle.bilingual ? ['预览字幕：他推开门的时候', 'Preview: he pushed the door open'] : ['预览字幕：他推开门的时候']
    ctx.font = `700 ${size}px "Microsoft YaHei","PingFang SC",sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineJoin = 'round'
    ctx.miterLimit = 2
    ctx.lineWidth = Math.max(0, Number(subtitle.outline) || 0) * Math.max(0.8, size / 18)
    ctx.strokeStyle = subtitle.outlineColor || '#000000'
    ctx.fillStyle = subtitle.color || '#FFFFFF'
    lines.forEach((line, index) => {
      const y = anchorY + (index - (lines.length - 1) / 2) * size * 1.4
      if (ctx.lineWidth > 0) ctx.strokeText(line, width / 2, y)
      ctx.fillText(line, width / 2, y)
    })
    ctx.fillStyle = 'rgba(134,141,155,.75)'
    ctx.font = `400 ${Math.round(size * 0.42)}px "Microsoft YaHei",sans-serif`
    ctx.textAlign = 'left'
    ctx.fillText(`${aspect || '16:9'} · 字号 ${Math.round(ratio * 1000) / 10}% · 每行 ${subtitle.maxChars || 18} 字`, 14, height - 16)
  }, [subtitle, aspect])

  return <canvas ref={ref} className="subprev" width={1280} height={720} aria-label="字幕实时预览" />
}

// ── 主应用 ────────────────────────────────────────────────────────────────

// ── 选集数 → 解说时长（与 pipeline/skill_duanju/planner.py 的档位表一致）────────
// skill v3：档位按**成片**秒数；字数 = 成片 × (1 − 原片占比) × 4.5
const SKILL_RATE = 4.5
const SKILL_RATIO = 0.08
const EPISODE_TIERS = [
  [3, 120], [6, 180], [10, 300], [15, 360], [20, 420], [25, 420], [30, 480],
  [40, 600], [55, 660], [70, 780], [90, 900], [110, 960], [1e6, 1200]
]

function planForEpisodes(count) {
  const n = Number(count) || 0
  if (!n) return null
  const film = (EPISODE_TIERS.find(([limit]) => n <= limit) || EPISODE_TIERS[EPISODE_TIERS.length - 1])[1]
  const narration = film * (1 - SKILL_RATIO)
  const chars = Math.round(narration * SKILL_RATE)
  let template = '结果前置 → 立冲突 → 铺垫(物证) → 反转 → 断供 → 双线对照 → 代价 → 回收物证 → 留白'
  if (film <= 60) template = '结果前置 → 冲突 → 反转（单点爆）'
  else if (film <= 180) template = '结果前置 → 起因 → 冲突升级 → 反转 → 留白'
  else if (film <= 420) template = '结果前置 → 立冲突 → 铺垫(物证) → 反转 → 断供/决裂 → 代价 → 留白'
  return {
    episodes: n,
    seconds: film,          // 成片秒数
    narration: Math.round(narration),
    chars,
    ratio: SKILL_RATIO,
    clipSeconds: Math.round(film * SKILL_RATIO),
    template,
    parts: Math.max(1, Math.ceil(chars / 4200)),
    label: `${Math.floor(film / 60)} 分 ${String(film % 60).padStart(2, '0')} 秒`
  }
}

// ── 原片混剪页：纯原声、无解说，整片提速 ──────────────────────────────────────
function RecutPage({ notify, fail }) {
  const store = (key, fallback) => {
    try {
      const raw = localStorage.getItem('aiv.recut.' + key)
      return raw === null ? fallback : raw
    } catch (error) {
      return fallback
    }
  }
  const remember = (key, value) => {
    try { localStorage.setItem('aiv.recut.' + key, String(value)) } catch (error) { /* ignore */ }
  }
  const [dir, setDir] = useState(() => store('dir', ''))
  const [target, setTarget] = useState(() => Number(store('target', 210)))
  const [speed, setSpeed] = useState(() => Number(store('speed', 1.12)))
  const [segMin, setSegMin] = useState(() => Number(store('segMin', 5)))
  const [segMax, setSegMax] = useState(() => Number(store('segMax', 14)))
  const [busy, setBusy] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!busy) return undefined
    const started = Date.now()
    const timer = setInterval(() => setElapsed(Math.round((Date.now() - started) / 1000)), 500)
    return () => clearInterval(timer)
  }, [busy])

  const pickDir = async () => {
    try {
      const data = await api('/choose-folder', { method: 'POST', body: JSON.stringify({ initial: dir || '' }) })
      const picked = data?.path || data?.dir || (Array.isArray(data?.paths) ? data.paths[0] : '')
      if (picked) {
        setDir(picked)
        remember('dir', picked)
      }
    } catch (err) {
      fail('选文件夹失败：' + err.message)
    }
  }

  const run = async () => {
    if (!dir) {
      notify('先选一部剧的原片文件夹（里面放 1.mp4、2.mp4 这种分集）')
      return
    }
    setBusy(true)
    setError('')
    setResult(null)
    setElapsed(0)
    remember('target', target)
    remember('speed', speed)
    remember('segMin', segMin)
    remember('segMax', segMax)
    try {
      const data = await api('/recut', {
        method: 'POST',
        body: JSON.stringify({ dir, target, speed, segMin, segMax, mode: 'even' })
      })
      setResult(data)
      notify(`原片混剪完成：${data.clips} 段 / ${Math.round(data.duration)} 秒 / ${data.speed}×`)
    } catch (err) {
      setError(err.message)
      fail('原片混剪失败：' + err.message)
    } finally {
      setBusy(false)
    }
  }

  const srcSeconds = Math.round(target * speed)
  return (
    <>
      <div className="pane-card">
        <div className="vs-title">原片混剪 · 只用原声，不加解说</div>
        <div className="hint">
          选一部剧的原片文件夹，按集均匀取「连续段」，段内不切句子，整片提速后拼成一条成片。剧情不漏、不跳，靠提速压缩时长。
        </div>
        <div className="setgrid">
          <div className="frow">
            <label>原片文件夹</label>
            <div style={{ display: 'flex', gap: 8, flex: 1, minWidth: 0 }}>
              <input
                className="ti"
                style={{ flex: 1, minWidth: 0 }}
                value={dir}
                readOnly
                placeholder="点右边按钮，选一部剧的分集文件夹"
              />
              <button type="button" className="fbtn ghost" onClick={pickDir} disabled={busy}>选择文件夹</button>
            </div>
          </div>
          <div className="frow">
            <label>目标时长 {Math.round(target)} 秒</label>
            <div className="range">
              <input type="range" min={60} max={420} step={10} value={target}
                onChange={(event) => setTarget(Number(event.target.value))} disabled={busy} />
            </div>
          </div>
          <div className="frow">
            <label>提速 {Number(speed).toFixed(2)}×</label>
            <div className="range">
              <input type="range" min={1} max={1.4} step={0.02} value={speed}
                onChange={(event) => setSpeed(Number(event.target.value))} disabled={busy} />
            </div>
          </div>
          <div className="frow">
            <label>单段 {segMin}–{segMax} 秒</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input type="number" className="numinput" min={2} max={segMax} value={segMin}
                onChange={(event) => setSegMin(Number(event.target.value) || 5)} disabled={busy} />
              <input type="number" className="numinput" min={segMin} max={40} value={segMax}
                onChange={(event) => setSegMax(Number(event.target.value) || 14)} disabled={busy} />
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 12, alignItems: 'center' }}>
          <button type="button" className="fbtn primary" onClick={run} disabled={busy}>
            {busy ? `正在剪… ${elapsed}s` : '开始混剪'}
          </button>
          <span className="thint">源片约 {srcSeconds} 秒 → 成片约 {Math.round(target)} 秒</span>
        </div>
        {error ? <div className="hint" style={{ color: '#ff8a8a' }}>{error}</div> : null}
      </div>

      {result ? (
        <div className="pane-card">
          <div className="vs-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>成片：{result.clips} 段 / {Math.round(result.duration)} 秒 / {result.speed}×</span>
            <a className="fbtn ghost" href={result.url} target="_blank" rel="noreferrer">新窗口打开</a>
          </div>
          <video className="finalvideo" controls src={result.url} />
          <div className="hint">文件：{result.file}</div>
        </div>
      ) : null}
    </>
  )
}

function App() {
  const [boot, setBoot] = useState(null)
  const [models, setModels] = useState([])
  const [charsPerPoint, setCharsPerPoint] = useState(300)
  const [templates, setTemplates] = useState(TEMPLATES)
  const [projects, setProjects] = useState([])
  const [project, setProject] = useState(null)
  const [materials, setMaterials] = useState([])
  const [config, setConfig] = useState(DEFAULT_CONFIG)
  const [tab, setTab] = useState(readTab)
  const [status, setStatus] = useState(null)
  const [script, setScript] = useState(null)
  const [publish, setPublish] = useState(null)
  const [fallbackText, setFallbackText] = useState('')
  const [transcript, setTranscript] = useState(null)
  const [banner, setBanner] = useState('')
  const [toast, setToast] = useState('')
  const [busy, setBusy] = useState('')
  const [collapsed, setCollapsed] = useState(false)
  const [dir, setDir] = useState('')
  const [selPath, setSelPath] = useState('')
  const [ttsUrl, setTtsUrl] = useState('')
  const [ttsMsg, setTtsMsg] = useState('')
  const [bgmUrl, setBgmUrl] = useState('')
  const [bgmMsg, setBgmMsg] = useState('')
  const [customTemplates, setCustomTemplates] = useState(loadCustomTemplates)
  const [templateHint, setTemplateHint] = useState(false)
  const touched = useRef(false)

  const set = useCallback((patch) => setConfig((prev) => ({ ...prev, ...patch })), [])
  const setSub = useCallback(
    (patch) => setConfig((prev) => ({ ...prev, subtitle: { ...prev.subtitle, ...patch } })),
    []
  )
  // 打开打码时把默认「底部」字幕自动切到打码带内；关闭时从「跟随原字幕区」回到底部
  const toggleMaskOriginal = useCallback((value) => {
    setConfig((prev) => {
      const subtitle = { ...prev.subtitle, maskOriginal: !!value }
      if (value && subtitle.position === 'bottom') subtitle.position = 'mask'
      if (!value && subtitle.position === 'mask') subtitle.position = 'bottom'
      return { ...prev, subtitle }
    })
  }, [])

  const fail = useCallback((message) => {
    setBanner(String(message || '请求失败'))
  }, [])

  const notify = useCallback((message) => {
    setToast(String(message || ''))
  }, [])

  useEffect(() => {
    if (!banner) return undefined
    const timer = setTimeout(() => setBanner(''), 12000)
    return () => clearTimeout(timer)
  }, [banner])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onHash = () => setTab(readTab())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // 首屏：state / models / templates / projects，全部容错
  useEffect(() => {
    let alive = true
    ;(async () => {
      const state = await api('/state').catch((error) => {
        if (alive) fail('Host 未就绪：' + error.message)
        return null
      })
      if (!alive) return
      if (state) setBoot(state)
      const modelData = await apiSoft('/models', undefined, null)
      if (alive && modelData) {
        const list = Array.isArray(modelData.models) ? modelData.models : Array.isArray(modelData.data) ? modelData.data : []
        setModels(list.filter((item) => item && (item.id || item.name)))
        const tiers = Array.isArray(modelData.tiers) ? modelData.tiers : []
        const tier = tiers.find((item) => item && Number(item.charsPerPoint) > 0)
        if (tier) setCharsPerPoint(Number(tier.charsPerPoint))
      }
      const templateData = await apiSoft('/templates', undefined, null)
      if (alive && templateData && Array.isArray(templateData.templates) && templateData.templates.length) {
        setTemplates(
          TEMPLATES.map((base) => {
            const remote = templateData.templates.find((item) => item && item.id === base.id)
            return remote ? { ...base, ...remote, subtitle: remote.subtitle || base.subtitle, bgm: remote.bgm || base.bgm } : base
          })
        )
      }
      const projectData = await apiSoft('/projects', undefined, null)
      if (alive && projectData && Array.isArray(projectData.projects)) setProjects(projectData.projects)
    })()
    return () => {
      alive = false
    }
  }, [fail])

  const totalDuration = useMemo(
    () => materials.reduce((sum, item) => sum + (Number(item.duration) || 0), 0),
    [materials]
  )

  const running = !!status && RUN_PHASES.has(status.phase)
  const selectedMaterial = useMemo(() => materials.find((item) => item.path === selPath) || null, [materials, selPath])

  const tagText = useMemo(
    () => `#${STYLE_TAG[config.writingStyle] || '短剧'}#${config.copyStyle}`,
    [config.writingStyle, config.copyStyle]
  )

  const quality = QUALITY[config.indexQuality] || QUALITY.normal
  const autoChars = clamp(Math.round(totalDuration * 0.75), 600, 15000)

  const estimate = useMemo(() => {
    const minutes = totalDuration / 60
    const indexPoints = minutes > 0 ? Math.ceil(minutes * quality.ppm) : 0
    const custom = config.sourceMode === 'custom'
    const chars = custom
      ? countChars(config.customScript)
      : Number(config.targetChars) > 0
        ? Number(config.targetChars)
        : autoChars
    const unitChars = TEXT_MODEL_UNIT[config.textModelId] || charsPerPoint || 300
    const scriptPoints = custom ? 0 : Math.ceil(chars / unitChars) * (config.highQuality ? 2 : 1)
    const matchPoints = chars > 0 ? Math.ceil(chars / 200) * 3 : 0
    return {
      minutes,
      chars,
      indexPoints,
      scriptPoints,
      matchPoints,
      total: indexPoints + scriptPoints + matchPoints
    }
  }, [totalDuration, quality.ppm, config.sourceMode, config.customScript, config.targetChars, config.highQuality, autoChars])

  const scriptStats = useMemo(() => {
    const lines = scriptLines(script)
    const chars = lines.reduce((sum, line) => sum + countChars(line), 0)
    const target = Math.round(Number(script?.targetChars) || Number(config.targetChars) || 0) || autoChars
    return { lines, chars, target }
  }, [script, config.targetChars, autoChars])

  const openArtifacts = useMemo(() => {
    const list = Array.isArray(status?.artifacts) ? status.artifacts : Array.isArray(project?.artifacts) ? project.artifacts : []
    return list
      .map((item) => (typeof item === 'string' ? { path: item, name: item.split('/').pop() } : item))
      .filter((item) => item && item.path)
  }, [status, project])

  const videoArtifact = useMemo(
    () => openArtifacts.find((item) => /\.mp4$/i.test(item.path) || item.kind === 'video') || null,
    [openArtifacts]
  )

  const loadArtifacts = useCallback(async (id) => {
    if (!id) return
    const detail = await apiSoft(`/projects/${id}`, undefined, null)
    if (detail?.project) setProject((prev) => (prev && prev.id === id ? { ...prev, ...detail.project } : detail.project))
    const loadedScript = await fetchJson(`/projects/${id}/artifact/output/script.json`).catch(() => null)
    if (loadedScript) setScript(loadedScript)
    const loadedTranscript = await fetchJson(`/projects/${id}/artifact/output/transcript.json`).catch(() => null)
    if (loadedTranscript) setTranscript(loadedTranscript)
    const loadedPublish = await fetchJson(`/projects/${id}/artifact/output/publish.json`).catch(() => null)
      || await fetchJson(`/projects/${id}/publish`).catch(() => null)
    if (loadedPublish && loadedPublish.title) setPublish(loadedPublish)
  }, [])

  // 运行中每 1500ms 轮询 /status
  useEffect(() => {
    const id = project?.id
    if (!id || !running) return undefined
    let stopped = false
    const tick = async () => {
      const data = await apiSoft(`/projects/${id}/status`, undefined, null)
      if (stopped || !data?.state) return
      setStatus(data.state)
      const phase = data.state.phase
      if (phase === 'done' || phase === 'plan' || phase === 'failed') {
        if (phase !== 'failed') void loadArtifacts(id)
        const list = await apiSoft('/projects', undefined, null)
        if (!stopped && list && Array.isArray(list.projects)) setProjects(list.projects)
      }
    }
    const timer = setInterval(tick, 1500)
    tick()
    return () => {
      stopped = true
      clearInterval(timer)
    }
  }, [project?.id, running, loadArtifacts])

  // config / materials 落盘（切项目后首次不写）
  useEffect(() => {
    if (!project?.id) return undefined
    if (!touched.current) {
      touched.current = true
      return undefined
    }
    const id = project.id
    const timer = setTimeout(() => {
      api(`/projects/${id}/update`, {
        method: 'POST',
        body: JSON.stringify({ config, materials })
      }).catch(() => {})
    }, 700)
    return () => clearTimeout(timer)
  }, [config, materials, project?.id])

  const goTab = (id) => {
    setTab(id)
    try {
      window.history.replaceState(null, '', `#${id}`)
    } catch {
      /* hash 不可写时保持内存态 */
    }
  }

  const projectName = () => {
    const title = String(config.title || '').trim()
    if (title) return title
    const stamp = new Date().toLocaleString('zh-CN', { hour12: false }).replace(/[^\d]/g, '').slice(4, 12)
    return `AI解说-${stamp}`
  }

  // ── 素材 ────────────────────────────────────────────────────────────────
  // 所有原生目录/文件对话框都从「原片」起步：点开就该看见每部短剧的文件夹。
  const materialRoot = () => boot?.sourceDir || taskSource || ''

  const chooseFolderDialog = async (options) => {
    const opts = options || {}
    try {
      const data = await api('/choose-folder', {
        method: 'POST',
        body: JSON.stringify({
          initial: opts.initial || '',
          defaultDir: opts.defaultDir || '',
          description: opts.description || '选择文件夹'
        })
      })
      return data && data.path ? String(data.path) : ''
    } catch (error) {
      fail('目录选择不可用：' + error.message + '（Host 未提供 /choose-folder）')
      return ''
    }
  }

  // 选一部短剧的原片文件夹 → 落进输入框并直接扫描
  const pickMaterialFolder = async () => {
    const picked = await chooseFolderDialog({
      initial: dir || materialRoot(),
      defaultDir: materialRoot(),
      description: '选择素材文件夹（原片下的某一部短剧）'
    })
    if (!picked) return
    setDir(picked)
    await scan(picked)
  }

  const scan = async (target) => {
    const folder = String(target == null ? dir : target).trim()
    if (!folder) {
      fail('先填写素材目录，例如 D:\\短剧素材')
      goTab('materials')
      return
    }
    setBusy('scan')
    try {
      const data = await api('/scan', {
        method: 'POST',
        body: JSON.stringify({ dir: folder, recursive: true })
      })
      const list = normalizeMaterials(data.materials)
      if (!list.length) fail('该目录下没有找到视频文件（mp4/mov/mkv/avi/wmv/flv/webm/m4v/ts）')
      else {
        setMaterials(list)
        const total = Number(data.total || list.length)
        const cap = Number(data.limit || list.length)
        if (data.truncated && total > list.length) {
          notify(`扫描到 ${list.length} 个素材（这一层共 ${total} 集，单批上限 ${cap}）· 请选到具体那一部再扫`)
        } else {
          notify(`扫描到 ${list.length} 个素材 · ${fmtSpoken(list.reduce((sum, item) => sum + item.duration, 0))}`)
        }
      }
    } catch (error) {
      fail('扫描失败：' + error.message)
    } finally {
      setBusy('')
    }
  }

  const pickFiles = async (initial) => {
    try {
      const data = await api('/choose-files', {
        method: 'POST',
        body: JSON.stringify({ initial: initial || dir || '', defaultDir: materialRoot() })
      })
      return Array.isArray(data.paths) ? data.paths : []
    } catch (error) {
      fail('文件选择不可用：' + error.message + '（Host 未提供 /choose-files）')
      return []
    }
  }

  const pickOneFile = async (initial, kind) => {
    try {
      const payload = {
        initial: initial || '',
        defaultDir: kind === 'audio' ? '' : dir || materialRoot(),
        kind: kind || 'video'
      }
      // 音乐文件跟原片没关系：让对话框沿用系统上次的位置，别每次都拽回原片
      if (kind === 'audio') payload.fallback = null
      const data = await api('/choose-file', {
        method: 'POST',
        body: JSON.stringify(payload)
      })
      const picked = data?.path || (Array.isArray(data?.paths) ? data.paths[0] : '')
      return picked || ''
    } catch (error) {
      fail('文件选择不可用：' + error.message + '（Host 未提供 /choose-file）')
      return ''
    }
  }

  const addFiles = async () => {
    setBusy('add')
    try {
      const paths = await pickFiles(dir)
      if (!paths.length) return
      const added = []
      for (const path of paths) {
        const data = await apiSoft('/scan', { method: 'POST', body: JSON.stringify({ dir: path }) }, null)
        if (data && Array.isArray(data.materials)) added.push(...normalizeMaterials(data.materials))
      }
      if (!added.length) {
        fail('添加失败：无法读取所选文件（可能是 Host /scan 不支持单文件路径）')
        return
      }
      setMaterials((prev) => {
        const map = new Map(prev.map((item) => [item.path, item]))
        added.forEach((item) => map.set(item.path, item))
        return Array.from(map.values())
      })
      notify(`已添加 ${added.length} 个素材`)
    } finally {
      setBusy('')
    }
  }

  const removeMaterial = (path) => {
    setMaterials((prev) => prev.filter((item) => item.path !== path))
    setSelPath((prev) => (prev === path ? '' : prev))
  }

  const chooseExportDir = async () => {
    const picked = await chooseFolderDialog({
      initial: config.exportDir || '',
      defaultDir: boot?.outputDir || '',
      description: '选择成片导出文件夹'
    })
    if (picked) {
      set({ exportDir: picked })
      notify('导出路径已更新')
    } else {
      notify('未选择导出路径')
    }
  }

  // ── 项目 ────────────────────────────────────────────────────────────────
  const ensureProject = async (nameOverride) => {
    const name = nameOverride || projectName()
    if (project?.id) {
      const data = await api(`/projects/${project.id}/update`, {
        method: 'POST',
        body: JSON.stringify({ name, config, materials })
      })
      if (data?.project) setProject((prev) => ({ ...prev, ...data.project }))
      return { ...project, name }
    }
    const data = await api('/projects', {
      method: 'POST',
      body: JSON.stringify({ name, config: { ...config, title: config.title || name }, materials })
    })
    const created = data.project
    setProject(created)
    setProjects((prev) => [
      { id: created.id, name: created.name, materials: materials.length, status: 'created', updatedAt: created.updatedAt },
      ...prev.filter((item) => item.id !== created.id)
    ])
    return created
  }

  const openProject = async (id) => {
    if (!id) return
    setBusy('open')
    try {
      const data = await api(`/projects/${id}`)
      const next = data.project || null
      setProject(next)
      setMaterials(normalizeMaterials(next?.materials))
      setConfig(withDefaults(next?.config))
      setScript(null)
      setTranscript(null)
      setSelPath('')
      touched.current = false
      // 内存里的 job 可能为空（Host 重启过）；/status 会回落到 job.json，用它恢复进度
      const live = data.job && data.job.phase && data.job.phase !== 'idle' ? data.job : null
      const saved = live ? null : await apiSoft(`/projects/${id}/status`, undefined, null)
      const restored = live || (saved && saved.state ? saved.state : data.job || null)
      setStatus(restored)
      await loadArtifacts(id)
      notify(`已打开项目：${next?.name || id}`)
    } catch (error) {
      fail('打开项目失败：' + error.message)
    } finally {
      setBusy('')
    }
  }

  const newProject = () => {
    setProject(null)
    setStatus(null)
    setScript(null)
    setTranscript(null)
    setSelPath('')
    setConfig((prev) => withDefaults({ ...DEFAULT_CONFIG, title: '', model: prev.model }))
    notify('已切换为新建项目')
  }

  const removeProject = async () => {
    if (!project?.id) return
    if (!window.confirm(`删除项目「${project.name}」及其全部产物？`)) return
    try {
      await api(`/projects/${project.id}`, { method: 'DELETE' })
      setProjects((prev) => prev.filter((item) => item.id !== project.id))
      setProject(null)
      setStatus(null)
      setScript(null)
      setTranscript(null)
      notify('项目已删除')
    } catch (error) {
      fail('删除失败：' + error.message)
    }
  }

  const cancelRun = async () => {
    if (!project?.id) return
    try {
      await api(`/projects/${project.id}/cancel`, { method: 'POST' })
      notify('已请求取消任务')
    } catch (error) {
      fail('取消失败：' + error.message)
    }
  }

  // ── 星图任务 ──────────────────────────────────────────────────────────
  const [tasks, setTasks] = useState([])
  const [taskText, setTaskText] = useState('')
  const [taskMsg, setTaskMsg] = useState('')
  const [taskSource, setTaskSource] = useState('')

  const loadTasks = async () => {
    try {
      const data = await api('/tasks')
      setTasks(Array.isArray(data.tasks) ? data.tasks : [])
      if (data.sourceDir) {
        setTaskSource(data.sourceDir)
        setDir((prev) => prev || data.sourceDir)
      }
    } catch (error) {
      setTaskMsg('任务列表读取失败：' + error.message)
    }
  }

  // 素材页一打开就站在原片：输入框预填，目录/文件对话框也从这里起步。
  useEffect(() => {
    if (boot?.sourceDir) setDir((prev) => prev || boot.sourceDir)
  }, [boot])

  useEffect(() => {
    void loadTasks()
  }, [])

  const addTask = async () => {
    if (!taskText.trim()) {
      setTaskMsg('先粘贴星图任务页的内容（标题 + 网盘链接）')
      return
    }
    try {
      const data = await api('/tasks', { method: 'POST', body: JSON.stringify({ text: taskText }) })
      setTaskText('')
      setTaskMsg(`已加入任务：${data.task.title}${data.task.shareUrl ? '' : '（没识别到网盘链接）'}`)
      await loadTasks()
    } catch (error) {
      setTaskMsg('添加失败：' + error.message)
    }
  }

  const taskAction = async (task, action, label) => {
    try {
      const data = await api(`/tasks/${task.id}/${action}`, { method: 'POST' })
      setTaskMsg(`${label}：${data.task?.note || '已完成'}`)
      await loadTasks()
    } catch (error) {
      setTaskMsg(`${label}失败：` + error.message)
      fail(`${label}失败：` + error.message)
    }
  }

  const removeTask = async (task) => {
    await api(`/tasks/${task.id}`, { method: 'DELETE' }).catch(() => null)
    await loadTasks()
  }

  // ── 任务流程：素材 → 脚本 → BGM → 成片（全部在界面上可见）──────────────
  const [flows, setFlows] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dsh-task-flows') || '{}') } catch { return {} }
  })

  const setFlow = (id, patch) => setFlows((prev) => {
    const next = { ...prev, [id]: { ...(prev[id] || {}), ...patch } }
    try { localStorage.setItem('dsh-task-flows', JSON.stringify(next)) } catch { /* ignore */ }
    return next
  })

  const flowsRef = useRef(flows)
  useEffect(() => { flowsRef.current = flows }, [flows])

  const [autoRun, setAutoRun] = useState(() => localStorage.getItem('dsh-task-autorun') !== '0')
  const autoRunRef = useRef(autoRun)
  useEffect(() => {
    autoRunRef.current = autoRun
    try { localStorage.setItem('dsh-task-autorun', autoRun ? '1' : '0') } catch { /* ignore */ }
  }, [autoRun])

  const renderProject = async (projectId, preset, cover) => {
    await api(`/projects/${projectId}/update`, {
      method: 'POST',
      body: JSON.stringify({
        config: { ...TASK_CONFIG, coverPoster: cover || '', bgmMode: 'builtin', bgmPreset: preset }
      })
    })
    await api(`/projects/${projectId}/resume`, { method: 'POST' })
  }

  // 任务卡自己盯项目状态：不依赖当前打开的是哪个项目，切页也不会卡在「出脚本中」
  useEffect(() => {
    if (tab !== 'tasks') return undefined
    let stopped = false
    const tick = async () => {
      const entries = Object.entries(flowsRef.current).filter(([, flow]) => flow?.projectId)
      for (const [taskId, flow] of entries) {
        if (stopped) return
        try {
          const data = await api(`/projects/${flow.projectId}/status`)
          const state = data?.state || {}
          const phase = state.phase
          if (phase === 'review') {
            const scriptData = await api(`/projects/${flow.projectId}/script`).catch(() => null)
            const lines = scriptData?.lines || []
            const bgm = flow.bgm || autoBgm(lines.join(''))
            if (flow.step !== 'review') {
              const task = tasks.find((item) => item.id === taskId) || {}
              setFlow(taskId, {
                step: 'review',
                bgm,
                message: `脚本好了（${lines.length} 句）→ 看脚本，确认后出视频`
              })
              // 自动出片：脚本一好就按推荐 BGM 直接渲染（可在任务页关掉）
              if (autoRunRef.current && !flow.autoStarted) {
                setFlow(taskId, { autoStarted: true, step: 'rendering', message: `自动出片：BGM「${BGM_LABEL[bgm]}」` })
                void renderProject(flow.projectId, bgm, task.cover || '').catch((error) => {
                  setFlow(taskId, { step: 'review', message: '自动出片失败：' + error.message })
                })
              }
            }
          } else if (phase === 'failed') {
            const reason = String(state.error || state.message || '').trim().split('\n').pop()
            if (flow.step !== '') setFlow(taskId, { step: '', message: '失败：' + reason })
          } else if (phase === 'done') {
            if (flow.step !== 'done') setFlow(taskId, { step: 'done', message: '成片好了，去「素材」页看' })
          } else if (phase === 'idle') {
            // Host 结束后会把状态清成 idle：先看有没有成片，再看有没有脚本
            const detail = await api(`/projects/${flow.projectId}`).catch(() => null)
            const artifacts = detail?.project?.artifacts || []
            const hasVideo = artifacts.some((item) => /\.mp4$/i.test(item?.path || item?.name || ''))
            if (hasVideo && flow.step !== 'done') {
              setFlow(taskId, { step: 'done', message: '成片已在，点「看成片」' })
              continue
            }
            const scriptData = await api(`/projects/${flow.projectId}/script`).catch(() => null)
            const lines = scriptData?.lines || []
            if (lines.length) {
              if (flow.step !== 'review' && flow.step !== 'rendering') {
                setFlow(taskId, {
                  step: 'review',
                  bgm: flow.bgm || autoBgm(lines.join('')),
                  message: `脚本已在（${lines.length} 句）→ 看脚本，确认后出视频`
                })
              }
            } else if (flow.step === 'scripting') {
              setFlow(taskId, { step: '', message: '项目没在跑，点「导入并解说」重来' })
            }
          }
        } catch { /* 单次失败忽略，下轮再试 */ }
      }
    }
    void tick()
    const timer = setInterval(tick, 5000)
    return () => { stopped = true; clearInterval(timer) }
  }, [tab])

  const flowStateOf = (task, flow, index) => {
    const order = { importing: 0, scripting: 1, review: 2, rendering: 3, done: 4 }
    if (!flow?.projectId) return ''
    const at = order[flow.step] ?? 0
    if (index < at) return 'done'
    if (index === at) return 'active'
    return ''
  }

  const autoBgm = (text) => {
    const body = String(text || '')
    if (/复仇|打脸|离婚|背叛|渣|撕|耳光|跪下/.test(body)) return 'tension'
    if (/甜|宠|心动|吻|告白|结婚|抱/.test(body)) return 'warm'
    if (/悬疑|秘密|线索|真相|凶手|阴谋/.test(body)) return 'pulse'
    return 'tension'
  }

  const episodeOf = (name) => {
    const stem = String(name || '').replace(/\.[^.]+$/, '')
    const match = stem.match(/第\s*(\d{1,4})\s*集/) || stem.match(/\bEP?\s*(\d{1,4})\b/i) || stem.match(/^(\d{1,4})[_\-\s.]/)
    return match ? Number(match[1]) : null
  }

  const parseEpisodeSpec = (spec) => {
    const wanted = new Set()
    for (const part of String(spec || '').split(/[,，、;；\s]+/).filter(Boolean)) {
      const range = part.match(/^(\d{1,4})\s*[-~至]\s*(\d{1,4})$/)
      if (range) {
        const low = Number(range[1])
        const high = Number(range[2])
        for (let value = Math.min(low, high); value <= Math.max(low, high); value += 1) wanted.add(value)
      } else if (/^\d{1,4}$/.test(part)) {
        wanted.add(Number(part))
      }
    }
    return wanted
  }

  const filterBySelection = (items, spec) => {
    const wanted = parseEpisodeSpec(spec)
    if (!wanted.size) return items
    const picked = items.filter((item) => wanted.has(episodeOf(item.name || item.path)))
    return picked.length ? picked : items
  }

  const startFlow = async (task) => {
    let dir = task.folder || ''
    const selection = String(flows[task.id]?.select || '').trim()
    try {
      if (!dir) {
        // 任务里没有原片目录 → 让用户直接选，别把 500 甩给他
        const picked = await chooseFolderDialog({
          title: '选择这部剧的原片文件夹',
          description: '里面放 第1集.mp4 / 第2集.mp4 这样的文件'
        })
        if (!picked) {
          setFlow(task.id, { step: '', message: '已取消：没有选择原片目录' })
          return
        }
        dir = picked
        setTasks((prev) => prev.map((item) => (item.id === task.id ? { ...item, folder: picked } : item)))
        // 宿主没有 /tasks/save，本地 state 已更新，本次导入够用
      }
      setFlow(task.id, { step: 'importing', message: '扫描原片目录…' })
      const scan = await api('/scan', { method: 'POST', body: JSON.stringify({ dir, recursive: true, limit: 80 }) })
      const all = (scan.materials || []).filter((item) => (item.duration || 0) > 1)
      const materials = filterBySelection(all, selection)
      if (!materials.length) throw new Error(`没扫到视频：${dir}`)
      const created = await api('/projects', {
        method: 'POST',
        body: JSON.stringify({
          name: selection ? `${task.title}（${selection}）` : task.title,
          config: { ...TASK_CONFIG, coverPoster: task.cover || '', episodeSelection: selection },
          materials
        })
      })
      const project = created.project
      setProject(project)
      // 素材栏是独立 state，必须显式灌进去，否则页面看着是「没导入」
      setMaterials(normalizeMaterials(project.materials || materials))
      const scope = selection ? `选集 ${selection}：${materials.length}/${all.length} 集` : `${materials.length} 个素材`
      setStatus({ phase: 'starting', progress: 1, message: `已导入 ${scope}`, log: [], artifacts: [] })
      setTab('materials')
      setFlow(task.id, {
        step: 'scripting',
        projectId: project.id,
        materials: materials.length,
        message: `已导入 ${scope} 到素材栏，正在出脚本`
      })
      await api(`/projects/${project.id}/run`, { method: 'POST', body: JSON.stringify({ mode: 'review' }) })
      await loadArtifacts(project.id)
    } catch (error) {
      setFlow(task.id, { step: '', message: '失败：' + error.message })
      fail('导入失败：' + error.message)
    }
  }

  const cycleBgm = (task) => {
    const flow = flows[task.id] || {}
    const order = ['tension', 'warm', 'pulse']
    const next = order[(order.indexOf(flow.bgm || 'tension') + 1) % order.length]
    setFlow(task.id, { bgm: next, message: `BGM：${BGM_LABEL[next]}（自动推荐，可换）` })
  }

  const renderFlow = async (task) => {
    const flow = flows[task.id] || {}
    if (!flow.projectId) return
    const preset = flow.bgm || 'tension'
    try {
      // 只补封面/（可选）BGM，不动用户在配音页、基本页改过的配置
      const detail = await api(`/projects/${flow.projectId}`).catch(() => null)
      const current = detail?.project?.config || { ...TASK_CONFIG }
      const next = { ...current, coverPoster: task.cover || current.coverPoster || '' }
      if (flow.bgm) {
        next.bgmMode = 'builtin'
        next.bgmPreset = flow.bgm
      }
      await api(`/projects/${flow.projectId}/update`, { method: 'POST', body: JSON.stringify({ config: next }) })
      setFlow(task.id, { step: 'rendering', message: flow.bgm ? `按「${BGM_LABEL[preset]}」BGM 出片` : '出视频中…' })
      setProject({ id: flow.projectId, name: task.title })
      setStatus({ phase: 'starting', progress: 1, message: '出视频中…', log: [], artifacts: [] })
      setTab('materials')
      await api(`/projects/${flow.projectId}/resume`, { method: 'POST' })
    } catch (error) {
      setFlow(task.id, { step: 'review', message: '出视频失败：' + error.message })
      fail('出视频失败：' + error.message)
    }
  }

  useEffect(() => {
    const phase = status?.phase
    const projectId = project?.id
    if (!projectId || !phase) return
    setFlows((prev) => {
      let changed = false
      const next = { ...prev }
      for (const [taskId, flow] of Object.entries(prev)) {
        if (flow.projectId !== projectId) continue
        const ready = phase === 'review' || (!running && (script?.lines?.length || 0) > 0)
        if (ready && flow.step !== 'review' && flow.step !== 'done') {
          const bgm = flow.bgm || autoBgm((script?.lines || []).map((line) => line.text || line).join(''))
          next[taskId] = { ...flow, step: 'review', bgm, message: `脚本好了（${script?.lines?.length || 0} 句）→ 看脚本，确认后出视频` }
          changed = true
        }
        if (phase === 'done' && flow.step !== 'done') {
          next[taskId] = { ...flow, step: 'done', message: '成片好了，去「素材」页看' }
          changed = true
        }
        if (phase === 'failed' && flow.step !== '') {
          next[taskId] = { ...flow, step: '', message: '失败：' + (status?.message || '') }
          changed = true
        }
      }
      return changed ? next : prev
    })
  }, [status?.phase, project?.id, script?.lines, running])

  useEffect(() => {
    if (tab === 'tasks') void loadTasks()
  }, [tab])

  // ── 脚本预览：人工改稿 → 保存 → 沉淀易错点 → 确认开渲 ──────────────────
  const [scriptTitle, setScriptTitle] = useState('')
  const [scriptText, setScriptText] = useState('')
  const [scriptInfo, setScriptInfo] = useState('')
  const [learned, setLearned] = useState([])

  // 切项目时清空上一个项目的稿子：否则脚本页会一直显示上一部剧（实测：选了重生七零，看到的是辞却侯门）
  useEffect(() => {
    setScriptText('')
    setScriptTitle('')
    setScriptInfo('')
    setPublish(null)
    setTranscript(null)
  }, [project?.id])

  const loadScript = async () => {
    if (!project?.id) {
      fail('先创建或打开一个项目')
      return
    }
    try {
      const data = await api(`/projects/${project.id}/script`)
      const lines = Array.isArray(data.lines) ? data.lines : []
      setScriptTitle(data.title || '')
      setScriptText(lines.join('\n'))
      setScriptInfo(`已载入 ${lines.length} 句 / ${data.chars || 0} 字${data.editedAt ? '（人工改过）' : ''}`)
      notify('脚本已载入')
    } catch (error) {
      fail('读取脚本失败：' + error.message)
    }
  }

  // 切到脚本页：跑完自动载入稿子；没跑就先把已有脚本拉出来
  useEffect(() => {
    if (tab !== 'script' || !project?.id) return
    if (running) return
    if (scriptText.trim()) return
    void loadScript()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, project?.id, running, status?.phase])

  const saveScript = async (silent = false) => {
    if (!project?.id) {
      fail('先创建或打开一个项目')
      return null
    }
    const lines = scriptText.split('\n').map((text) => text.trim()).filter(Boolean)
    if (!lines.length) {
      fail('脚本为空')
      return null
    }
    try {
      const res = await api(`/projects/${project.id}/script`, {
        method: 'POST',
        body: JSON.stringify({ title: scriptTitle, lines })
      })
      setLearned(Array.isArray(res.learned) ? res.learned : [])
      setScriptInfo(`已保存 ${lines.length} 句 / ${lines.join('').length} 字 · 本次改动 ${res.changed || 0} 处`)
      if (!silent) notify(`已保存：改动 ${res.changed || 0} 处，沉淀 ${res.learned?.length || 0} 条易错点`)
      return res
    } catch (error) {
      fail('保存脚本失败：' + error.message)
      return null
    }
  }

  const confirmRender = async () => {
    const saved = await saveScript(true)
    if (!saved) return
    try {
      await api(`/projects/${project.id}/resume`, { method: 'POST' })
      setStatus((prev) => ({ ...(prev || {}), phase: 'starting', progress: 1, message: '按人工稿开渲' }))
      notify('已提交渲染')
    } catch (error) {
      fail('开渲失败：' + error.message)
    }
  }

  const startRun = async (mode) => {
    if (!materials.length) {
      fail('请先添加素材：切到「素材」标签填写目录后扫描，或点「添加文件」')
      goTab('materials')
      return
    }
    const effective = config.sourceMode === 'script_only' ? 'plan' : mode
    const count = clamp(Math.round(Number(config.projectCount) || 1), 1, 10)
    setBusy(effective)
    setStatus({ phase: 'starting', progress: 0, message: '正在创建项目…', log: [], artifacts: [] })
    let currentId = project?.id || ''
    try {
      if (count > 1 && effective === 'full') {
        await startBatch(count, effective)
      } else {
        const current = await ensureProject()
        currentId = current.id
        await api(`/projects/${current.id}/run`, {
          method: 'POST',
          body: JSON.stringify({ mode: effective, config, materials })
        })
        setStatus((prev) => ({ ...(prev || {}), phase: 'starting', progress: 1, message: '启动管线' }))
      }
      const list = await apiSoft('/projects', undefined, null)
      if (list && Array.isArray(list.projects)) setProjects(list.projects)
    } catch (error) {
      const raw = String(error?.message || error)
      let live = null
      if (currentId) {
        const res = await api(`/projects/${currentId}/status`).catch(() => null)
        live = res && res.state ? res.state : null
      }
      if (live && RUN_PHASES.has(live.phase)) {
        // 409 的常见原因其实是「该项目已经有任务在跑」，不是旧记录：
        // 这时把真实进度显示出来，并提示可取消，避免误导重启。
        setStatus(live)
        fail(
          `该项目正在生成中（${live.phase} ${Math.round(Number(live.progress) || 0)}%）：` +
            `${live.message || '处理中'}。请等待进度更新；如需重新生成，先在运行日志里点「取消任务」。`
        )
      } else {
        setStatus(null)
        if (/409|任务正在运行/.test(raw)) {
          fail(
            '启动失败：Host 仍记录该项目有任务在跑，但实际已无进程（陈旧记录）。' +
              '请完全退出并重启 DSH Desktop 后再试，或直接新建一个项目生成。'
          )
        } else {
          fail('启动失败：' + raw)
        }
      }
    } finally {
      setBusy('')
    }
  }

  const startBatch = async (count, mode) => {
    const name = projectName()
    try {
      const data = await api('/batch', {
        method: 'POST',
        body: JSON.stringify({ name, config, materials, count })
      })
      const list = Array.isArray(data.projects) ? data.projects : []
      setProjects((prev) => [...list.map((item) => ({ ...item, materials: materials.length, status: 'running' })), ...prev])
      if (list[0]) {
        setProject({ ...list[0], config, materials })
        setStatus({ phase: 'starting', progress: 0, message: `批量排队 ${list.length} 个项目`, log: [], artifacts: [] })
      }
      notify(`已提交 ${list.length || count} 个项目的批量任务`)
    } catch (error) {
      notify('批量接口不可用，改用逐个创建…')
      let first = null
      for (let index = 0; index < count; index += 1) {
        const created = await api('/projects', {
          method: 'POST',
          body: JSON.stringify({ name: `${name}（${index + 1}）`, config, materials })
        })
        await api(`/projects/${created.project.id}/run`, {
          method: 'POST',
          body: JSON.stringify({ mode, config, materials })
        })
        if (!first) first = created.project
      }
      if (first) {
        setProject(first)
        setStatus({ phase: 'starting', progress: 0, message: `已创建 ${count} 个项目（逐条排队）`, log: [], artifacts: [] })
      }
    }
  }

  // ── 试听 ────────────────────────────────────────────────────────────────
  const previewTts = async () => {
    setTtsMsg('正在合成试听…')
    try {
      const data = await api('/tts/preview', {
        method: 'POST',
        body: JSON.stringify({
          text: '这句话用来试听当前配音效果，音色、语速、音量与音调都会生效。',
          voice: config.voice,
          rate: config.rate,
          pitch: config.pitch,
          volume: config.volume
        })
      })
      const url = data?.url || ''
      if (!url) throw new Error('返回中没有 url')
      setTtsUrl(mediaUrl(url))
      setTtsMsg('')
    } catch (error) {
      setTtsUrl('')
      setTtsMsg(`试听不可用：${error.message}（Host 未提供 /tts/preview 时属预期）`)
    }
  }

  const previewBgm = async () => {
    setBgmMsg('正在合成试听…')
    try {
      const data = await api('/bgm/preview', {
        method: 'POST',
        body: JSON.stringify({ preset: config.bgmPreset, volume: config.bgmVolume, seconds: 8 })
      })
      const url = data?.url || ''
      if (!url) throw new Error('返回中没有 url')
      setBgmUrl(mediaUrl(url))
      setBgmMsg('')
    } catch (error) {
      setBgmUrl('')
      setBgmMsg(`试听不可用：${error.message}（Host 未提供 /bgm/preview 时属预期）`)
    }
  }

  // ── 模板 ────────────────────────────────────────────────────────────────
  const templateOptions = useMemo(
    () => [
      ...templates.map((item) => [item.id, item.name]),
      ...customTemplates.map((item) => [`custom:${item.id}`, item.name])
    ],
    [templates, customTemplates]
  )

  const applyTemplate = (value) => {
    const applySubPatch = (subtitlePatch) => {
      const patch = { ...(subtitlePatch || {}) }
      // 打码开启时，模板的字幕位置不应把字幕移回底部，保持「跟随原字幕区」
      if (patch.position && config.subtitle.maskOriginal) patch.position = 'mask'
      setSub(patch)
    }
    if (String(value).startsWith('custom:')) {
      const found = customTemplates.find((item) => `custom:${item.id}` === value)
      if (found) {
        set({ template: value })
        if (found.subtitle) applySubPatch(found.subtitle)
        const patch = normalizeTemplateBgm(found.bgm)
        if (patch) set(patch)
        notify(`已套用自定义模板「${found.name}」`)
      }
      return
    }
    const found = templates.find((item) => item.id === value)
    set({ template: value })
    if (found?.subtitle && Object.keys(found.subtitle).length) applySubPatch(found.subtitle)
    const patch = normalizeTemplateBgm(found?.bgm)
    if (patch) set(patch)
    if (value !== 'none') notify(`已套用模板「${found?.name || value}」：字幕样式与 BGM 预设已覆盖`)
  }

  const saveCustomTemplate = () => {
    const next = [
      {
        id: `t${Date.now().toString(36)}`,
        name: `自定义模板 ${customTemplates.length + 1}`,
        subtitle: { ...config.subtitle },
        bgm: {
          bgmMode: config.bgmMode,
          bgmPreset: config.bgmPreset,
          bgmVolume: config.bgmVolume,
          bgmFadeIn: config.bgmFadeIn,
          bgmFadeOut: config.bgmFadeOut,
          bgmDuck: config.bgmDuck
        }
      },
      ...customTemplates
    ].slice(0, 8)
    setCustomTemplates(next)
    try {
      window.localStorage.setItem(CUSTOM_TEMPLATES_KEY, JSON.stringify(next))
    } catch {
      /* localStorage 不可用时仅内存生效 */
    }
    notify(`已保存「${next[0].name}」到本地模板`)
  }

  const modelOptions = useMemo(() => {
    if (!models.length) return [[config.model, config.model || 'deepseek-account/deepseek-flash']]
    return models.map((item) => [item.id || item.name, item.name || item.id])
  }, [models, config.model])

  const subtitleOptions = SUBTITLE_MODES

  const materialLabel = SUBTITLE_MODE_LABEL[config.subtitleMode] || '自动识别字幕'

  // ── 渲染 ────────────────────────────────────────────────────────────────
  return (
    <div className={`app ${collapsed ? 'collapsed' : ''}`}>
      <aside className="sidebar">
        {collapsed ? (
          <button type="button" className="expandbtn" aria-label="展开设置栏" onClick={() => setCollapsed(false)}>
            ☰
          </button>
        ) : (
          <>
            <div className="sb-head">
              <button type="button" className="sb-back" aria-label="收起设置栏" onClick={() => setCollapsed(true)}>
                ‹
              </button>
              <h1 className="sb-title">AI 智能视频解说</h1>
              <div className="sb-sub">适合短剧、影视、纪录片、科普视频，一键生成解说成片</div>
              <button
                type="button"
                className="sb-tut"
                onClick={() => {
                  window.open('https://www.bilibili.com', '_blank', 'noreferrer')
                  notify('教程待接入')
                }}
              >
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="1" y="3" width="14" height="10" rx="2.4" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M6.6 6.2l3.2 1.8-3.2 1.8V6.2z" fill="currentColor" />
                </svg>
                视频教程
              </button>
            </div>

            <div className="titlebar">
              <input
                value={config.title || ''}
                placeholder="请输入项目标题"
                aria-label="项目标题"
                onChange={(event) => set({ title: event.target.value })}
              />
              <span className="tags">{tagText}</span>
            </div>

            <section className="card">
              <h2 className="card-title">文案来源</h2>
              <div className="srcs">
                {[
                  ['custom', '自定义', '使用您输入的视频解说文案，AI分析素材内容，一键匹配画面'],
                  ['auto', 'AI自动解说', 'AI自动分析素材内容，撰写合适的解说文案，并匹配画面'],
                  ['script_only', '仅生成文案', 'AI自动分析素材内容，将仅创建项目，并生成解说文案']
                ].map(([id, title, desc]) => (
                  <div
                    key={id}
                    className={`srccard ${config.sourceMode === id ? 'on' : ''}`}
                    role="button"
                    tabIndex={0}
                    onClick={() => set({ sourceMode: id })}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') set({ sourceMode: id })
                    }}
                  >
                    <b>{title}</b>
                    <span className="srcdesc">{desc}</span>
                    {config.sourceMode === id ? <i className="tick">✓</i> : null}
                  </div>
                ))}
              </div>
              {config.sourceMode === 'custom' ? (
                <textarea
                  className="ta"
                  style={{ marginTop: 10 }}
                  placeholder="粘贴/输入解说文案，按句号、问号或换行分句"
                  value={config.customScript}
                  onChange={(event) => set({ customScript: event.target.value })}
                />
              ) : null}
            </section>

            <section className="card">
              <span className="lbl">解说模式</span>
              <Seg
                value={config.narrationMode}
                onChange={(value) => set({ narrationMode: value })}
                options={[['full', '全解说'], ['insert', '原片穿插']]}
              />

              <span className="lbl">时间线模式</span>
              <Seg
                value={config.timelineMode || 'normal'}
                onChange={(value) => set({ timelineMode: value })}
                options={[['normal', '普通'], ['source_locked', '固定时长（单素材）']]}
              />
              {config.narrationMode === 'insert' ? (
                <>
                  <span className="lbl">原片穿插密度</span>
                  <Select
                    value={config.addOriginalDensity || 'auto'}
                    onChange={(value) => set({ addOriginalDensity: value })}
                    options={[['auto', '自动'], ['low', '低'], ['middle', '中'], ['high', '高']]}
                    ariaLabel="原片穿插密度"
                  />
                </>
              ) : null}

              <SectionTitle>制作风格</SectionTitle>
              <span className="lbl">题材</span>
              <Select
                value={config.genre || 'drama'}
                onChange={(value) => set({ genre: value })}
                options={GENRES.map(([id, name]) => [id, name])}
                ariaLabel="题材"
              />
              <div className="descbox">
                {(GENRES.find(([id]) => id === (config.genre || 'drama')) || GENRES[0])[2]}
              </div>
              <span className="lbl">写作手法</span>
              <Select
                value={config.writingStyle}
                onChange={(value) => set({ writingStyle: value })}
                options={WRITING_STYLES.map(([id, name]) => [id, name])}
                ariaLabel="写作手法"
              />
              <div className="descbox">
                {(WRITING_STYLES.find(([id]) => id === config.writingStyle) || WRITING_STYLES[0])[2]}
              </div>
              <span className="lbl">文案风格</span>
              <Select
                value={config.copyStyle}
                onChange={(value) => set({ copyStyle: value })}
                options={COPY_STYLES}
                ariaLabel="文案风格"
              />

              <span className="lbl">视频时长</span>
              <Select
                value={config.videoDuration || 'auto'}
                onChange={(value) => set({ videoDuration: value })}
                options={VIDEO_DURATIONS}
                ariaLabel="视频时长"
              />
              <div className="thint" style={{ marginTop: -4, marginBottom: 6 }}>
                选「自动」时按素材集数定时长，不用填字数：
                {(() => {
                  const plan = planForEpisodes((materials || []).length)
                  if (!plan) return ' 先加素材，这里会显示预计时长'
                  return ` 现在 ${plan.episodes} 集 → 旁白约 ${plan.label}（${plan.chars} 字），结构「${plan.template}」，${plan.parts > 1 ? `拆 ${plan.parts} 条` : '单条'}`
                })()}
              </div>

              <div className="trow">
                <div className="trowhead">
                  <span className="tname">自动爆款开头</span>
                  <Switch on={!!config.hotOpening} onChange={(value) => set({ hotOpening: value })} label="自动爆款开头" />
                </div>
                <div className="thint">启用后，自动为视频添加原画面爆款开头</div>
              </div>
              <div className="trow">
                <div className="trowhead">
                  <span className="tname">自动角色名称</span>
                  <Switch on={!!config.autoRoleNames} onChange={(value) => set({ autoRoleNames: value })} label="自动角色名称" />
                </div>
                <div className="thint">启用后，在解说文案中，将自动为剧情角色进行新称呼的设计</div>
              </div>

              <SectionTitle>视频标题设置</SectionTitle>
              <div className="two">
                <Select
                  value={config.titleMode}
                  onChange={(value) => set({ titleMode: value })}
                  options={[['auto', '自动'], ['manual', '手动']]}
                  ariaLabel="标题来源"
                />
                <Select
                  value={config.titleWordCount || config.titleChars || '20-25'}
                  onChange={(value) => set({ titleWordCount: value, titleChars: value })}
                  options={TITLE_WORD_COUNTS}
                  ariaLabel="标题字数"
                />
                <Select
                  value={config.titleCreationFormula || '自动'}
                  onChange={(value) => set({ titleCreationFormula: value })}
                  options={TITLE_FORMULAS}
                  ariaLabel="标题公式"
                />
              </div>
              {config.titleMode === 'manual' ? (
                <input
                  className="ti"
                  style={{ marginTop: 10 }}
                  placeholder="输入视频标题"
                  value={config.titleText || ''}
                  onChange={(event) => set({ titleText: event.target.value })}
                />
              ) : null}

              <SectionTitle>内容引导</SectionTitle>
              <textarea
                className="ta"
                placeholder="视频背景简介"
                value={config.contentGuide || ''}
                onChange={(event) => set({ contentGuide: event.target.value })}
              />
              <div className="hint">填写剧情背景/人物关系/平台偏好，AI 会据此调整解说角度（可留空）</div>

              <SectionTitle>视频背景 / 剧集信息 / 参考文案</SectionTitle>
              <textarea
                className="ta"
                placeholder="写清人物关系与关键事实，例如：丈夫（男人）、妻子；前男友是妻子的前男友；在餐厅等两个小时的是丈夫；丈夫提出假离婚、后来卖房搬走"
                value={config.videoBackground || ''}
                onChange={(event) => set({ videoBackground: event.target.value })}
              />
              <div className="hint">
                建议写清：谁是妻子的前男友、谁等了两个小时、谁提出假离婚/卖房。AI 会把它作为必须遵守的创作依据，避免把动作安到错误的人身上。
              </div>

              <SectionTitle>剧情硬事实（每行一条，优先级最高）</SectionTitle>
              <textarea
                className="ta"
                placeholder={'餐厅等两小时=丈夫方承远\n房车存款归=方承远\n谁给谁道歉=方承远给杜鸣安道歉'}
                value={config.factOverrides || ''}
                onChange={(event) => set({ factOverrides: event.target.value })}
              />
              <div className="hint">
                用「问题=答案」一行一条。识别错了也按这里改：用于「谁等了两小时」「房产归谁」「谁给谁道歉」这类反复写反的事实。
              </div>
              <textarea
                className="ta"
                style={{ marginTop: 8 }}
                placeholder="剧集信息：第几集、前后剧情（短剧建议填写，可留空）"
                value={config.videoSerialInfo || ''}
                onChange={(event) => set({ videoSerialInfo: event.target.value })}
              />
              <textarea
                className="ta"
                style={{ marginTop: 8 }}
                placeholder="参考文案：粘贴希望 AI 模仿风格的解说文案（只学风格，不照抄）"
                value={config.referenceText || ''}
                onChange={(event) => set({ referenceText: event.target.value })}
              />
            </section>

            <details className="card fold">
              <summary>项目与运行</summary>
              <div className="foldbody">
                <div className="foldrow">
                  <Select
                    value={project?.id || ''}
                    onChange={(value) => (value ? openProject(value) : newProject())}
                    options={[['', '— 新建项目 —'], ...projects.map((item) => [item.id, item.name])]}
                    ariaLabel="历史项目"
                  />
                </div>
                <div className="foldbtns">
                  <button type="button" className="mini" onClick={removeProject} disabled={!project}>
                    删除当前项目
                  </button>
                  <button type="button" className="mini" onClick={newProject}>
                    新建项目
                  </button>
                  {running ? (
                    <button type="button" className="mini danger" onClick={cancelRun}>
                      取消任务
                    </button>
                  ) : null}
                </div>
                <div className="health">
                  <span className={`dot ${boot?.ffmpegReady ? 'ok' : 'bad'}`} /> ffmpeg
                  <span className={`dot ${boot?.pythonReady ? 'ok' : 'bad'}`} style={{ marginLeft: 10 }} /> python
                  <span className="healthpath" title={boot?.dataRoot || ''}>
                    {boot?.dataRoot || '数据目录未知'}
                  </span>
                </div>
                <div className="loghead">
                  运行日志
                  <span className="logphase">{status ? `${status.phase} · ${status.progress || 0}%` : '未运行'}</span>
                </div>
                <pre className="log">{(status?.log || []).slice(-20).join('\n') || '（等待任务）'}</pre>
              </div>
            </details>
          </>
        )}
      </aside>

      <div className="workspace">
        {banner ? (
          <div className="banner" role="alert">
            <span className="bannertext">{banner}</span>
            <button type="button" className="bannerx" aria-label="关闭提示" onClick={() => setBanner('')}>
              ✕
            </button>
          </div>
        ) : null}
        <div className="tabs" role="tablist">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`tab ${tab === id ? 'on' : ''}`}
              onClick={() => goTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="tabpane">
          {status && (running || status.phase === 'failed') ? (
            <div className="runpanel">
              <div className="runhead">
                <span className="runphase">{status.phase}</span>
                <span className="runmsg">{status.message || ''}</span>
                <span className="runpct">{status.progress || 0}%</span>
              </div>
              <div className="pbar">
                <i style={{ width: `${clamp(Number(status.progress) || 0, 0, 100)}%` }} />
              </div>
              {status.error ? <div className="runerr">{status.error}</div> : null}
              <pre className="log runlog">{(status.log || []).slice(-12).join('\n') || '（等待日志）'}</pre>
            </div>
          ) : null}

          {!running && tab !== 'materials' && openArtifacts.length ? (
            <div className="runpanel">
              <div className="runhead">
                <span className="runphase">{status?.phase === 'plan' ? '文案已生成' : '任务产物'}</span>
                <span className="runmsg">
                  {openArtifacts.length} 个文件 · {project?.name || ''}
                </span>
              </div>
              <Artifacts projectId={project?.id} items={openArtifacts} />
            </div>
          ) : null}

          {tab === 'basic' ? (
            <>
              <div className="pane-card">
                <div className="strip-head">
                  <span className="striplabel">
                    已选择 <b>{materials.length}</b>/30 个素材
                  </span>
                  <button type="button" className="mini" onClick={() => { setMaterials([]); setSelPath('') }}>
                    清空素材
                  </button>
                </div>

                {materials.length === 0 ? (
                  <div className="strip-empty" onClick={() => goTab('materials')}>
                    点击「素材」标签添加视频
                  </div>
                ) : (
                  <div className="strip">
                    {materials.map((item) => (
                      <MaterialCard
                        key={item.path}
                        item={item}
                        label={materialLabel}
                        active={selPath === item.path}
                        onRemove={removeMaterial}
                        onSelect={(path) => setSelPath((prev) => (prev === path ? '' : path))}
                      />
                    ))}
                  </div>
                )}
                {selectedMaterial ? <div className="mpath">{selectedMaterial.path}</div> : null}

                <div className="params-head">
                  <span className="est">
                    <InfoIcon />
                    任务预估消耗 <b>{estimate.total}</b> 点数
                  </span>
                </div>

                <div className="params">
                  <div className="pcell">
                    <label>素材语种</label>
                    <Select
                      className="pselect"
                      value={config.sourceLang}
                      onChange={(value) => set({ sourceLang: value })}
                      options={SOURCE_LANGS}
                      ariaLabel="素材语种"
                    />
                  </div>
                  <div className="pcell">
                    <label>素材视频字幕</label>
                    <Select
                      className="pselect"
                      value={config.subtitleMode}
                      onChange={(value) => set({ subtitleMode: value })}
                      options={subtitleOptions}
                      ariaLabel="素材视频字幕"
                    />
                  </div>
                  <div className="pcell" title="自动裁掉片头片尾各 3 秒">
                    <label>素材片头片尾限制</label>
                    <Switch
                      on={!!config.trimIntroOutro}
                      onChange={(value) => set({ trimIntroOutro: value, enableMaterialTrimLimit: value })}
                      label="素材片头片尾限制"
                    />
                  </div>

                  {config.trimIntroOutro ? (
                    <>
                      <div className="pcell">
                        <label>片头秒数</label>
                        <input
                          className="ti"
                          type="number"
                          min={0}
                          step={0.1}
                          value={config.materialTrimHeadSec || 0}
                          onChange={(event) => set({ materialTrimHeadSec: Number(event.target.value) || 0, enableMaterialTrimLimit: true })}
                        />
                      </div>
                      <div className="pcell">
                        <label>片尾秒数</label>
                        <input
                          className="ti"
                          type="number"
                          min={0}
                          step={0.1}
                          value={config.materialTrimTailSec || 0}
                          onChange={(event) => set({ materialTrimTailSec: Number(event.target.value) || 0, enableMaterialTrimLimit: true })}
                        />
                      </div>
                    </>
                  ) : null}

                  <div className="pcell">
                    <label>输出语种</label>
                    <Select
                      className="pselect"
                      value={config.outputLang}
                      onChange={(value) => set({ outputLang: value })}
                      options={OUTPUT_LANGS}
                      ariaLabel="输出语种"
                    />
                  </div>
                  <div className="pcell">
                    <label>文案生成模型</label>
                    <Select
                      className="pselect"
                      value={config.model}
                      onChange={(value) => set({ model: value })}
                      options={modelOptions}
                      ariaLabel="文案生成模型"
                    />
                  </div>
                  <div className="pcell">
                    <label>模型档位（计费口径）</label>
                    <Select
                      className="pselect"
                      value={config.textModelId || 'fast-model-flash'}
                      onChange={(value) => set({ textModelId: value })}
                      options={TEXT_MODEL_TIERS}
                      ariaLabel="模型档位"
                    />
                  </div>
                  <div className="pcell">
                    <span className="pnote plain">
                      文案生成 <b className="gold">{TEXT_MODEL_UNIT[config.textModelId] || charsPerPoint}</b> 字 消耗 <b className="gold">1</b> 点数
                    </span>
                  </div>

                  <div className="pcell">
                    <label>素材索引质量</label>
                    <Select
                      className="pselect"
                      value={config.indexQuality}
                      onChange={(value) => {
                        const wasAuto = (config.whisperModel || 'auto') === 'auto'
                        set({ indexQuality: value, whisperModel: 'auto' })
                        if (!wasAuto) notify(`索引质量已切换，语音识别模型重置为 auto（${QUALITY[value]?.whisper || 'small'}）`)
                      }}
                      options={Object.entries(QUALITY).map(([id, item]) => [id, item.label])}
                      ariaLabel="素材索引质量"
                    />
                  </div>
                  <div className="pcell span2">
                    <span className="pnote plain">{quality.desc}</span>
                  </div>
                </div>

                <div className="rowline">
                  <span className="rlabel">高质量内容模式</span>
                  <span className="rctl">
                    <Switch
                      on={!!config.highQuality}
                      onChange={(value) => set({ highQuality: value })}
                      label="高质量内容模式"
                    />
                  </span>
                  <span className="thint">
                    启用后，文案输出会更加稳定，文案生成的点数费用将会 ×2；注意：该功能目前为测试阶段，请谨慎开启
                  </span>
                </div>
                <div className="rowline">
                  <span className="rlabel">安全审查模式</span>
                  <span className="rctl">
                    <Switch
                      on={!!config.safetyReview}
                      onChange={(value) => set({ safetyReview: value })}
                      label="安全审查模式"
                    />
                  </span>
                  <span className="thint">启用后，AI将自动控制内容生成的合规性，会尽量避免不符合发布规范的内容</span>
                </div>
                <div className="rowline">
                  <span className="rlabel">高匹配模式</span>
                  <span className="rctl">
                    <Switch
                      on={!!config.highMatchMode}
                      onChange={(value) => set({ highMatchMode: value })}
                      label="高匹配模式"
                    />
                  </span>
                  <span className="thint">开启后按台词语义为每句文案匹配最贴合的镜头；关闭则按进度顺序均摊素材</span>
                </div>
                <div className="rowline">
                  <span className="rlabel">创建项目数量</span>
                  <span className="rctl">
                    <input
                      className="numinput"
                      type="number"
                      min={1}
                      max={10}
                      value={config.projectCount}
                      onChange={(event) => set({ projectCount: clamp(Number(event.target.value) || 1, 1, 10) })}
                      aria-label="创建项目数量"
                    />
                  </span>
                  <span className="thint">使用当前素材和设置创建多个独立项目，项目名称会自动添加序号，最多 10 个</span>
                </div>

                <div className="notes">
                  <p>
                    <span className="nlabel">功能说明：</span>
                    <br />
                    1. 只需上传视频和文字脚本，AI 就能自动一键为你生成解说视频。无论是影视剧、纪录片还是科普视频，都能轻松搞定！
                    <br />
                    2. 大多数常见的视频格式都适用，不用担心格式问题。注意视频长度要控制在 180 分钟以内哦。
                  </p>
                  <p>
                    <span className="nlabel">关于费用：</span>
                    <br />
                    1. 该功能使用“点数”进行计费，每次提交任务费用由 3 部分组成：
                    <br />
                    <span className="ind">1) 素材索引费用（按照素材时长计算，每分钟 3~20 点数，不同索引质量有差别，相同素材多次提交只会扣除一次费用）</span>
                    <br />
                    <span className="ind">2) 文案生成费用（按照生成的文案字数计费，每 300 字/1 点数，如果是自定义文案，则没有该费用）</span>
                    <br />
                    <span className="ind">3) 视频匹配费用（按照文案字数计费，每 200 字/3 点数）。</span>
                    <br />
                    2. 提交任务后，点数将会按照执行步骤，每个步骤独立扣费；相同素材无论提交多少次，只会扣除一次素材索引费用。
                  </p>
                  <p>
                    <span className="nlabel">注意事项：</span>
                    本插件在本机执行，不扣任何点数，上述计费仅为与幻剪对齐的参考口径；素材版权与解说文案授权由使用者负责。
                  </p>
                </div>
              </div>

              <div className="pane-card">
                <div className="vs-title">视频设置</div>
                <div className="vrow">
                  <span className="vlbl">视频模板</span>
                  <Select
                    className="vselect"
                    value={config.template || 'none'}
                    onChange={applyTemplate}
                    options={templateOptions}
                    ariaLabel="视频模板"
                  />
                  <button type="button" className="iconbtn" title="保存当前字幕/BGM 为自定义模板" onClick={saveCustomTemplate}>
                    ✎
                  </button>
                  <button
                    type="button"
                    className="iconbtn"
                    title="模板会覆盖字幕样式与 BGM 预设"
                    onClick={() => setTemplateHint((prev) => !prev)}
                  >
                    i
                  </button>
                </div>
                {templateHint ? <div className="vhint">套用模板会覆盖当前的字幕样式与背景音乐预设（可再手动调整）。</div> : null}
                <div className="vrow">
                  <span className="vlbl">版式</span>
                  <Select
                    className="vselect"
                    value={config.aspect}
                    onChange={(value) => {
                      // 每行字数随版式给默认值：横屏 18 / 方形 14 / 竖屏 9；仅当当前值是旧默认值时跟随
                      const defaults = { '16:9': 18, '4:3': 18, '1:1': 14, '9:16': 9 }
                      if (Number(config.subtitle.maxChars) === (defaults[config.aspect] || 18)) {
                        setSub({ maxChars: defaults[value] || 18 })
                      }
                      set({ aspect: value })
                    }}
                    options={ASPECTS}
                    ariaLabel="版式"
                  />
                  <span className="vlbl inline">分辨率</span>
                  <Select
                    className="vselect"
                    value={config.resolution}
                    onChange={(value) => set({ resolution: value })}
                    options={RESOLUTIONS}
                    ariaLabel="分辨率"
                  />
                  <span className="vlbl inline">帧率</span>
                  <Select
                    className="vselect"
                    value={String(config.fps)}
                    onChange={(value) => set({ fps: Number(value) })}
                    options={FPS}
                    ariaLabel="帧率"
                  />
                </div>
                <div className="vrow">
                  <span className="vlbl">导出路径</span>
                  <button type="button" className="bluebtn" onClick={chooseExportDir}>
                    选择导出路径
                  </button>
                  <span className="vpath" title={config.exportDir || ''}>
                    {config.exportDir || '默认：~/Desktop/短剧解说/成片'}
                  </span>
                </div>
                <div className="vrow">
                  <span className="vlbl">片尾</span>
                  <button
                    type="button"
                    className="bluebtn"
                    onClick={async () => {
                      const picked = await pickOneFile(config.outroPath || '', 'video')
                      if (picked) set({ outroPath: picked })
                    }}
                  >
                    选择片尾
                  </button>
                  <span className="vpath" title={config.outroPath || ''}>
                    {config.outroPath || '默认：~/Desktop/短剧解说/片尾.mp4'}
                  </span>
                </div>
                <div className="vrow">
                  <span className="vlbl">接片尾</span>
                  <Switch
                    on={config.outroEnabled !== false}
                    onChange={(value) => set({ outroEnabled: value })}
                    label="成片自动接片尾"
                  />
                  <span className="thint">关闭后成片不拼片尾；片尾分辨率/帧率不同也会自动归一化</span>
                </div>
              </div>
            </>
          ) : null}

          {tab === 'recut' ? (
            <RecutPage notify={notify} fail={fail} />
          ) : null}

          {tab === 'voice' ? (
            <div className="pane-card">
              <div className="setgrid">
                <div className="frow">
                  <label>音色</label>
                  <Select
                    className="pselect"
                    value={config.voice}
                    onChange={(value) => set({ voice: value })}
                    options={VOICES.map((item) => [item.id, item.name])}
                    ariaLabel="音色"
                  />
                </div>
                <div className="frow">
                  <label>语速</label>
                  <Select className="pselect" value={config.rate} onChange={(value) => set({ rate: value })} options={RATES} ariaLabel="语速" />
                </div>
                

                <div className="frow">
                  <label>音量</label>
                  <Select className="pselect" value={config.volume} onChange={(value) => set({ volume: value })} options={VOLUMES} ariaLabel="音量" />
                </div>
                <div className="frow">
                  <label>音调</label>
                  <Select className="pselect" value={config.pitch} onChange={(value) => set({ pitch: value })} options={PITCHES} ariaLabel="音调" />
                </div>
              </div>

              <div className="inlinerow">
                <button type="button" className="mini" onClick={previewTts}>
                  试听
                </button>
                <span className="thint">调用 edge-tts 在线合成一段 8 秒试听</span>
              </div>
              {ttsMsg ? <div className="inlinewarn">{ttsMsg}</div> : null}
              {ttsUrl ? <audio className="audiobar" controls src={ttsUrl} /> : null}

              <div className="divider" />

              <div className="frow wide">
                <label>旁白音量</label>
                <Range
                  value={config.narrationVolume}
                  min={0.2}
                  max={2}
                  step={0.05}
                  onChange={(value) => set({ narrationVolume: value })}
                  suffix="x"
                />
              </div>
              <div className="tline">
                <span className="tname">对齐原片人声</span>
                <Switch
                  on={config.matchSourceLoudness !== false}
                  onChange={(value) => set({ matchSourceLoudness: value })}
                  label="解说音量对齐原片人声"
                />
                <span className="thint">
                  量原片人声的响度（LUFS），把解说自动拉到同一档（+1.5 dB 压在原声之上）；开启时上面的「旁白音量」滑块不生效。
                </span>
              </div>
              <div className="tline">
                <span className="tname">背景音乐闪避</span>
                <span className={`statechip ${config.bgmDuck ? 'on' : ''}`}>{config.bgmDuck ? '已开启' : '已关闭'}</span>
                <span className="thint">与「背景音乐」页的自动闪避是同一个开关（bgmDuck），在那一页统一配置</span>
                <button type="button" className="linkbtn" onClick={() => goTab('bgm')}>
                  去设置
                </button>
              </div>
              <div className="notes">
              <div className="frow" style={{ alignItems: 'flex-start', gap: 10 }}>
                <label>音色克隆</label>
                <div style={{ flex: 1, display: 'grid', gap: 6 }}>
                  <label className="thint" style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <input type="checkbox"
                      checked={Boolean(config.voiceClone?.enabled)}
                      onChange={(event) => set({ voiceClone: { ...(config.voiceClone || {}), enabled: event.target.checked } })} />
                    用「主角本人声音」配音（需本机跑克隆服务：GPT-SoVITS / CosyVoice，接口 /tts）
                  </label>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <input style={{ flex: '1 1 220px' }} placeholder="克隆服务地址，例如 http://127.0.0.1:9880"
                      value={config.voiceClone?.url || ''}
                      onChange={(event) => set({ voiceClone: { ...(config.voiceClone || {}), url: event.target.value } })} />
                    <input style={{ flex: '1 1 220px' }} placeholder="参考音 wav 路径"
                      value={config.voiceClone?.refAudio || ''}
                      onChange={(event) => set({ voiceClone: { ...(config.voiceClone || {}), refAudio: event.target.value } })} />
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <input style={{ flex: '1 1 240px' }} placeholder="参考音说的那句台词（prompt_text）"
                      value={config.voiceClone?.promptText || ''}
                      onChange={(event) => set({ voiceClone: { ...(config.voiceClone || {}), promptText: event.target.value } })} />
                    <button type="button" className="fbtn ghost" onClick={async () => {
                      try {
                        const first = (materials || []).find((item) => item.path)
                        if (!first) { fail('先在「素材」页选一部剧'); return }
                        const start = Number(window.prompt('从第几秒开始截？（默认 10）', '10') || 10)
                        const end = Number(window.prompt('到第几秒？（默认 16，3–6 秒最好）', '16') || 16)
                        const result = await api('/voice/reference', {
                          method: 'POST', body: JSON.stringify({ video: first.path, start, end })
                        })
                        set({ voiceClone: { ...(config.voiceClone || {}), refAudio: result.path } })
                        ok(`已截参考音 ${result.seconds}s → ${result.path}`)
                      } catch (error) {
                        fail(String(error.message || error))
                      }
                    }}>从原片截一段主角台词</button>
                    <button type="button" className="fbtn ghost" onClick={async () => {
                      try {
                        const result = await api(`/voice/clone?projectId=${encodeURIComponent(project?.id || '')}`)
                        if (result.ok) ok('克隆服务在线，可以开始配音')
                        else fail(`克隆不可用：${result.why}（会自动回落系统音色）`)
                      } catch (error) {
                        fail(String(error.message || error))
                      }
                    }}>测试克隆服务</button>
                  </div>
                  <span className="thint">开启后逐句走克隆服务；服务不在线自动回落 edge-tts，配音不会失败。</span>
                </div>
              </div>
                <p>默认 edge-tts 在线合成；勾选上面的「音色克隆」并填好服务地址 + 参考音，才会用主角声音。</p>
              </div>
            </div>
          ) : null}

          {tab === 'subtitle' ? (
            <div className="pane-card">
              <div className="setgrid">
                <div className="frow">
                  <label>烧录字幕</label>
                  <Switch on={!!config.subtitle.burn} onChange={(value) => setSub({ burn: value })} label="烧录字幕" />
                  <span className="thint">关闭后仅输出 subtitles.ass</span>
                </div>
                <div className="frow" style={{ gridColumn: '1 / -1' }}>
                  <label>原片字幕打码</label>
                  <Switch
                    on={!!config.subtitle.maskOriginal}
                    onChange={toggleMaskOriginal}
                    label="原片字幕打码"
                  />
                  <span className="thint" style={MASK_HINT_STYLE}>
                    先糊掉原片硬字幕（左右留白不碰边框），再把新字幕正好叠在模糊码上面（只处理画面，不改原片）
                  </span>
                </div>
                {config.subtitle.maskOriginal ? (
                  <>
                    <div className="frow">
                      <label>打码方式</label>
                      <Seg
                        value={config.subtitle.maskMode}
                        onChange={(value) => setSub({ maskMode: value })}
                        options={MASK_MODES}
                      />
                    </div>
                    <div className="frow">
                      <label>打码区域</label>
                      <Select
                        className="pselect"
                        value={config.subtitle.maskRegion}
                        onChange={(value) => setSub({ maskRegion: value })}
                        options={MASK_REGIONS}
                        ariaLabel="打码区域"
                      />
                    </div>
                    {config.subtitle.maskRegion === 'custom' ? (
                      <div className="frow" style={{ gridColumn: '1 / -1' }}>
                        <label>打码范围</label>
                        <span className="inlinerow" style={{ marginTop: 0 }}>
                          起始
                          <input
                            className="numinput"
                            type="number"
                            min={30}
                            max={90}
                            step={1}
                            value={Math.round((Number(config.subtitle.maskTop) || 0.6) * 100)}
                            onChange={(event) =>
                              setSub({ maskTop: clamp(Number(event.target.value) || 60, 30, 90) / 100 })
                            }
                            aria-label="打码起始位置（画面高度百分比）"
                          />
                          %
                          高度
                          <input
                            className="numinput"
                            type="number"
                            min={6}
                            max={35}
                            step={1}
                            value={Math.round((Number(config.subtitle.maskHeight) || 0.22) * 100)}
                            onChange={(event) =>
                              setSub({ maskHeight: clamp(Number(event.target.value) || 22, 6, 35) / 100 })
                            }
                            aria-label="打码高度（画面高度百分比）"
                          />
                          %
                        </span>
                      </div>
                    ) : null}
                    <div className="frow" style={{ gridColumn: '1 / -1' }}>
                      <span className="thint" style={MASK_HINT_STYLE}>
                        {maskRegionHint(config.subtitle)}
                      </span>
                    </div>
                  </>
                ) : null}
                <div className="frow">
                  <label>双语字幕</label>
                  <Switch
                    on={!!config.subtitle.bilingual}
                    onChange={(value) => setSub({ bilingual: value })}
                    label="双语字幕"
                  />
                  <span className="thint">第二行为源语种原文</span>
                </div>
                <div className="frow">
                  <label>字体</label>
                  <Select
                    className="pselect"
                    value={config.subtitle.font}
                    onChange={(value) => setSub({ font: value })}
                    options={FONTS}
                    ariaLabel="字幕字体"
                  />
                </div>
                <div className="frow">
                  <label>位置</label>
                  <Select
                    className="pselect"
                    value={config.subtitle.position}
                    onChange={(value) => setSub({ position: value })}
                    options={SUB_POSITIONS}
                    ariaLabel="字幕位置"
                  />
                </div>
                <div className="frow" style={{ alignItems: 'flex-start' }}>
                  <label>字号</label>
                  <div style={{ flex: 1, display: 'grid', gap: 6 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span className="thint" style={{ fontSize: 11 }}>小</span>
                      <input
                        type="range"
                        min="0.03" max="0.14" step="0.002"
                        value={Number(config.subtitle?.ratio ?? 0.072)}
                        onChange={(event) => setSub({ ratio: Number(event.target.value) })}
                        style={{ flex: 1, accentColor: 'var(--accent)' }}
                        aria-label="字幕字号"
                      />
                      <span className="thint" style={{ fontSize: 11 }}>大</span>
                      <span className="thint" style={{ minWidth: 104, textAlign: 'right' }}>
                        {Math.round(1920 * Number(config.subtitle?.ratio ?? 0.072))}px · 竖屏
                      </span>
                    </div>
                    {/* 9:16 真实比例预览：字号 = 帧高 × ratio，等比于成片 */}
                    {(() => {
                      const previewRatio = Number(config.subtitle?.ratio ?? 0.072)
                      const frameW = 162
                      const frameH = Math.round(frameW * 16 / 9)
                      const fontSize = Math.max(7, frameH * previewRatio)
                      const outline = Math.max(0.8, frameH * (Number(config.subtitle?.outline ?? 4) / 1920) * 1.0)
                      const perLine = Math.max(6, Number(config.subtitle?.maxChars ?? 14))
                      const sample = '她拿出三千万，姜小姐笑了，满屋子人却没一个敢接话'
                      const lines = []
                      for (let i = 0; i < sample.length && lines.length < 3; i += perLine) lines.push(sample.slice(i, i + perLine))
                      const pos = String(config.subtitle?.position || 'bottom')
                      const anchor = pos === 'top'
                        ? { top: '8%' }
                        : pos === 'middle' ? { top: '46%' } : { bottom: '15%' }
                      return (
                        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                          <div>
                            <div style={{
                              width: frameW, height: frameH, position: 'relative', overflow: 'hidden',
                              borderRadius: 8, border: '1px solid var(--line)',
                              background: 'linear-gradient(160deg,#2a2f3a 0%,#151821 55%,#0b0d12 100%)'
                            }}>
                              <div style={{ position: 'absolute', left: 6, top: 6, fontSize: 8, color: 'rgba(255,255,255,.45)' }}>9:16</div>
                              <div style={{
                                position: 'absolute', left: 0, right: 0, ...anchor,
                                padding: '0 6%', textAlign: 'center',
                                fontWeight: 700, fontSize, lineHeight: 1.25,
                                color: config.subtitle?.color || '#FFD75E',
                                WebkitTextStroke: `${outline.toFixed(2)}px #000`,
                                paintOrder: 'stroke fill'
                              }}>
                                {lines.map((line, index) => (<div key={index}>{line}</div>))}
                              </div>
                              {pos === 'bottom' ? (
                                <div style={{
                                  position: 'absolute', left: 0, right: 0, bottom: 0, height: '15%',
                                  borderTop: '1px dashed rgba(255,255,255,.18)'
                                }} />
                              ) : null}
                            </div>
                            <div className="thint" style={{ fontSize: 10.5, marginTop: 4, textAlign: 'center' }}>
                              1080×1920 预览（等比 ×{(frameH / 1920).toFixed(2)}）
                            </div>
                          </div>
                          <div className="thint" style={{ fontSize: 11, lineHeight: 1.7 }}>
                            <div>成片字号：<b>{Math.round(1920 * previewRatio)}px</b>（1080×1920）</div>
                            <div>描边：{Number(config.subtitle?.outline ?? 4)}px · 加粗</div>
                            <div>每行：{perLine} 字（超出自动换行）</div>
                            <div>位置：{pos === 'top' ? '顶部' : pos === 'middle' ? '中部' : pos === 'mask' ? '跟随原字幕区' : '底部安全区'}</div>
                            <div style={{ marginTop: 4 }}>这是真实大小的等比预览，剪出来的字幕就是这个观感。</div>
                          </div>
                        </div>
                      )
                    })()}
                    <span className="thint" style={{ fontSize: 11 }}>
                      左拖变小 / 右拖变大；右侧 9:16 预览为真实比例（字号 = 画面高 × 比例）
                    </span>
                  </div>
                </div>
                <div className="frow">
                  <label>每行字数</label>
                  <Range
                    value={config.subtitle.maxChars}
                    min={8}
                    max={20}
                    step={1}
                    onChange={(value) => setSub({ maxChars: value })}
                  />
                </div>
                <div className="frow">
                  <label>字幕颜色</label>
                  <div className="swatches">
                    {SUB_COLORS.map(([value, name]) => (
                      <button
                        key={value}
                        type="button"
                        className={`sw ${config.subtitle.color === value ? 'on' : ''}`}
                        style={{ background: value }}
                        title={name}
                        aria-label={`字幕颜色 ${name}`}
                        onClick={() => setSub({ color: value })}
                      />
                    ))}
                  </div>
                </div>
                <div className="frow">
                  <label>描边</label>
                  <Range
                    value={config.subtitle.outline}
                    min={0}
                    max={6}
                    step={1}
                    onChange={(value) => setSub({ outline: value })}
                  />
                  <div className="swatches">
                    {OUTLINE_COLORS.map(([value, name]) => (
                      <button
                        key={value}
                        type="button"
                        className={`sw ${config.subtitle.outlineColor === value ? 'on' : ''}`}
                        style={{ background: value }}
                        title={`描边${name}`}
                        aria-label={`描边颜色 ${name}`}
                        onClick={() => setSub({ outlineColor: value })}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="prevwrap">
                <SubtitlePreview subtitle={config.subtitle} aspect={config.aspect} />
              </div>
              <div className="notes">
                <p>
                  预览仅示意字号/颜色/描边/位置与打码带范围（非真实模糊）；每行 {config.subtitle.maxChars} 字、{config.aspect === '9:16' ? '竖屏默认 9 字' : '横屏默认 18 字'} 会直接写入 ASS 样式。
                </p>
                {config.subtitle.maskOriginal ? (
                  <p>
                    原片字幕打码在成片阶段执行：{maskRegionHint(config.subtitle)}；打码方式 {config.subtitle.maskMode === 'blur' ? '模糊' : '马赛克'}；「位置」选「跟随原字幕区」时新字幕垂直居中对齐检测到的字幕范围。
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          {tab === 'bgm' ? (
            <div className="pane-card">
              <span className="lbl">音乐来源</span>
              <Seg className="bgmseg" value={config.bgmMode} onChange={(value) => set({ bgmMode: value })} options={BGM_MODES} />

              {config.bgmMode === 'builtin' ? (
                <div className="block">
                  <span className="lbl" style={{ marginTop: 14 }}>
                    内置铺底音色
                  </span>
                  <Select
                    value={config.bgmPreset}
                    onChange={(value) => set({ bgmPreset: value })}
                    options={BGM_PRESETS}
                    ariaLabel="内置铺底音色"
                  />
                  <div className="inlinerow">
                    <button type="button" className="mini" onClick={previewBgm}>
                      试听
                    </button>
                    <span className="thint">由 ffmpeg 现场合成，非版权曲库</span>
                  </div>
                  {bgmMsg ? <div className="inlinewarn">{bgmMsg}</div> : null}
                  {bgmUrl ? <audio className="audiobar" controls src={bgmUrl} /> : null}
                </div>
              ) : null}

              {config.bgmMode === 'file' ? (
                <div className="block">
                  <span className="lbl" style={{ marginTop: 14 }}>
                    本地音乐文件
                  </span>
                  <div className="inlinerow">
                    <input
                      className="ti"
                      placeholder="D:\\music\\bgm.mp3"
                      value={config.bgm || ''}
                      onChange={(event) => set({ bgm: event.target.value })}
                    />
                    <button
                      type="button"
                      className="mini"
                      onClick={async () => {
                        const picked = await pickOneFile(config.bgm || '', 'audio')
                        if (picked) set({ bgm: picked })
                      }}
                    >
                      浏览
                    </button>
                  </div>
                  <BgmLibrary value={config.bgm || ''} onPick={(path) => set({ bgm: path })} />
                </div>
              ) : null}

              <div className="divider" />
              <div className="frow wide">
                <label>音量</label>
                <Range value={config.bgmVolume ?? 1} min={0.2} max={1.5} step={0.05}
                onChange={(value) => set({ bgmVolume: value })}
                suffix={(config.bgmVolume ?? 1) >= 1
                  ? ` · 目标 +${(20 * Math.log10(config.bgmVolume ?? 1)).toFixed(1)} dB`
                  : ` · 目标 ${(20 * Math.log10(config.bgmVolume ?? 1)).toFixed(1)} dB`} />
              </div>
              <div className="frow wide">
                <label>淡入</label>
                <Range value={config.bgmFadeIn} min={0} max={5} step={0.1} onChange={(value) => set({ bgmFadeIn: value })} suffix="s" />
              </div>
              <div className="frow wide">
                <label>淡出</label>
                <Range value={config.bgmFadeOut} min={0} max={5} step={0.1} onChange={(value) => set({ bgmFadeOut: value })} suffix="s" />
              </div>
              <div className="tline">
                <span className="tname">自动闪避</span>
                <Switch on={!!config.bgmDuck} onChange={(value) => set({ bgmDuck: value })} label="背景音乐自动闪避" />
                <span className="thint">旁白出现时用 sidechain 自动压低背景音乐</span>
              </div>
              <div className="tline">
                <span className="tname">跳过爆款开头</span>
                <Switch on={!!config.bgmSkipHook} onChange={(value) => set({ bgmSkipHook: value })} label="背景音乐跳过爆款开头" />
                <span className="thint">开头几秒是原片冲突钩子，只有原声；BGM 从解说正文才开始铺底</span>
              </div>
              <div className="notes">
                <p>
                  当前：{BGM_MODES.find(([id]) => id === config.bgmMode)?.[1] || '无'}
                  {config.bgmMode === 'builtin' ? ` · ${BGM_PRESETS.find(([id]) => id === config.bgmPreset)?.[1] || '紧张'}` : ''}
                  {config.bgmMode === 'file' ? ` · ${config.bgm || '未选择文件'}` : ''} · 音量 {config.bgmVolume}
                </p>
              </div>
            </div>
          ) : null}

          {tab === 'script' ? (
            <div className="pane-card">
              {running ? (
                <div className="scriptprogress">
                  <div className="sp-head">
                    <span>正在出脚本：{status?.stage || status?.phase}</span>
                    <span>{Math.round(Number(status?.progress) || 0)}%</span>
                  </div>
                  <div className="sp-bar">
                    <div className="sp-fill" style={{ width: `${Math.max(2, Math.min(100, Number(status?.progress) || 0))}%` }} />
                  </div>
                  <div className="hint" style={{ marginTop: 6 }}>{status?.message || '转写 → 剧情识别 → 分章写文案…'}</div>
                </div>
              ) : null}
              <SectionTitle>脚本预览 · 出片前先改稿</SectionTitle>
              <div className="hint">
                先生成脚本（只出文案，不合成），在这里逐行改；点「保存」时系统会 diff 出你改了什么，
                归到「主语/事实/数字/长度/口语」几类沉淀成易错点，下一轮自动避免。确认无误再开渲。
              </div>
              <div className="rowline">
                <span className="rlabel">标题</span>
                <div className="rctl">
                  <input
                    className="ta"
                    style={{ minHeight: 0, height: 34 }}
                    placeholder="脚本标题（可留空）"
                    value={scriptTitle}
                    onChange={(event) => setScriptTitle(event.target.value)}
                  />
                </div>
              </div>
              <div className="rowline">
                <span className="rlabel">操作</span>
                <div className="rctl" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="fbtn ghost" onClick={loadScript}>读取脚本</button>
                  <button type="button" className="fbtn ghost" disabled={!!busy} onClick={() => startRun('review')}>
                    生成脚本（不渲染）
                  </button>
                  <button type="button" className="fbtn ghost" onClick={() => saveScript()}>保存修改</button>
                  <button type="button" className="fbtn primary" disabled={!!busy || running} onClick={confirmRender}>
                    确认开渲
                  </button>
                </div>
              </div>
              <textarea
                className="ta"
                style={{ minHeight: 360, fontFamily: 'ui-monospace, Consolas, monospace', lineHeight: 1.7 }}
                placeholder="一行一句，改完保存"
                value={scriptText}
                onChange={(event) => setScriptText(event.target.value)}
                spellCheck={false}
              />
              <div className="hint">{scriptInfo || '还没有载入脚本'}</div>
              {learned.length ? (
                <div className="notes">
                  <b>本次学到 {learned.length} 条易错点</b>
                  {learned.slice(0, 8).map((item, index) => (
                    <p key={index}>
                      <span className="nlabel">{item.bucket}</span>
                      {item.before ? ` ${item.before}` : '（新增）'}
                      {item.after ? ` → ${item.after}` : '（删除）'}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          {tab === 'review' ? (
          <ReviewBoundary>
          <ReviewPage
            api={api}
            API={API}
            projectId={project?.id || ''}
            projectName={project?.name || ''}
            materials={materials}
            config={config}
            onRender={async (ownerId) => {
              const result = await api(`/projects/${encodeURIComponent(ownerId)}/resume`, { method: 'POST' })
              if (ownerId === project?.id) setStatus(result.state)
              notify('已提交渲染')
            }}
          />
          </ReviewBoundary>
        ) : null}

        {tab === 'tasks' ? (
            <div className="pane-card">
              <div className="vs-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>星图任务</span>
                <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span className="thint" title={UI_BUILD}>界面版 {String(UI_BUILD).slice(5, 16).replace('T', ' ')}</span>
                  <button
                    type="button"
                    className="fbtn ghost"
                    onClick={hardReload}
                    title="强制重新下载界面文件并刷新（Ctrl+F5 不生效时用这个）"
                  >
                    重载界面
                  </button>
                  <label className="thint" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    <input type="checkbox" checked={autoRun} onChange={(event) => setAutoRun(event.target.checked)} />
                    自动出片
                  </label>
                  <button
                    type="button"
                    className="fbtn ghost"
                    onClick={async () => {
                      try {
                        await api('/tasks/open-starmap', { method: 'POST' })
                        setTaskMsg('已打开巨量星图（用你登录的浏览器接单，再把任务页内容粘到下面）')
                      } catch (error) {
                        setTaskMsg('打开星图失败：' + error.message)
                      }
                    }}
                  >
                    打开巨量星图
                  </button>
                </span>
              </div>
              <div className="hint">
                流程：星图接单 → 复制任务页内容（标题 + 百度网盘链接）→ 粘贴到这里 →「下载到原片」→ 等下载完 →
                「导入并解说」（默认 200–300 秒，自动走脚本预览）。原片目录：{taskSource || '~/Desktop/短剧解说/原片'}
              </div>
              <textarea
                className="ta"
                style={{ minHeight: 96 }}
                placeholder="把星图任务页整段粘进来，例如：&#10;《离婚见真心》第 1-29 集&#10;https://pan.baidu.com/s/xxxx 提取码: abcd"
                value={taskText}
                onChange={(event) => setTaskText(event.target.value)}
              />
              <div className="rowline">
                <span className="rlabel">加入</span>
                <div className="rctl" style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="fbtn primary" onClick={addTask}>添加任务</button>
                  <button type="button" className="fbtn ghost" onClick={loadTasks}>刷新任务</button>
                </div>
              </div>
              {taskMsg ? <div className="hint">{taskMsg}</div> : null}

              {tasks.length ? (
                <div className="tasklist">
                  {tasks.map((task) => (
                    <div className="taskrow" key={task.id}>
                      <div className="taskmain">
                        <div className="tasktitle">{task.title}</div>
                        <div className="hint taskhint">{task.note || task.drama || ''}</div>
                        {task.folder ? (
                          <div className="hint taskhint">
                            {task.folder.split('\\').pop()} · 封面 {task.cover ? '已归档' : '未匹配'}
                          </div>
                        ) : null}
                      </div>
                      <div className="taskmeta">
                        <span className={`statechip ${task.status === 'review' ? 'on' : ''}`}>{task.status}</span>
                        <span className="hint">{task.shareUrl ? '网盘已解析' : '无链接'}</span>
                      </div>
                      <div className="taskacts">
                        <button type="button" className="linkbtn" onClick={() => taskAction(task, 'download', '调起百度网盘')}>下载到原片</button>
                        <button type="button" className="linkbtn" onClick={() => removeTask(task)}>删除</button>
                      </div>
                      <div className="taskflow">
                        <div className="flowsteps">
                          {['素材', '脚本', 'BGM', '成片'].map((label, index) => {
                            const state = flowStateOf(task, flows[task.id], index)
                            return (
                              <span key={label} className={`flowstep ${state}`}>
                                <b>{index + 1}</b>{label}
                              </span>
                            )
                          })}
                        </div>
                        <div className="flowacts">
                          <input
                            className="ta taskselect"
                            placeholder="选集：1-5,8,12 留空=全部"
                            value={flows[task.id]?.select || ''}
                            onChange={(event) => setFlow(task.id, { select: event.target.value })}
                          />
                          {(() => {
                            const flow = flows[task.id] || {}
                            if (!flow.projectId) {
                              return (
                                <button type="button" className="fbtn primary" disabled={running || flow.step === 'importing'} onClick={() => startFlow(task)}>
                                  {flow.step === 'importing' ? '导入中…' : '导入并解说'}
                                </button>
                              )
                            }
                            if (flow.step === 'scripting') {
                              return <button type="button" className="fbtn" disabled>出脚本中…</button>
                            }
                            if (flow.step === 'review') {
                              return (
                                <>
                                  <button type="button" className="fbtn ghost" onClick={async () => { await loadArtifacts(flow.projectId); setTab('script') }}>看脚本</button>
                                  <button type="button" className="fbtn ghost" onClick={async () => { await loadArtifacts(flow.projectId); setTab('voice') }}>配音</button>
                                  <button type="button" className="fbtn ghost" onClick={() => cycleBgm(task)}>BGM：{BGM_LABEL[flow.bgm || 'tension']}</button>
                                  <button type="button" className="fbtn primary" onClick={() => renderFlow(task)}>出视频</button>
                                </>
                              )
                            }
                            if (flow.step === 'rendering') {
                              return <button type="button" className="fbtn" disabled>出视频中…</button>
                            }
                            if (flow.step === 'done') {
                              return (
                                <>
                                  <span className="statechip on">已完成</span>
                                  <button type="button" className="fbtn ghost" onClick={async () => { await loadArtifacts(flow.projectId); setTab('materials') }}>看成片</button>
                                </>
                              )
                            }
                            return <button type="button" className="fbtn primary" onClick={() => startFlow(task)}>继续</button>
                          })()}
                          {flows[task.id]?.projectId ? (
                            <>
                              <button type="button" className="fbtn ghost" disabled={running} onClick={() => startFlow(task)}>按选集重建</button>
                              <button
                                type="button"
                                className="linkbtn"
                                onClick={() => setFlow(task.id, { projectId: '', step: '', autoStarted: false, message: '已清空，可重新填选集导入' })}
                              >
                                清空流程
                              </button>
                            </>
                          ) : null}
                        </div>
                        {flows[task.id]?.message ? <div className="hint taskhint">{flows[task.id].message}</div> : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="strip-empty" style={{ marginTop: 12 }}>还没有任务：接单后把任务页内容粘进来</div>
              )}
            </div>
          ) : null}

          {tab === 'materials' ? (
            <>
              {videoArtifact && project ? (
                <div className="pane-card">
                  <div className="vs-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>成片预览</span>
                    <span style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        className="fbtn primary"
                        onClick={async () => {
                          const text = publish?.text || ''
                          try {
                            const result = await api(`/projects/${project.id}/publish-douyin`, { method: 'POST', body: JSON.stringify({ mode: 'fill' }) })
                            notify(`已调起发布器（${result.mode}）：上传 + 填文案 + 勾 AI 声明，停在发布前`)
                            return
                          } catch (error) {
                            // 老 Host 没这个路由：退回「复制文案 + 打开上传页」
                          }
                          const copied = text ? await copyText(text) : false
                          window.open('https://creator.douyin.com/creator-micro/content/upload', '_blank')
                          if (!text) {
                            notify('已打开抖音上传页（还没有发布文案）')
                          } else if (copied) {
                            notify('已复制标题+描述+话题，并打开抖音上传页')
                          } else {
                            setFallbackText(text)
                            notify('浏览器不允许自动复制：文案已放到下方框里，点一下全选再 Ctrl+C')
                          }
                        }}
                      >
                        发布
                      </button>
                      <button
                        type="button"
                        className="fbtn ghost"
                        disabled={!!busy || running}
                        onClick={async () => {
                          try {
                            await api(`/projects/${project.id}/export-jianying`, { method: 'POST' })
                            notify('正在导出剪映包：片段 + 配音 + SRT')
                            setStatus((prev) => ({ ...(prev || {}), phase: 'starting', progress: 1, message: '导出剪映包' }))
                          } catch (error) {
                            fail('导出剪映包失败：' + error.message)
                          }
                        }}
                      >
                        导出剪映包
                      </button>
                    </span>
                  </div>
                  <video className="finalvideo" controls src={artifactUrl(project.id, videoArtifact.path)} />
                  <div className="hint">
                    剪映 11.x 的草稿是加密的，这里导出「按顺序的片段 + 配音 + BGM + SRT」，在剪映里批量导入即可继续编辑。
                  </div>
                </div>
              ) : null}

              {publish ? (
                <div className="pane-card">
                  <div className="vs-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>发布文案</span>
                    <button
                      type="button"
                      className="fbtn ghost"
                      onClick={async () => {
                        const text = publish.text || `${publish.title}\n\n${publish.description} ${(publish.hashtags || []).join(' ')}`
                        const ok = await copyText(text)
                        if (ok) {
                          setFallbackText('')
                          notify('已复制：标题 + 描述 + 话题')
                        } else {
                          setFallbackText(text)
                          notify('浏览器不允许自动复制：下面框里已放好，点一下全选再 Ctrl+C')
                        }
                      }}
                    >
                      复制全部
                    </button>
                  </div>
                  <div className="publish">
                    {project ? (
                      <img
                        className="pubcover"
                        src={artifactUrl(project.id, 'output/cover.jpg')}
                        alt="封面"
                        onError={(event) => { event.currentTarget.style.display = 'none' }}
                      />
                    ) : null}
                    <div className="pubtitle">{publish.title}</div>
                    <div className="pubdesc">{publish.description}</div>
                    <div className="pubtags">
                      {(publish.hashtags || []).map((tag) => (
                        <span key={tag} className="pubtag">{tag}</span>
                      ))}
                    </div>
                    <div className="hint">
                      标题 {publish.titleChars || 0} 字 · 描述 {publish.descChars || 0} 字 · 话题 {(publish.hashtags || []).length} 个
                    </div>
                    <div className="hint" style={{ color: '#ffb454' }}>
                      发布时必勾：自主声明 → 内容由 AI 生成（publish_video.py 已强制；没勾上会中止发布）
                    </div>
                    {fallbackText ? (
                      <textarea
                        className="ta"
                        style={{ minHeight: 96 }}
                        readOnly
                        value={fallbackText}
                        onFocus={(event) => event.currentTarget.select()}
                        onClick={(event) => event.currentTarget.select()}
                      />
                    ) : null}
                  </div>
                </div>
              ) : null}

              <div className="pane-card">
                <div className="vs-title">素材来源</div>
                <div className="inlinerow">
                  <input
                    className="ti grow"
                    placeholder="素材目录，点「选择文件夹」从原片开始"
                    value={dir}
                    onChange={(event) => setDir(event.target.value)}
                  />
                  <button type="button" className="bluebtn" onClick={pickMaterialFolder} disabled={busy === 'scan'}>
                    选择文件夹
                  </button>
                  <button type="button" className="mini" onClick={() => scan()} disabled={busy === 'scan'}>
                    {busy === 'scan' ? '扫描中…' : '扫描'}
                  </button>
                  <button type="button" className="mini" onClick={addFiles} disabled={busy === 'add'}>
                    添加文件
                  </button>
                </div>
                <div className="hint">
                  「选择文件夹」默认打开原片目录（{materialRoot() || '~/Desktop/短剧解说/原片'}）；选到某一部就自动扫描。
                  支持 mp4/mov/mkv/avi/wmv/flv/webm/m4v/ts；单批最多 30 个素材、总时长 ≤180 分钟。
                </div>

                {materials.length ? (
                  <>
                    <div className="sum">
                      共 <b>{materials.length}</b> 个素材 · 总时长 <b>{fmtSpoken(totalDuration)}</b>
                      {materials.length > 30 || totalDuration > 180 * 60 ? (
                        <span className="over"> 超出上限：最多 30 个素材 / 180 分钟</span>
                      ) : null}
                    </div>
                    <table className="mtab">
                      <thead>
                        <tr>
                          <th style={{ width: 78 }}>缩略图</th>
                          <th>文件名</th>
                          <th style={{ width: 74 }}>时长</th>
                          <th style={{ width: 92 }}>分辨率</th>
                          <th style={{ width: 72 }}>编码</th>
                          <th style={{ width: 82 }}>大小</th>
                          <th style={{ width: 56 }} />
                        </tr>
                      </thead>
                      <tbody>
                        {materials.map((item) => (
                          <tr key={item.path}>
                            <td>
                              <Thumb path={item.path} />
                            </td>
                            <td className="cellname" title={item.path}>
                              {item.name}
                            </td>
                            <td>{fmtDuration(item.duration)}</td>
                            <td>{item.width && item.height ? `${item.width}×${item.height}` : '—'}</td>
                            <td>{item.codec || '—'}</td>
                            <td>{fmtSize(item.size)}</td>
                            <td>
                              <button type="button" className="linkbtn" onClick={() => removeMaterial(item.path)}>
                                移除
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </>
                ) : (
                  <div className="strip-empty" style={{ marginTop: 12 }}>
                    暂无素材：填写目录后点「扫描」，或用「添加文件」选择视频
                  </div>
                )}
              </div>

              <div className="pane-card">
                <div className="vs-title">
                  转写摘要
                  <button
                    type="button"
                    className="linkbtn right"
                    onClick={() => (project?.id ? loadArtifacts(project.id) : notify('还没有项目'))}
                  >
                    刷新
                  </button>
                </div>
                {transcriptRows(transcript).length ? (
                  <table className="mtab">
                    <thead>
                      <tr>
                        <th>素材</th>
                        <th style={{ width: 90 }}>段数</th>
                        <th style={{ width: 90 }}>语言</th>
                        <th style={{ width: 90 }}>字数</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transcriptRows(transcript).map((row) => (
                        <tr key={row.key}>
                          <td className="cellname">{row.name}</td>
                          <td>{row.segments}</td>
                          <td>{row.language || '—'}</td>
                          <td>{row.chars || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="hint">跑过 ASR 之后，这里显示 transcript.json 的转写摘要。</div>
                )}
              </div>

              <div className="pane-card">
                <div className="vs-title">
                  文案预览
                  <span className="subtle">
                    {scriptStats.lines.length ? `${scriptStats.lines.length} 句 / ${scriptStats.chars} 字 · 目标 ${scriptStats.target} 字` : '尚无文案'}
                  </span>
                  <button
                    type="button"
                    className="linkbtn right"
                    onClick={() => (project?.id ? loadArtifacts(project.id) : notify('还没有项目'))}
                  >
                    刷新
                  </button>
                </div>
                {scriptStats.lines.length ? (
                  <div className="scriptlist">
                    {scriptStats.lines.map((line, index) => (
                      <div className="scriptline" key={`${index}-${line.slice(0, 6)}`}>
                        <i>{String(index + 1).padStart(2, '0')}</i>
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="hint">生成文案后出现在这里（同时写入 output/script.json）。</div>
                )}
                {openArtifacts.length ? (
                  <Artifacts projectId={project?.id} items={openArtifacts} />
                ) : null}
              </div>
            </>
          ) : null}
        </div>

        <div className="footerbar">
          {running ? (
            <div className="footprog">
              <div className="pbar">
                <i style={{ width: `${clamp(Number(status.progress) || 0, 0, 100)}%` }} />
              </div>
              <span className="footphase">
                {status.stage && status.stage !== status.phase ? `${status.stage} · ` : ''}
                {status.phase} · {status.progress || 0}%
              </span>
            </div>
          ) : null}
          <button
            type="button"
            className="fbtn ghost"
            disabled={!!busy}
            onClick={() => startRun('plan')}
            title="只创建项目并生成文案，不合成视频"
          >
            仅创建项目
          </button>
          <button
            type="button"
            className="fbtn primary"
            disabled={!!busy || running}
            onClick={() => startRun('full')}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {busy === 'full' ? '提交中…' : running ? '生成中…' : '生成视频'}
          </button>
        </div>
      </div>

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  )
}

const artifactIcon = (name) => {
  const lower = String(name || '').toLowerCase()
  if (lower.endsWith('.mp4')) return '🎞'
  if (/\.(jpe?g|png|webp)$/.test(lower)) return '🖼'
  return '📄'
}


function StepBar({ stages, activeKey, onPick, counts, tick }) {
  const total = counts?.total || stages.length || 6
  const done = counts?.withArtifact || 0
  const overall = Math.round((done / Math.max(1, total)) * 100)
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span className="thint">总进度</span>
        <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'var(--line)', overflow: 'hidden' }}>
          <div style={{ width: `${overall}%`, height: '100%', background: 'var(--accent)', transition: 'width .3s' }} />
        </div>
        <span className="thint">{done}/{total} 步完成 · {overall}%</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.max(1, stages.length)}, minmax(0, 1fr))`, gap: 6 }}>
        {stages.map((item) => {
          const active = item.key === activeKey
          const running = item.status === 'running'
          const failed = item.status === 'failed'
          const finished = item.status === 'done'
          const pct = running ? Math.max(4, Math.min(100, Number(item.progress) || 0))
            : finished ? 100 : 0
          const color = failed ? 'var(--danger, #ef4444)'
            : running ? '#f59e0b'
              : finished ? (item.verdict === 'inaccurate' ? 'var(--danger, #ef4444)' : 'var(--accent)')
                : '#6b7280'
          const elapsed = running && item.startedAt
            ? Math.max(0, Math.round((Date.now() - new Date(item.startedAt).getTime()) / 1000))
            : 0
          const badge = failed ? '失败'
            : running ? `运行中 ${pct}%${elapsed ? ` · ${elapsed}s` : ''}`
              : finished ? (item.verdict === 'inaccurate' ? '不准确' : item.verdict === 'accurate' ? '准确' : '已完成')
                : '等待'
          const line = running ? (item.message || '正在准备…')
            : failed ? (item.error || '失败')
              : finished ? `${item.seconds ? item.seconds + 's' : ''}${Object.keys(item.summary || {}).length ? ' · ' + Object.keys(item.summary).slice(0, 2).join('/') : ''}`
                : '还没开始'
          return (
            <div key={item.key} role="button" tabIndex={0}
              onClick={() => onPick(item.key)}
              onKeyDown={(event) => { if (event.key === 'Enter') onPick(item.key) }}
              title={line}
              style={{
                cursor: 'pointer', padding: '8px 8px 7px',
                border: `1px solid ${active ? 'var(--accent)' : 'var(--line)'}`,
                borderTop: `3px solid ${color}`,
                borderRadius: 8,
                background: active ? 'rgba(79,140,255,.10)' : 'transparent',
                boxShadow: running ? '0 0 0 2px rgba(245,158,11,.18)' : 'none'
              }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontWeight: 700, fontSize: 12.5 }}>{item.no}. {item.title}</span>
                <span className="thint" style={{ marginLeft: 'auto', color }}>{badge}</span>
              </div>
              <div className="thint" style={{ fontSize: 11, marginTop: 2 }}>{item.subtitle}</div>
              <div style={{ height: 5, borderRadius: 3, background: 'var(--line)', overflow: 'hidden', margin: '6px 0 4px' }}>
                <div style={{
                  width: `${pct}%`, height: '100%',
                  background: color,
                  transition: 'width .4s',
                  opacity: running ? 0.95 : 1
                }} />
              </div>
              <div className="thint" style={{
                fontSize: 11, minHeight: 28, lineHeight: '14px',
                overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical'
              }}>{line}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

class ReviewBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('[review] 渲染失败', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="pane-card">
          <div className="vs-title">工作流渲染出错</div>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12, maxHeight: 320, overflow: 'auto' }}>
            {String(this.state.error?.stack || this.state.error?.message || this.state.error)}
          </pre>
          <div className="thint">把上面这段发给我即可定位；其它页签不受影响。</div>
        </div>
      )
    }
    return this.props.children
  }
}

function ReviewPage({ api, API, projectId, projectName, materials, config, onRender }) {
  const [runs, setRuns] = useState([])
  const [data, setData] = useState(null)
  const [stageKey, setStageKey] = useState('asr')
  const [rtab, setRtab] = useState('artifact')
  const [note, setNote] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [texts, setTexts] = useState({})
  const [form, setForm] = useState(() => {
    // 旧项目可能存着历史默认值「轻松口语化」；只要用户没手选过，就迁到新的默认口吻
    let styles = ['第三人称剧情']
    try {
      const chosen = localStorage.getItem('aiv.style.chosen')
      const saved = JSON.parse(localStorage.getItem('aiv.review.styles') || 'null')
      if (chosen) styles = [chosen]
      else if (Array.isArray(saved) && saved[0] && saved[0] !== '轻松口语化') styles = saved
    } catch { /* ignore */ }
    let copyModel = 'ai-hive/gemini-4-argon'
    try {
      const savedModel = localStorage.getItem('aiv.copy.model')
      if (savedModel) copyModel = savedModel
    } catch { /* ignore */ }
    return { wordCount: 500, styles, copyModel, technique: '钩子-反转-留扣', vlm: true, useFacts: true, sceneThreshold: 0.3 }
  })
  const [variants, setVariants] = useState([])
  const [tick, setTick] = useState(0)
  const [pipe, setPipe] = useState(null)
  const [autoRender, setAutoRender] = useState(false)
  const [projects, setProjects] = useState([])
  const [pickedId, setPickedId] = useState(projectId || '')
  const [projectMaterials, setProjectMaterials] = useState([])
  const [projectConfig, setProjectConfig] = useState(null)
  const selectedProject = useRef(pickedId)
  selectedProject.current = pickedId
  const runRequest = useRef(0)
  const [rendered, setRendered] = useState('')
  const [asrOk, setAsrOk] = useState(null)
  const [edlRows, setEdlRows] = useState([])
  const [appliedRun, setAppliedRun] = useState('')
  const appliedOk = Boolean(data && appliedRun === data.runId && (!data.projectId || data.projectId === pickedId))
  const selectedRun = useRef('')
  selectedRun.current = data?.runId || ''
  const [edlPreview, setEdlPreview] = useState(null)
  const edlVideoRef = useRef(null)
  const [edlOpen, setEdlOpen] = useState(false)
  // 第 6 步之后弹出的「文案 ↔ 画面」确认窗
  const [copyMap, setCopyMap] = useState(null)
  const [copyMapOpen, setCopyMapOpen] = useState(false)
  const [copyMapBusy, setCopyMapBusy] = useState(false)
  // 逐句预览：点到哪一行，就在弹窗右侧播那一段原片
  const [copyPreview, setCopyPreview] = useState(null)
  const copyVideoRef = useRef(null)
  // 第 6 步是否已产出文案（决定「确认文案」按钮能不能点）
  const copyDone = Boolean((data?.stages || []).find((item) => item.key === 'copy')?.status === 'done')

  const refreshList = async () => {
    try {
      const payload = await api('/review')
      const rows = payload.runs || []
      setRuns(rows)
      // 只更新列表，绝不因为项目 id 对不上就清空当前工作流
      // （之前每次生成视频后六步全变回「等待」，就是这里 setData(null) 干的）
      return rows
    } catch (error) {
      setMsg(String(error.message || error))
    }
  }

  const openRun = async (runId) => {
    if (selectedProject.current !== pickedId) return
    const request = ++runRequest.current
    try {
      const payload = await api(`/review/${encodeURIComponent(runId)}`)
      if (request !== runRequest.current || pickedId !== selectedProject.current) return
      const owner = payload.state.projectId || pickedId
      if (owner !== pickedId) return
      if (runId !== selectedRun.current) {
        setCopyMapOpen(false)
        setCopyMap(null)
        setVariants([])
      }
      setData(payload.state)
      try {
        if (owner) localStorage.setItem('aiv.review.run.' + owner, runId)
      } catch { /* 隐私模式忽略 */ }
      const copyStage = (payload.state.stages || []).find((item) => item.key === 'copy')
      const manifest = (copyStage?.artifacts || []).find((file) => /06-copy\.json$/i.test(String(file)))
      if (manifest) {
        fetch(`${API}/review-file?runId=${encodeURIComponent(runId)}&path=${encodeURIComponent(manifest)}`)
          .then((response) => response.json())
          .then((list) => {
            if (request === runRequest.current) setVariants(Array.isArray(list) ? list : [])
          })
          .catch(() => {})
      } else {
        setVariants([])
      }
      setShowNew(false)
      setNote('')
      setTexts({})
      const stages = payload.state.stages || []
      if (!stages.some((item) => item.key === stageKey)) setStageKey('asr')
    } catch (error) {
      setMsg(String(error.message || error))
    }
  }

  useEffect(() => { setPickedId(projectId || '') }, [projectId])

  useEffect(() => {
    void api('/asr/status').then((payload) => setAsrOk(Boolean(payload.ok))).catch(() => setAsrOk(false))
  }, [])

  useEffect(() => {
    void api('/projects')
      .then((payload) => setProjects(payload.projects || []))
      .catch(() => setProjects([]))
  }, [])

  useEffect(() => {
    let alive = true
    setProjectMaterials([])
    setProjectConfig(null)
    if (!pickedId) return
    void api(`/projects/${encodeURIComponent(pickedId)}`)
      .then((payload) => {
        if (!alive) return
        const project = payload.project || {}
        setProjectMaterials(project.materials || [])
        setProjectConfig(project.config || null)
      })
      .catch(() => {})
    return () => { alive = false }
  }, [pickedId])

  // 切项目时仅恢复属于这个项目的流程。
  useEffect(() => {
    let alive = true
    ++runRequest.current
    setData(null)
    setCopyMapOpen(false)
    setAppliedRun('')
    setAutoRender(false)
    setVariants([])
    setPipe(null)
    const restore = async () => {
      const rows = await refreshList()
      if (!alive || !Array.isArray(rows)) return
      const storeKey = pickedId ? 'aiv.review.run.' + pickedId : ''
      const remembered = storeKey ? localStorage.getItem(storeKey) : ''
      const matched = rows.filter((run) => run.projectId === pickedId)
      const target = matched.find((run) => run.runId === remembered)?.runId || matched[0]?.runId
      if (!target) return
      void openRun(target)
    }
    void restore()
    return () => { alive = false }
  }, [pickedId])

  useEffect(() => {
    if (!pickedId) return undefined
    let alive = true
    const pull = async () => {
      try {
        const { state: status } = await api(`/projects/${encodeURIComponent(pickedId)}/status`)
        if (!alive) return
        const phase = String(status?.phase || '')
        if (PIPE_PHASES[phase] && !['done', 'plan', 'idle', 'failed', 'created', 'canceled'].includes(phase)) {
          setPipe({
            phase,
            label: PIPE_PHASES[phase].label,
            step: PIPE_PHASES[phase].step,
            progress: Number(status?.progress || 0),
            message: String(status?.message || '')
          })
        } else {
          setPipe(null)
        }
      } catch {
        if (alive) setPipe(null)
      }
    }
    void pull()
    const timer = setInterval(pull, 1500)
    return () => { alive = false; clearInterval(timer) }
  }, [pickedId])
  useEffect(() => {
    const anyRunning = (data?.stages || []).some((item) => item.status === 'running')
    if (!anyRunning) return undefined
    const beat = setInterval(() => setTick((value) => value + 1), 1000)
    return () => clearInterval(beat)
  }, [data])

  useEffect(() => {
    if (!data) return undefined
    const running = (data.stages || []).some((item) => item.status === 'running')
    if (!running) return undefined
    const runningKey = (data.stages || []).find((item) => item.status === 'running')?.key
    if (runningKey && runningKey !== stageKey) setStageKey(runningKey)
    const timer = setTimeout(() => { void openRun(data.runId) }, 1200)
    return () => clearTimeout(timer)
  }, [data])

  const stage = (data?.stages || []).find((item) => item.key === stageKey) || (data?.stages || [])[0]
  // 运行中但 updatedAt 很久没动 → 判定为「看起来卡住了」
  const stalledMin = (() => {
    if (stage?.status !== 'running') return 0
    const stamp = stage.updatedAt || stage.startedAt
    if (!stamp) return 0
    const at = Date.parse(stamp.endsWith('Z') ? stamp : stamp + 'Z')
    if (!Number.isFinite(at)) return 0
    return Math.max(0, Math.floor((Date.now() - at) / 60000))
  })()

  useEffect(() => {
    if (!data || !autoRender || !onRender || !pickedId || (data.projectId && data.projectId !== pickedId)) return
    const stages = data.stages || []
    const allDone = stages.length > 0 && stages.every((item) => item.status === 'done')
    if (allDone && rendered !== data.runId) {
      setRendered(data.runId)
      setMsg('六步全部完成 → 自动开始渲染成片')
      api(`/review/${encodeURIComponent(data.runId)}/apply`, {
        method: 'POST', body: JSON.stringify({ projectId: pickedId, style: form.styles[0] || '' }),
        timeoutMs: 5 * 60 * 1000
      }).then((applied) => onRender(applied.projectId)).catch((error) => setMsg(error.message))
    }
  }, [data, pickedId, autoRender, onRender, rendered, form.styles])

  useEffect(() => {
    if (!stage) return
    setNote(stage.note || '')
    const need = (stage.artifacts || []).find((file) => /\.(srt|md|json|txt)$/i.test(String(file)))
    if (!need || texts[stage.key]) return
    fetch(`${API}/review-file?runId=${encodeURIComponent(data.runId)}&path=${encodeURIComponent(need)}`)
      .then((response) => response.text())
      .then((body) => setTexts((prev) => ({ ...prev, [stage.key]: body })))
      .catch(() => {})
  }, [stageKey, data])

  const runAllStages = async () => {
    if (!data) return
    setMsg('连续运行：1→6 依次执行，完成后自动落脚本')
    try {
      await api(`/review/${encodeURIComponent(data.runId)}/run`, {
        method: 'POST',
        body: JSON.stringify({
          force: false,
          autoApply: !autoRender,
          style: form.styles[0] || '第三人称剧情',
          copyModel: form.copyModel || 'ai-hive/gemini-4-argon',
          wordCountAuto: true
        })
      })
      setRendered('')
      setTimeout(() => { void openRun(data.runId) }, 800)
    } catch (error) {
      setMsg(String(error.message || error))
    }
  }

  // 预览与渲染共享后端确认的逐句源片区间。
  // 前端另算一份必然会错配，所以接口不可用时只提示，不显示错的画面。

  // 打开某一句的画面预览：从该句锚点前 1.5 秒起播
  const previewShot = (row) => {
    if (!row || !row.path) return
    // 段用 start，句用 t：统一成 begin，整段播放才有正确的结束点
    const begin = Number(row.t != null ? row.t : row.start) || 0
    const span = Number(row.duration) || 0
    setCopyPreview({
      path: row.path, t: begin, no: row.no,
      text: row.text || '', episode: row.episode, epName: row.epName,
      from: row.frameFrom || (span ? 'group' : ''),
      fallback: false, error: null,
      end: span ? begin + span : 0
    })
  }

  // 段微调：换集 / 挪秒。改完立刻重新请求（后端会把 override 存下来）
  const nudgeGroup = async (group, episodeDelta, startDelta) => {
    if (!data) return
    const next = {
      episode: Math.max(1, Number(group.episode || 1) + (episodeDelta || 0)),
      start: Math.max(0, Number(group.start || 0) + (startDelta || 0))
    }
    setCopyMapBusy(true)
    try {
      const payload = await api(`/review/${encodeURIComponent(data.runId)}/copy-map`, {
        method: 'POST',
        body: JSON.stringify({
          style: copyMap?.style || form.styles?.[0] || '',
          overrides: { [group.no]: next }
        }),
        timeoutMs: 120000
      })
      setCopyMap(payload)
      const after = (payload.groups || []).find((item) => item.no === group.no)
      const applied = after && Number(after.episode) === next.episode
      setMsg(applied
        ? `段${String(group.no).padStart(2, '0')} 已改到 ep${next.episode} @ ${next.start.toFixed(1)}s`
        : '段微调没生效：宿主半没重启（路由未转发 overrides）。重启一次 DSH Desktop 后再点即可')
    } catch (error) {
      setMsg(`调整失败：${String(error.message || error)}`)
    } finally {
      setCopyMapBusy(false)
    }
  }

  // 第 6 步：拉「文案 ↔ 画面」清单并弹窗
  const openCopyMap = async (styleHint) => {
    if (!data) return
    setCopyMapBusy(true)
    setMsg('正在整理「文案 ↔ 画面」…')
    try {
      const style = styleHint || form.styles?.[0] || ''
      const payload = await api(`/review/${encodeURIComponent(data.runId)}/copy-map`, {
        method: 'POST', body: JSON.stringify({ style })
      })
      if (pickedId !== selectedProject.current || data.runId !== selectedRun.current) return
      setCopyMap(payload)
      setCopyMapOpen(true)
      setMsg(`文案 ${payload.lines} 句 / ${payload.chars} 字，画面已逐句对好——确认后点「确认文案，生成完整视频」`)
    } catch (error) {
      // 去掉后端异常的类名前缀，直接给人话
      const text = String(error.message || error)
        .replace(/HTTP \d+ · /, '')
        .replace(/^RuntimeError:\s*/, '')
        .replace(/^ValueError:\s*/, '')
      setMsg(`文案↔画面 拉取失败：${text}`)
    } finally {
      setCopyMapBusy(false)
    }
  }

  const runStage = async () => {
    if (!data || !stage) return
    setBusy(stage.key)
    setMsg(`正在跑「${stage.title}」…`)
    try {
      const payload = { stage: stage.key }
      if (stage.key === 'copy') {
        payload.params = {
          styles: form.styles?.length ? form.styles : ['第三人称剧情'],
          copyModel: form.copyModel || 'ai-hive/gemini-4-argon',
          wordCountAuto: true
        }
      }
      await api(`/review/${encodeURIComponent(data.runId)}/stage`, {
        method: 'POST', body: JSON.stringify(payload), timeoutMs: 20 * 60 * 1000
      })
      setTimeout(() => { void openRun(data.runId); setBusy('') }, 1200)
      // 第 6 步是「文案例行确认点」：跑完直接把文案↔画面摊开给人看
      if (stage.key === 'copy') {
        setTimeout(() => { void openCopyMap(form.styles?.[0] || '') }, 1800)
      }
    } catch (error) {
      setMsg(String(error.message || error))
      setBusy('')
    }
  }

  const sendVerdict = async (verdict) => {
    if (!data || !stage) return
    try {
      const payload = await api(`/review/${encodeURIComponent(data.runId)}/verdict`, {
        method: 'POST', body: JSON.stringify({ stage: stage.key, verdict, note })
      })
      setData(payload.state)
    } catch (error) {
      setMsg(String(error.message || error))
    }
  }

  const resetStage = async () => {
    if (!data || !stage) return
    try {
      const payload = await api(`/review/${encodeURIComponent(data.runId)}/reset`, {
        method: 'POST', body: JSON.stringify({ stage: stage.key })
      })
      setData(payload.state)
      setTexts((prev) => ({ ...prev, [stage.key]: '' }))
    } catch (error) {
      setMsg(String(error.message || error))
    }
  }

  const effectiveMaterials = pickedId === projectId && !projectConfig ? (materials || []) : projectMaterials
  // 解说字数自动：按素材集数走 skill 档位表，用户不用填（改集数会自动跟着变）
  const autoPlan = planForEpisodes(effectiveMaterials.length)
  const autoWordCount = autoPlan ? autoPlan.chars : Number(form.wordCount) || 500

  const createRun = async () => {
    if (!pickedId) { setMsg('先选一个项目'); return }
    if (!effectiveMaterials.length) { setMsg('这个项目还没有素材：去「素材」页扫描目录或添加文件后再回来'); return }
    try {
      const payload = await api('/review', {
        method: 'POST',
        body: JSON.stringify({ ...form, wordCount: autoWordCount, wordCountAuto: true, projectId: pickedId })
      })
      setMsg(`已创建 ${payload.runId}`)
      await refreshList()
      await openRun(payload.runId)
    } catch (error) {
      setMsg(String(error.message || error))
    }
  }

  const counts = data?.counts || { reviewed: 0, total: 6, withArtifact: 0, inaccurate: 0 }
  const files = stage?.artifacts || []

  return (
    <div className="pane-card">
      <div className="vs-title" style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', rowGap: 6, columnGap: 12
      }}>
        <span style={{ flex: '0 0 auto' }}>工作流 · 六步流水线</span>
        <span style={{
          display: 'flex', flexWrap: 'wrap', rowGap: 6, columnGap: 8,
          alignItems: 'center', justifyContent: 'flex-end',
          flex: '1 1 420px', minWidth: 0
        }}>
          <select value={pickedId} onChange={(event) => setPickedId(event.target.value)}
            style={{ maxWidth: 260, minWidth: 150, flex: '0 1 auto', fontSize: 12.5, padding: '4px 8px' }}
            title={projects.find((item) => item.id === pickedId)?.id || ''}>
            <option value="">选择项目…（共 {projects.length} 个）</option>
            {projects.map((item) => {
              const rawName = String(item.name || item.id)
              const short = rawName.length > 18 ? rawName.slice(0, 18) + '…' : rawName
              const suffix = String(item.id || '').split('-').pop().slice(-6)
              return (
                <option key={item.id} value={item.id}
                  style={{ background: '#1a1d24', color: '#e6e8ee' }}>
                  {short} · {suffix}{item.updatedAt ? ' · ' + String(item.updatedAt).slice(5, 16).replace('T', ' ') : ''}
                </option>
              )
            })}
          </select>
          <span className="thint" style={{
            padding: '2px 8px', borderRadius: 999, fontSize: 11,
            border: `1px solid ${asrOk ? '#22c55e' : '#f59e0b'}`,
            color: asrOk ? '#22c55e' : '#f59e0b', cursor: asrOk ? 'default' : 'pointer'
          }} onClick={async () => {
            if (asrOk) return
            try {
              const result = await api('/asr/start', { method: 'POST' })
              setAsrOk(Boolean(result.ok))
              setMsg(result.ok ? 'ASR 服务已启动' : `ASR 启动失败：${result.why}`)
            } catch (error) {
              setMsg(String(error.message || error))
            }
          }}>
            ASR {asrOk === null ? '检测中' : asrOk ? '在线' : '离线 · 点此启动'}
          </span>
          <span className="thint">素材 {effectiveMaterials.length} 个</span>
          <span className="thint">完成 {counts.withArtifact}/{counts.total}</span>
          <label className="thint" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            <input type="checkbox" checked={autoRender} onChange={(event) => setAutoRender(event.target.checked)} />
            跑完自动开渲
          </label>
          {/* 换行断点：第一行放状态（项目/ASR/素材/完成），第二行整排放动作按钮 */}
          <span style={{ flexBasis: '100%', height: 0 }} />
          <button type="button" className="fbtn primary" onClick={runAllStages} disabled={!data}>连续运行</button>
          <button type="button" className="fbtn" disabled={!data || !copyDone}
          title={copyDone
            ? '逐句看「文案 ↔ 画面」，确认后才会按这张表剪辑'
            : '先生成第 6 步「生成解说文案」，这里才能确认'}
          onClick={() => { void openCopyMap(form.styles?.[0] || '') }}>
          {copyMapBusy ? '整理中…' : (appliedOk ? '① 已确认 · 再检查' : '① 确认文案')}
        </button>
        <button type="button" className="fbtn primary" disabled={!data || !appliedOk}
          title={appliedOk
            ? '按确认过的文案 + 对应表拼成片'
            : '先点左边「① 确认文案」，确认后这里才会亮'}
          onClick={async () => {
            try { await onRender(data.projectId || pickedId) } catch (error) { setMsg(error.message) }
          }}>
          {appliedOk ? '② 生成视频' : '② 生成视频 ⏳'}
        </button>
          <button type="button" className="fbtn ghost" disabled={!data} onClick={async () => {
            if (!data) return
            const seconds = Number(window.prompt('高光片目标时长（秒）', '60') || 60)
            setMsg(`纯原片高光：正在挑选精彩片段并渲染（约 1–3 分钟）…`)
            try {
              const result = await api(`/review/${encodeURIComponent(data.runId)}/highlight`, {
                method: 'POST',
                body: JSON.stringify({ target: seconds, bgm: config?.bgm || '' })
              })
              setMsg(`高光片完成：${result.seconds}s / ${result.plan} 段 → ${result.path}`)
            } catch (error) {
              setMsg(String(error.message || error))
            }
          }}>纯原片高光</button>
          <span style={{ marginLeft: 'auto' }} />
          <button type="button" className="fbtn ghost" disabled={!pickedId} onClick={async () => {
            if (!pickedId) return
            try {
              const info = await api(`/projects/${encodeURIComponent(pickedId)}/voice`)
              setMsg(`配音轨：${info.ttsLines} 句 / ${(info.bytes / 1024 / 1024).toFixed(1)} MB`)
              if (info.url) window.open(info.url, '_blank')
            } catch (error) {
              setMsg(String(error.message || error))
            }
          }}>试听配音</button>
          <button type="button" className="fbtn ghost" onClick={() => {
              // 只有用户主动点「新建流程」才把当前工作流清空重来
              setShowNew((value) => !value)
              setTexts({})
              setVariants([])
              setCopyMap(null)
              setCopyMapOpen(false)
              setAppliedRun('')
              try { if (pickedId) localStorage.removeItem('aiv.review.run.' + pickedId) } catch { /* ignore */ }
            }}>新建流程</button>
        </span>
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', margin: '10px 0 4px' }}>
        <span className="thint">脚本生成模型</span>
        <select value={form.copyModel || 'ai-hive/gemini-4-argon'}
          onChange={(event) => {
            const picked = event.target.value
            setForm({ ...form, copyModel: picked })
            try { localStorage.setItem('aiv.copy.model', picked) } catch { /* ignore */ }
          }}
          style={{ minWidth: 190, fontSize: 12.5, padding: '4px 8px' }} aria-label="脚本生成模型">
          <option value="ai-hive/gemini-4-argon" style={{ background: '#1a1d24', color: '#e6e8ee' }}>
            Gemini 4（ai-hive/gemini-4-argon）
          </option>
          <option value="deepseek-account/deepseek-flash" style={{ background: '#1a1d24', color: '#e6e8ee' }}>
            DeepSeek Flash（deepseek-flash）
          </option>
        </select>
        <span className="thint">解说文案风格</span>
        <select value={form.styles[0] || '第三人称剧情'}
          onChange={(event) => {
            const picked = event.target.value
            setForm({ ...form, styles: [picked] })
            try { localStorage.setItem('aiv.style.chosen', picked) } catch { /* ignore */ }
          }}
          style={{ minWidth: 150, fontSize: 12.5, padding: '4px 8px' }} aria-label="解说文案风格">
          {COPY_STYLES.map((style) => (
            <option key={style} value={style} style={{ background: '#1a1d24', color: '#e6e8ee' }}>{style}</option>
          ))}
        </select>
        <span className="thint">写作手法</span>
        <select value={form.technique || "钩子-反转-留扣"}
          onChange={(event) => setForm({ ...form, technique: event.target.value })}
          style={{ minWidth: 140, fontSize: 12.5, padding: '4px 8px' }} aria-label="写作手法">
          {['钩子-反转-留扣', '倒叙复盘', '对比并置', '阶梯加码', '白描推进'].map((item) => (
            <option key={item} value={item} style={{ background: '#1a1d24', color: '#e6e8ee' }}>{item}</option>
          ))}
        </select>
        <span className="thint">（字数/时长自动定 · 第 6 步按所选模型与剧情生成）</span>
      </div>

      {showNew ? (
        <div style={{ display: 'grid', gap: 8, margin: '10px 0', padding: 10, border: '1px solid var(--line)', borderRadius: 8 }}>
          <div className="thint">
            当前项目：<b>{projects.find((item) => item.id === pickedId)?.name || projectName || '（未选）'}</b>
            {' · '}素材 {effectiveMaterials.length} 个
            {effectiveMaterials.length ? '（第 1 步会逐集转录）'
              : (projectConfig?.sourceDir ? ' · 运行时会扫描素材目录' : ' → 先去「素材」页扫描/添加文件')}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="thint">解说字数（自动）</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <b style={{ fontSize: 15 }}>{autoWordCount}</b>
              <span className="thint" style={{ fontSize: 12 }}>
                {autoPlan
                  ? `体量上限 ≈ ${autoPlan.label}（${autoPlan.episodes} 集 · 解说到顶 ${autoPlan.narration}s / ${autoPlan.chars} 字 · 原片 ${Math.round(autoPlan.ratio * 100)}% ≈ ${autoPlan.clipSeconds}s）· 实际字数在第6步按字幕量＋剧情拍数定`
                  : '（先加素材，这里会给出体量上限）'}
              </span>
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="thint">第6步：按上方选定的「{form.styles[0] || '第三人称剧情'}」+「{form.technique || '钩子-反转-留扣'}」生成</span>
          </div>
          <div>
            <button type="button" className="fbtn" onClick={createRun}
              disabled={!pickedId || (!effectiveMaterials.length && !projectConfig?.sourceDir)}>
              创建工作流
            </button>
          </div>
        </div>
      ) : null}

      {data ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginTop: 10 }}>
          {pipe ? (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10,
              padding: '8px 10px', border: '1px solid #f59e0b', borderRadius: 8,
              background: 'rgba(245,158,11,.10)'
            }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#f59e0b' }}>管线运行中</span>
              <span className="thint" style={{ minWidth: 88 }}>{pipe.label}</span>
              <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'var(--line)', overflow: 'hidden' }}>
                <div style={{ width: `${Math.max(2, Math.min(100, pipe.progress))}%`, height: '100%', background: '#f59e0b', transition: 'width .4s' }} />
              </div>
              <span className="thint" style={{ minWidth: 42 }}>{pipe.progress}%</span>
              <span className="thint" style={{ maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                title={pipe.message}>{pipe.message}</span>
            </div>
          ) : null}

          <StepBar stages={data.stages || []} activeKey={stageKey} counts={data.counts} tick={tick}
            onPick={(key) => { setStageKey(key); setRtab('artifact') }} />

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{stage ? `${stage.no}. ${stage.title}` : '—'}</div>
                <div className="thint">{stage ? `${stage.subtitle} · ${REVIEW_STATUS[stage.status] || stage.status}` : ''}
                  {stage?.error ? ` · ${stage.error}` : ''}</div>
              </div>
              <span style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="fbtn ghost" onClick={resetStage}>重置</button>
                <button type="button" className="fbtn primary" onClick={runStage} disabled={busy === stage?.key || stage?.status === 'running'}>
                  {stage?.status === 'done' ? '重新生成' : '生成这一步'}
                </button>
              </span>
            </div>

            <div style={{ display: 'flex', gap: 8, margin: '10px 0', alignItems: 'center' }}>
              <span className="thint">
                {stage?.status === 'running'
                  ? (stalledMin >= 3
                      ? `已 ${stalledMin} 分钟没有进展，可能卡住了（进程可能已被系统/杀软中断）——点「重置」后可重跑，或看右下方执行日志`
                      : '正在跑，进度见上方进度条')
                  : stage?.status === 'done' ? '这一步已完成，不满意点右上「重新生成」' : '还没跑：点右上「生成这一步」'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--line)' }}>
              {[['artifact', '生成产物'], ['input', '输入参数'], ['summary', '结果摘要'], ['log', '执行日志']].map(([id, label]) => (
                <button key={id} type="button" className="fbtn ghost"
                  style={{ borderBottom: `2px solid ${rtab === id ? 'var(--accent)' : 'transparent'}`, borderRadius: 0 }}
                  onClick={() => setRtab(id)}>{label}</button>
              ))}
            </div>

            <div style={{ marginTop: 10, minHeight: 240 }}>
              {rtab === 'summary' ? (
                Object.keys(stage?.summary || {}).length ? (
                  <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '4px 10px', fontSize: 12 }}>
                    {Object.entries(stage.summary).map(([key, value]) => (
                      <React.Fragment key={key}>
                        <span className="thint">{key}</span>
                        <span style={{ wordBreak: 'break-all' }}>{String(value)}</span>
                      </React.Fragment>
                    ))}
                  </div>
                ) : <div className="thint">还没有结果摘要</div>
              ) : null}

              {rtab === 'log' ? (
                <pre style={{ maxHeight: 320, overflow: 'auto', fontSize: 11.5, whiteSpace: 'pre-wrap' }}>
                  {(stage?.log || []).join('\n') || '（无日志）'}
                </pre>
              ) : null}

              {rtab === 'input' ? (
                <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '4px 10px', fontSize: 12 }}>
                  {[['源视频', data.video], ['字幕', data.srt || '（走 ASR）'], ['作品名', data.name],
                    ['题材', data.genre], ['字数', data.wordCount], ['口吻', data.style || '默认'],
                    ['结构手法', data.technique || '默认'], ['视觉描述', data.vlm ? '开' : '关'],
                    ['人物事实卡', data.useFacts ? '开' : '关'], ['runId', data.runId]].map(([key, value]) => (
                      <React.Fragment key={key}>
                        <span className="thint">{key}</span>
                        <span style={{ wordBreak: 'break-all' }}>{String(value ?? '')}</span>
                      </React.Fragment>
                    ))}
                </div>
              ) : null}

              {rtab === 'artifact' && stage?.key === 'copy' ? (
                <div style={{ display: 'grid', gap: 8, marginBottom: 10 }}>
                  {variants.map((item) => (
                    <div key={item.key} style={{ border: '1px solid var(--line)', borderRadius: 8, padding: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <b style={{ fontSize: 12.5 }}>{item.style} · {item.chars} 字 · {item.sentences} 句</b>
                        <button type="button" className="fbtn primary" disabled={!pickedId}
                          onClick={async () => {
                            try {
                              const result = await api(`/review/${encodeURIComponent(data.runId)}/apply`, {
                                method: 'POST', body: JSON.stringify({ style: item.style, projectId: pickedId })
                              })
                              setMsg(`已写入 script_review.json（${result.style}，${result.lines} 句）——确认文案后点右上「生成视频」`)
                              setAppliedRun(data.runId)
                            } catch (error) {
                              setMsg(String(error.message || error))
                            }
                          }}>用这份开渲</button>
                      </div>
                      <div className="thint" style={{ marginTop: 6 }}>{item.opening}</div>
                      <pre style={{ maxHeight: 160, overflow: 'auto', fontSize: 11.5, whiteSpace: 'pre-wrap' }}>{item.text}</pre>
                    </div>
                  ))}
                </div>
              ) : null}

              {rtab === 'artifact' ? (
                files.length ? (
                  <div style={{ display: 'grid', gap: 8 }}>
                    {files.map((file) => {
                      const name = String(file).split(/[\\/]/).pop()
                      const url = `${API}/review-file?runId=${encodeURIComponent(data.runId)}&path=${encodeURIComponent(file)}`
                      if (/\.(png|jpe?g|webp)$/i.test(name)) {
                        return <img key={file} src={url} alt={name} style={{ maxWidth: '100%', borderRadius: 8 }} />
                      }
                      if (/\.mp4$/i.test(name)) {
                        return <video key={file} src={url} controls style={{ width: '100%', borderRadius: 8 }} />
                      }
                      if (!/\.[a-z0-9]+$/i.test(name)) {
                        return <div key={file} className="thint">目录：{name}（抽帧 {stage?.summary?.['抽帧'] || '—'} 张）</div>
                      }
                      return (
                        <div key={file}>
                          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            <b style={{ fontSize: 12 }}>{name}</b>
                            <a className="thint" href={url} target="_blank" rel="noreferrer">打开</a>
                          </div>
                          <pre style={{ maxHeight: 240, overflow: 'auto', fontSize: 11.5, whiteSpace: 'pre-wrap' }}>
                            {String(texts[stage?.key] || '').slice(0, 8000) || '读取中…'}
                          </pre>
                        </div>
                      )
                    })}
                  </div>
                ) : <div className="thint">当前步骤没有可用产物</div>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="thint" style={{ marginTop: 12 }}>
          还没有流程：还没有这个项目的工作流：点右上「新建流程」，会读取当前项目的素材。
        </div>
      )}

      <div style={{ display: 'grid', gap: 6, marginTop: 8 }}>
        <button type="button" className="fbtn ghost" style={{ justifySelf: 'start' }} onClick={async () => {
          if (!pickedId) return setMsg('先选项目')
          if (edlOpen) { setEdlOpen(false); return }
          try {
            const data = await api(`/projects/${encodeURIComponent(pickedId)}/edl`)
            setEdlRows(data.rows || [])
            setEdlOpen(true)
          } catch (error) { setMsg(String(error.message || error)) }
        }}>{edlOpen ? '收起 文案↔画面' : '查看 文案↔画面'}</button>
        {edlOpen ? (
          <div style={{ maxHeight: 260, overflow: 'auto', border: '1px solid var(--line)', borderRadius: 8 }}>
            {edlRows.map((row) => (
              <div key={row.index} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '4px 8px', borderBottom: '1px solid var(--line)', fontSize: 12 }}>
                <span className="thint" style={{ width: 38, flex: '0 0 auto' }}>{row.kind === 'hook' ? '钩子' : row.kind === 'original' ? '原声' : '解说'}</span>
                {row.path ? (
                  <img
                    src={`${API}/thumb?path=${encodeURIComponent(row.path)}&t=${row.start}`}
                    alt=""
                    loading="lazy"
                    style={{ width: 44, height: 78, objectFit: 'cover', borderRadius: 4, flex: '0 0 auto', background: '#111' }}
                  />
                ) : <span style={{ width: 44, flex: '0 0 auto' }} />}
                <span className="thint" style={{ width: 132, flex: '0 0 auto' }}>
                  {row.material} @ {row.start.toFixed(1)}s · {row.duration.toFixed(1)}s
                  {row.score === null || row.score === undefined ? '' : ` · 对齐 ${row.score.toFixed(2)}`}
                </span>
                <span
                  title={row.text || ''}
                  style={{
                    flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    color: (row.score !== null && row.score !== undefined && row.score < 0.15) ? '#ff9c9c' : undefined
                  }}
                >{row.text || '（原片原声）'}</span>
                <button type="button" className="mini" title="预览这一段"
                  onClick={() => setEdlPreview({ path: row.path, start: row.start })}>预览</button>
                <button type="button" className="mini" onClick={async () => {
                  try {
                    const r = await api(`/projects/${encodeURIComponent(pickedId)}/edl`, { method: 'POST', body: JSON.stringify({ index: row.index, delta: -1 }) })
                    setEdlRows((prev) => prev.map((item) => item.index === row.index ? { ...item, start: r.start } : item))
                  } catch (error) { setMsg(String(error.message || error)) }
                }}>◀</button>
                <button type="button" className="mini" onClick={async () => {
                  try {
                    const r = await api(`/projects/${encodeURIComponent(pickedId)}/edl`, { method: 'POST', body: JSON.stringify({ index: row.index, delta: 1 }) })
                    setEdlRows((prev) => prev.map((item) => item.index === row.index ? { ...item, start: r.start } : item))
                  } catch (error) { setMsg(String(error.message || error)) }
                }}>▶</button>
              </div>
            ))}
          </div>
        ) : null}
        <button type="button" className="fbtn ghost" style={{ justifySelf: 'start' }}
          disabled={copyMapBusy}
          onClick={() => { void openCopyMap(form.styles?.[0] || '') }}>
          {copyMapBusy ? '整理中…' : '文案 ↔ 画面（第6步产物）'}
        </button>
        {copyMapOpen && copyMap ? (
          <div style={{
            position: 'fixed', inset: 0, zIndex: 2147483000, background: 'rgba(6,8,12,.9)',
            display: 'flex', flexDirection: 'column', padding: 16
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
              <b style={{ fontSize: 15 }}>文案 ↔ 画面</b>
              <span className="thint">
                第 6 步产物 · {copyMap.lines} 句 / {copyMap.chars} 字 / 约 {Math.round(copyMap.seconds)} 秒
                {copyMap.style ? ` · 风格 ${copyMap.style}` : ''} · 素材 {copyMap.episodes} 集
                {copyMap.missingFrame ? ` · ${copyMap.missingFrame} 句没有画面锚点` : ''}
              </span>
              <span style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                <button type="button" className="fbtn ghost" onClick={() => setCopyMapOpen(false)}>返回改文案</button>
                <button type="button" className="fbtn primary" onClick={async () => {
                  // 先把这份文案落成 script_review.json + 对应表，再开渲；
                  // 顺序反了的话渲染读到的是旧剧本，画面自然也旧。
                  try {
                    setMsg('正在写入文案与画面对应表…')
                    const applied = await api(`/review/${encodeURIComponent(data.runId)}/apply`, {
                      method: 'POST',
                      body: JSON.stringify({
                        style: copyMap?.style || form.styles?.[0] || '',
                        projectId: pickedId || data.projectId || ''
                      }),
                      timeoutMs: 5 * 60 * 1000
                    })
                    setCopyMapOpen(false)
                    setMsg(`已锁定 ${applied.lines || '?'} 句文案${applied.pinned ? ' + 画面对应表' : ''}，开始生成…`)
                    await onRender(applied.projectId)
                  } catch (error) {
                    setMsg(`确认失败：${String(error.message || error)}`)
                  }
                }}>确认文案，生成完整视频</button>
              </span>
            </div>
            <div style={{ flex: 1, minHeight: 0, display: 'flex', gap: 12 }}>
            <div style={{ flex: 1, minWidth: 0, overflow: 'auto', border: '1px solid var(--line)', borderRadius: 10, background: '#0f1218' }}>
              {Array.isArray(copyMap.groups) && copyMap.groups.length
                ? copyMap.groups.map((group) => (
                  <div key={'g' + group.no} style={{
                    display: 'flex', gap: 10, alignItems: 'flex-start', padding: 10,
                    borderBottom: '1px solid var(--line)',
                    background: copyPreview && copyPreview.no === group.no ? 'rgba(91,140,255,.12)' : 'transparent'
                  }}>
                    <span className="thint" style={{ width: 40, flex: '0 0 auto', paddingTop: 2 }}>段{String(group.no).padStart(2, '0')}</span>
                    <button type="button" className="fbtn ghost" title="播这一整段原片"
                      style={{ padding: '2px 6px', fontSize: 11, flex: '0 0 auto', marginTop: 2 }}
                      onClick={() => previewShot(group)}>▶</button>
                    {group.path ? (
                      <img src={`${API}/thumb?path=${encodeURIComponent(group.path)}&t=${group.start}`}
                        alt="" loading="lazy" onClick={() => previewShot(group)} title="点一下播整段"
                        style={{ width: 64, height: 114, objectFit: 'cover', borderRadius: 5, flex: '0 0 auto', cursor: 'pointer', background: '#111' }} />
                    ) : null}
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: 13, lineHeight: 1.55 }}>
                        {(group.text || '').slice(0, 90)}{(group.text || '').length > 90 ? '…' : ''}
                      </div>
                      <div className="thint" style={{ fontSize: 11.5, marginTop: 3 }}>
                        {group.path ? <>
                          {group.matchSource === 'visual' ? '画面证据' : group.matchSource === 'dialogue' ? '对白证据' : '手选画面'}
                          {' · '}{group.epName} @ {Number(group.start).toFixed(1)}–{Number(group.end).toFixed(1)}s
                          {group.cueText && <div>{group.cueText}</div>}
                        </> : '待确认 · 未找到支持这句话的镜头'}
                        {group.fixed ? <span style={{ color: '#4dd4a4' }}> · 已手调</span> : null}
                      </div>
                      <div style={{ display: 'flex', gap: 4, marginTop: 4, flexWrap: 'wrap' }}>
                        <button type="button" className="fbtn ghost" style={{ padding: '1px 6px', fontSize: 11 }}
                          disabled={copyMapBusy} onClick={() => nudgeGroup(group, -1, 0)}>集−</button>
                        <button type="button" className="fbtn ghost" style={{ padding: '1px 6px', fontSize: 11 }}
                          disabled={copyMapBusy} onClick={() => nudgeGroup(group, 1, 0)}>集+</button>
                        <button type="button" className="fbtn ghost" style={{ padding: '1px 6px', fontSize: 11 }}
                          disabled={copyMapBusy} onClick={() => nudgeGroup(group, 0, -2)}>−2s</button>
                        <button type="button" className="fbtn ghost" style={{ padding: '1px 6px', fontSize: 11 }}
                          disabled={copyMapBusy} onClick={() => nudgeGroup(group, 0, 2)}>+2s</button>
                        <span className="thint" style={{ fontSize: 10.5, alignSelf: 'center' }}>
                          集−/集+ 换集，−2s/+2s 挪位置；改完点 ▶ 复核
                        </span>
                      </div>
                    </div>
                  </div>
                ))
                : (copyMap.rows || []).map((row) => (
                <div key={row.no} style={{
                  display: 'flex', gap: 10, alignItems: 'flex-start', padding: '8px 10px',
                  borderBottom: '1px solid var(--line)',
                  background: copyPreview && copyPreview.no === row.no ? 'rgba(91,140,255,.12)' : 'transparent'
                }}>
                  <span className="thint" style={{ width: 30, flex: '0 0 auto', paddingTop: 2 }}>{String(row.no).padStart(2, '0')}</span>
                  <button type="button" className="fbtn ghost" title="播这一段原片，核对画面是否对得上"
                    style={{ padding: '2px 6px', fontSize: 11, flex: '0 0 auto', marginTop: 2 }}
                    onClick={() => previewShot(row)}>▶</button>
                  {row.path ? (
                    <img
                      src={`${API}/thumb?path=${encodeURIComponent(row.path)}&t=${row.t}`}
                      alt=""
                      loading="lazy"
                      title="点一下播放这一段"
                      onClick={() => previewShot(row)}
                      style={{ width: 64, height: 114, objectFit: 'cover', borderRadius: 5, flex: '0 0 auto', background: '#111', cursor: 'pointer' }}
                    />
                  ) : (
                    <div className="thint" style={{ width: 64, height: 114, flex: '0 0 auto', border: '1px dashed var(--line)', borderRadius: 5, fontSize: 10, textAlign: 'center', paddingTop: 44 }}>无画面</div>
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, lineHeight: 1.55 }}>{row.text}</div>
                    <div className="thint" style={{ marginTop: 4, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <span>画面：ep{row.episode || '?'}{row.epName ? `（${row.epName}）` : ''} @ {Number(row.t || 0).toFixed(1)}s</span>
                      {row.cueText ? <span style={{ color: '#8fb8ff' }}>「{String(row.cueText).slice(0, 18)}」</span> : null}
                      {copyPreview?.from === 'group' ? <span style={{ color: '#8fb8ff' }}>· 整段连播</span> : null}
                      {row.frameFrom === 'group' ? <span style={{ color: '#8fb8ff' }}>· 段内取画面</span>
                        : row.frameFrom === 'cue' ? <span style={{ color: '#4dd4a4' }}>· 台词命中</span>
                        : row.frameFrom === 'near' ? <span style={{ color: '#ffb454' }}>· 按剧情位置补（无对应台词）</span>
                        : row.frameFrom === 'line' ? <span style={{ color: '#4dd4a4' }}>· 按台词定位</span>
                        : row.frameFrom === 'beat' ? <span style={{ color: '#ffb454' }}>· 按拍时间码</span>
                        : <span style={{ color: '#ff9c9c' }}>· 无锚点</span>}
                      {row.episodeWanted && row.episodeWanted !== row.episode
                        ? <span style={{ color: '#ffb454' }}>· 原 ep{row.episodeWanted} 无剧集文件，已就近取 ep{row.episode}</span> : null}
                      {row.beat ? <span>· {row.beat}</span> : null}
                      {row.beatTitle ? <span>· {row.beatTitle}</span> : null}
                      <span>· {row.chars} 字 / {row.seconds}s</span>
                      {row.isHook ? <span style={{ color: '#f59e0b' }}>· 开场钩子</span> : null}
                      {row.isCliff ? <span style={{ color: '#f59e0b' }}>· 结尾停点</span> : null}
                    </div>
                  </div>
                </div>
              ))}
              {!(copyMap.rows || []).length ? <div className="thint" style={{ padding: 16 }}>没有句子</div> : null}
            </div>
            <div style={{
              width: 300, flex: '0 0 auto', border: '1px solid var(--line)', borderRadius: 10,
              background: '#12161d', padding: 10, overflow: 'auto'
            }}>
              {copyPreview ? (
                <div style={{ display: 'grid', gap: 8 }}>
                  <div className="thint" style={{ fontSize: 12 }}>
                    #{String(copyPreview.no).padStart(2, '0')} · ep{copyPreview.episode}
                    {copyPreview.epName ? `（${copyPreview.epName}）` : ''} @ {copyPreview.t.toFixed(1)}s
                  </div>
                  <video
                    key={copyPreview.path + '@' + copyPreview.t + (copyPreview.fallback ? '@fb' : '') + '@' + (copyPreview.key || '')}
                    ref={copyVideoRef}
                    src={copyPreview.fallback
                      ? `/api/drama-workbench/media/${encodeURIComponent(String(copyPreview.epName || ''))}`
                      : `${API}/media?path=${encodeURIComponent(copyPreview.path)}`}
                    controls
                    preload="metadata"
                    style={{ width: '100%', maxHeight: 380, background: '#000', borderRadius: 8 }}
                    onLoadedMetadata={() => {
                      const v = copyVideoRef.current
                      if (!v) return
                      try { v.currentTime = Math.max(0, copyPreview.t - 1.5) } catch { /* ignore */ }
                      const p = v.play()
                      if (p && p.catch) p.catch(() => { /* 被拦就自己点播放键 */ })
                    }}
                    onTimeUpdate={() => {
                      const v = copyVideoRef.current
                      if (!v) return
                      const stopAt = copyPreview.end ? copyPreview.end : copyPreview.t + 4.5
                      if (v.currentTime >= stopAt) v.pause()
                    }}
                    onError={(event) => {
                      const code = event?.target?.error?.code
                      const name = String(copyPreview.epName || '')
                      const canFallback = !copyPreview.fallback && /^\d+\.(mp4|mov|mkv)$/i.test(name)
                      if (canFallback) {
                        // 本插件的媒体白名单还没加载视频类型时，借工作台那条已支持 video/mp4 的路由
                        setCopyPreview((prev) => (prev ? { ...prev, fallback: true, key: Date.now() } : prev))
                        return
                      }
                      setCopyPreview((prev) => prev && { ...prev, error: code })
                    }}
                  />
                  {copyPreview.error ? (
                    <div style={{ color: '#ffb454', fontSize: 11.5, lineHeight: 1.6 }}>
                      这段视频播不了（错误码 {copyPreview.error}）。
                      {copyPreview.error === 4
                        ? ' 宿主当前的媒体白名单只允许音频/图片，重启一次 DSH Desktop 后再点这一行即可播放。'
                        : ' 换一行试试，或确认素材文件还在原来的位置。'}
                    </div>
                  ) : null}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button type="button" className="fbtn ghost" style={{ padding: '2px 8px', fontSize: 11 }}
                      onClick={() => {
                        const v = copyVideoRef.current
                        if (!v) return
                        v.currentTime = Math.max(0, copyPreview.t - 1.5)
                        void v.play().catch(() => {})
                      }}>↺ 重播这一段</button>
                    <button type="button" className="fbtn ghost" style={{ padding: '2px 8px', fontSize: 11 }}
                      onClick={() => setCopyPreview((prev) => (prev ? { ...prev, t: Math.max(0, prev.t - 1) } : prev))}>◀ 前 1s</button>
                    <button type="button" className="fbtn ghost" style={{ padding: '2px 8px', fontSize: 11 }}
                      onClick={() => setCopyPreview((prev) => (prev ? { ...prev, t: prev.t + 1 } : prev))}>后 1s ▶</button>
                  </div>
                  <div className="thint" style={{ fontSize: 12, lineHeight: 1.6 }}>
                    正在核对的文案：<br />{copyPreview.text}
                  </div>
                  <div className="thint" style={{ fontSize: 11 }}>
                    画面来源：{{ visual: '可见动作或状态', dialogue: '片中对白', manual: '手动指定' }[copyPreview.from] || '已选镜头'}
                    {copyPreview.end > 0 && ' · 播至所选片段结尾'}
                  </div>
                </div>
              ) : (
                <div className="thint" style={{ fontSize: 12 }}>
                  点左侧任意一句的缩略图（或行末的 ▶），这里就会播那一段原片，用来确认画面是否真的对得上。
                </div>
              )}
            </div>
            </div>
          </div>
        ) : null}
        {edlPreview ? (
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginTop: 8 }}>
            <video
              ref={edlVideoRef}
              src={`${API}/media?path=${encodeURIComponent(edlPreview.path)}`}
              controls
              style={{ width: 180, borderRadius: 8, background: '#000' }}
              onLoadedMetadata={() => { if (edlVideoRef.current) edlVideoRef.current.currentTime = edlPreview.start }}
            />
            <div className="thint">
              正在看：{String(edlPreview.path).split(/[\\/]/).pop()} @ {Number(edlPreview.start).toFixed(1)}s
              <br />觉得不对就点这一行的 ◀ ▶ 微调，或回去重跑「匹配画面」。
            </div>
          </div>
        ) : null}
      </div>
      {msg ? <div className="thint" style={{ marginTop: 8 }}>{msg}</div> : null}
      {runs.length > 1 ? (
        <div className="thint" style={{ marginTop: 8 }}>
          历史：{runs.slice(0, 10).map((run) => (
            <button key={run.runId} type="button" className="fbtn ghost"
              style={{ marginRight: 6, padding: '2px 8px', fontSize: 11 }}
              onClick={() => {
                if (run.projectId && run.projectId !== pickedId) {
                  localStorage.setItem('aiv.review.run.' + run.projectId, run.runId)
                  setPickedId(run.projectId)
                } else {
                  void openRun(run.runId)
                }
              }}>
              {run.runId}（{run.reviewed}/{run.total}）
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function Artifacts({ projectId, items }) {
  const cover = items.find((item) => /cover\.(jpe?g|png)$/i.test(String(item.path)))
  return (
    <div className="artifacts-wrap">
      <div className="artifacts">
        {items.map((item) => {
          const name = item.name || String(item.path).split('/').pop()
          return (
            <a key={item.path} href={artifactUrl(projectId, item.path)} target="_blank" rel="noreferrer" title={item.path}>
              <span className="aicon" aria-hidden="true">
                {artifactIcon(name)}
              </span>
              {name}
            </a>
          )
        })}
      </div>
      {cover ? <img className="cover" src={artifactUrl(projectId, cover.path)} alt="成片封面" /> : null}
    </div>
  )
}

function Thumb({ path }) {
  const [broken, setBroken] = useState(false)
  useEffect(() => {
    setBroken(false)
  }, [path])
  return (
    <span className="tthumb">
      {broken ? <span className="mph" /> : <img src={thumbUrl(path)} alt="" loading="lazy" onError={() => setBroken(true)} />}
    </span>
  )
}

createRoot(document.getElementById('root')).render(<App />)
