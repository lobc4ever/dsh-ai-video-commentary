// 脚本预览的 diff + 易错点沉淀（Host 半）。
// 独立成模块便于离线测试：node --test 或直接 import 跑。
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

export const LEARNING_TIPS = {
  subject: '相邻句不要重复同一个主语；同一个人连续出现时省掉主语、动词起句，不写「XX说」',
  fact: '谁做了什么、房车存款归谁，一律以剧情硬事实为准；拿不准就写被动句',
  number: '数字只能用素材里真实出现的，不许换成约数或自己编',
  length: '单句控制在 20 字以内，太长就在逗号处拆开',
  oral: '多用口语推进词（当场/转头/下一秒/结果），少用书面连接词',
  term: '禁止「男主/女主/男配/女配」这类剧本术语，用身份称呼或姓名',
  other: '按人工改后的说法写，别再退回旧表达'
}

export function classifyEdit(before, after) {
  const a = String(before || '')
  const b = String(after || '')
  if (/(男主|女主|男配|女配|男二|女二|反派|配角)/.test(a)) return 'term'
  if (/^[\u4e00-\u9fa5]{2,6}(说|道)[，,：:]/.test(a.trim()) || /(说|道)[，,：:]/.test(a)) return 'subject'
  if (/\d|[两三四五六七八九]|万|千/.test(a)) return 'number'
  if (Math.abs(a.length - b.length) >= 8) return 'length'
  if (/(丈夫|妻子|前男友|前女友|房东|总裁|老板|爸|妈|儿子|女儿)/.test(a)) return 'fact'
  if (/(当场|转头|直接|硬|下一秒|结果)/.test(b)) return 'oral'
  return 'other'
}

// LCS 对齐，只把「变了的那几句」配对；长度不一致也能对齐
export function diffScript(oldLines, newLines) {
  const n = oldLines.length
  const m = newLines.length
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1))
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[i][j] = oldLines[i] === newLines[j]
        ? dp[i + 1][j + 1] + 1
        : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const pairs = []
  let bufOld = []
  let bufNew = []
  const flush = () => {
    if (!bufOld.length && !bufNew.length) return
    pairs.push({ before: bufOld.join(' ').trim(), after: bufNew.join(' ').trim() })
    bufOld = []
    bufNew = []
  }
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (oldLines[i] === newLines[j]) {
      flush()
      i += 1
      j += 1
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      bufOld.push(oldLines[i])
      i += 1
    } else {
      bufNew.push(newLines[j])
      j += 1
    }
  }
  while (i < n) { bufOld.push(oldLines[i]); i += 1 }
  while (j < m) { bufNew.push(newLines[j]); j += 1 }
  flush()
  return pairs.filter((pair) => pair.before || pair.after)
}

export async function learnFromScriptEdits(file, pairs) {
  if (!pairs.length) return []
  let data = { rules: [] }
  try {
    data = JSON.parse(await readFile(file, 'utf8'))
  } catch {}
  const rules = new Map((data.rules || []).map((rule) => [rule.bucket, rule]))
  const touched = []
  for (const pair of pairs) {
    const bucket = classifyEdit(pair.before, pair.after)
    const rule = rules.get(bucket) || {
      bucket, tip: LEARNING_TIPS[bucket], count: 0, examples: []
    }
    rule.count += 1
    if (rule.examples.length < 3 && !rule.examples.some((ex) => ex.before === pair.before)) {
      rule.examples.push({ before: pair.before.slice(0, 90), after: pair.after.slice(0, 90) })
    }
    rules.set(bucket, rule)
    touched.push({ bucket, tip: rule.tip, before: pair.before.slice(0, 60), after: pair.after.slice(0, 60) })
  }
  const payload = {
    rules: [...rules.values()].sort((a, b) => b.count - a.count).slice(0, 10),
    updatedAt: new Date().toISOString()
  }
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, JSON.stringify(payload, null, 1), 'utf8')
  return touched
}
