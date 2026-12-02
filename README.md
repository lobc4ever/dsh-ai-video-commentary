# dsh-ai-video-commentary

DSH 工作台插件：**AI 智能视频解说**。本地管线（faster-whisper + edge-tts + ffmpeg）+ DSH 本地网关 LLM，把幻剪 1.0.9.6「AI 智能视频解说」面板复刻成可点选的工作台页面，全部在本机执行、不依赖任何云端账号。

- 复刻规格（唯一事实来源）：[`docs/复刻规格.md`](docs/复刻规格.md)
- 验收清单（逐块对照 + 验证证据）：[`docs/复刻验收清单.md`](docs/复刻验收清单.md)

## 它能做什么

输入 ≤30 个本地视频（总时长 ≤180 分钟），一键产出解说成片：

1. **素材转写**：faster-whisper（CPU int8）。档位由「素材索引质量」决定：常规→`small`、精细→`medium`、极致→`large-v3`；也可显式指定（`whisperModel≠auto` 时优先）。
2. **AI 解说文案**先读取每集的镜头观察与对白，整理全片事件、转折和结尾动机。六步工作流和自动出片共用这份梗概，再按所选风格写稿。支持自定义文案和仅生成文案。
   - **短剧爆款解说（drama_viral）**：按抖音 2–3 分钟高完播短剧解说标定的独立档位——8 段式结构、倒叙钩子、句均 12 字、每百字 3+ 推进词、原声只在爆点处穿插、后期 atempo 1.18 提速。规格与评分口径见 [`docs/短剧爆款解说规格.md`](docs/短剧爆款解说规格.md)；每次生成写 `output/style_report.json` 并打风格分，也可 `python pipeline/style_eval.py <script.json>` 单独对表。
3. **配音**：edge-tts 12 音色（含粤语/台湾腔），语速/音量/音调可调，并发 4 路，保序时间轴，逐句失败重试 3 次后静音占位并告警；支持 `/tts/preview` 单句试听。
4. **字幕**：`build_ass` 全参数化——字体、字号（画布高 4.5%/5.74%/7%）、颜色、描边（0–6）、位置（底/中/顶 → Alignment 2/5/8）、每行字数、双语（译文 `\N` 源文）；PlayRes 随画布。
5. **逐句配画**在所有集的场景中检索最终解说词，记录源文件、集内起止时间和直接证据。缺少证据的句子显示为待确认，改稿或手动选镜后可继续渲染。
6. **原片穿插**：EDL 交替 `narration`（静音原轨）与 `original`（保留原声，2.5–4.0s；长片每 6 句、短片每 3 句）；`hotOpening` 在片头插 3s 原片高光；`trimIntroOutro` 裁掉每个素材片头尾 `min(3s, 时长×10%)`。
7. **背景音乐**：`none` / `builtin`（ffmpeg lavfi 合成 tension/warm/pulse 三套铺底）/ `file`（本地文件）；音量、淡入淡出、sidechain 自动闪避可关。`file` 模式下额外提供**曲库列表**：内置 `assets/bgm/*.mp3` 与数据目录 `bgm/` 两处合并，支持按曲名搜索、点选即用、单曲试听。
8. **成片**：切片 → 拼接 → 烧字幕 → 混音 → `output/final.mp4`；画布 4 版式 × 2 分辨率（16:9 / 9:16 / 1:1 / 4:3 × 1080P/720P），25/30fps；`exportDir` 指定时自动复制一份出去。

两集调包样片位于 [scripts/fixtures/envelopes](scripts/fixtures/envelopes)。运行 `python scripts/test-story-evidence.py` 可检查工作流回归。配好 FFmpeg、FFprobe 和 DSH 网关后，加 `--live` 可用真实模型复查调包动作、等长反向改稿和删镜头对照。

产物（9 项）：`final.mp4`、`subtitles.ass`、`script.json`、`transcript.json`、`edl.json`、`cues.json`、`timeline.json`、`cover.jpg`、`materials.json`。

## 面板结构

左栏 360px 设置区 + 右区 6 个标签页（基本 / 配音 / 字幕 / 背景音乐 / 素材 / 工作流），与幻剪截图同构：

| 区域 | 内容 |
|---|---|
| 左栏 | 标题/副标题/教程、项目标题 + `#短剧#轻松口语化`、文案来源三卡、解说模式（全解说/原片穿插）、制作风格（写作手法 + 描述 + 文案风格）、自动爆款开头、自动角色名称、视频标题设置、内容引导、项目与运行（折叠） |
| 基本 | 素材横排卡（缩略图/时长/删除/字幕标签）、`n/30` + 清空、素材语种 / 素材视频字幕 / 片头尾限制、输出语种 / 文案模型 / 计费、索引质量、高质量模式、安全审查、创建项目数量、功能说明/关于费用/注意事项、视频设置（模板/版式/分辨率/帧率/导出路径）、`ⓘ 任务预估消耗 N 点数` |
| 配音 | 音色/语速/音量/音调/试听 |
| 字幕 | 烧录/字体/字号/颜色/描边/位置/每行字数/双语 + canvas 实时预览 |
| 背景音乐 | 三态来源/预设/本地文件/音量/淡入淡出/闪避/试听 |
| 素材 | 目录扫描 + 添加文件、表格、汇总（30 个/180 分钟校验）、转写摘要、文案逐句 |
| 工作流 | **六步流水线**（转录字幕 → 判断视觉片段 → 资产确认 → 分析时间线 → 理解剧情 → 生成解说文案）：逐段回看、单步重跑、人工判定、`确认文案 → 生成视频`；详见 [`docs/WORKFLOW.md`](docs/WORKFLOW.md) |

## 工作流 · 六步流水线

面板「工作流」标签对的是 `pipeline/review_flow.py` 那条**可人工审校**的流水线，
与「一键成片」的 `pipeline/runner.py` 是两条独立的链路：

| # | key | 阶段 | 产物 |
|---|---|---|---|
| 1 | `asr` | 转录字幕（faster-whisper 本地 CPU int8） | `01-transcript.srt` |
| 2 | `shots` | 判断视觉片段 | `02-shots.json` |
| 3 | `assets` | 资产确认（人物 / 关系 / 类型） | `03-assets.json` |
| 4 | `timeline` | 分析时间线（ffmpeg 抽帧 + 网关） | `04-timeline.json` |
| 5 | `plot` | 理解视频剧情 | `05-plot.md` |
| 6 | `copy` | 生成解说文案 | `06-copy.md` |

- 后端动作：`start / stage / run-all / state / list / verdict / apply / plan / copy-map / reset`
  （`python pipeline/review_flow.py <action> --json spec.json`）
- Host 端点：`GET|POST /api/ai-video/review`、`GET /api/ai-video/review/<runId>`、
  `POST /review/<runId>/{stage,run,verdict,apply,copy-map,reset,highlight}`、`GET /review-file`
- 数据：`<DSH_AI_VIDEO_ROOT>/review/<runId>/`，`apply` 后返回 `next: render-from-review`，
  文案与「每句 → 哪一帧」写回项目，交给 `runner.py` 渲染成片。
- 依赖与跑通步骤见 [`docs/WORKFLOW.md`](docs/WORKFLOW.md)；Python 依赖在 [`requirements.txt`](requirements.txt)。
- **改完前端必须重建构建产物**：`node scripts/build.mjs`，再用 `node scripts/verify-dist.mjs`
  （= `npm run verify:dist`）确认 `dist/app.js` 与 `web/src/main.jsx` 一致。面板由 Host 实时读
  `dist/`，只改源码不重建，运行时就是旧行为（历史上「自动出片」就被手改关在 dist 里过）。

## 结构

```
dsh-ai-video-commentary/
├─ package.json              # dsh.bundle.patch + dsh.client.platform=web
├─ requirements.txt          # 工作流/成片两条链路的 Python 直接依赖
├─ cordis.patch.yml          # 工作台插件条目
├─ dsh/index.js              # Host 半：22 个 /api/ai-video/* 路由
├─ lib/client.js             # Client 半：desktopWorkbenches.register + iframe（businessWidth 0.68）
├─ web/src/main.jsx          # 面板（左栏 + 6 标签，含「工作流 · 六步流水线」）
├─ web/src/styles.css        # 深色主题令牌
├─ dist/                     # 构建产物（Host 实时读盘）
├─ pipeline/runner.py        # 一键成片：probe→asr→script→tts→match→render→export
├─ pipeline/review_flow.py   # 工作流六步：asr→shots→assets→timeline→plot→copy
├─ pipeline/skill_duanju/    # 短剧解说写作技能（SKILL.md + references + examples + scripts）
├─ pipeline/selfcheck.py     # 66 项回归（含 5 个 fixture 与纯函数单元组）
├─ scripts/
│  ├─ build.mjs              # esbuild 打包
│  ├─ serve-dev.mjs          # 假 cordis + 真路由（不重启 DSH 预览）
│  ├─ test-host-ext.mjs      # 59 项 Host API 测试
│  ├─ verify-replica.mjs     # 23 项端到端验收（plan/full/batch）
│  ├─ shoot-ui.mjs           # CDP 逐 tab 截图 + 控制台错误
│  ├─ fetch-ffmpeg.mjs       # 下载 ffmpeg/ffprobe
│  ├─ setup-python.ps1       # pip --target 装依赖
│  └─ test-pipeline.ps1      # 不经过 DSH 的管线自检
└─ docs/
   ├─ WORKFLOW.md            # 工作流六步：动作/端点/环境变量/跑通与排障
   ├─ 复刻规格.md
   └─ 复刻验收清单.md
```

## 数据目录

`~/Documents/DSH AI视频解说/`
- `<project>/project.json`、`work/`（切片/中间音频）、`output/`（产物）
- `.models/`：whisper 模型缓存（HF 镜像 `https://hf-mirror.com`）
- `.thumbs/`：素材缩略图缓存（按 path+mtime+size+t 哈希）
- `.preview/`：TTS / BGM 试听缓存

## 构建与生效

```powershell
cd <workspace>\dsh-ai-video-commentary
node scripts\build.mjs        # 生成 dist/app.js、dist/styles.css、dist/index.html
```

- `dist/`：Host 每次请求实时读盘 → **刷新面板即生效**。
- `dsh/index.js`、`lib/client.js`：Host / Client bundle → **需要完全退出 DSH Desktop 再启动**（托盘退出 → 任务管理器确认无 `DSH Desktop.exe`）。
- 入口：左侧栏展开 → 顶部「会话 ⇄」→「AI 智能视频解说 🎬」；或「工作台」→ 本机。

## API（Host 半，前缀 `/api/ai-video`）

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/health` | 就绪信息（含 `version`） |
| GET | `/state` | 数据目录 / python / ffmpeg / 网关 / `limits{maxMaterials:30,maxMinutes:180}` |
| GET | `/models` | 网关模型 + 4 个计费档位（网关不可用时降级 200） |
| GET | `/templates` | 5 套视频模板（字幕样式 + BGM 预设） |
| POST | `/scan` | `{dir, recursive?, limit?}` → 素材（含 `hasAudio`、`thumb`、`totalDuration`、`truncated`） |
| GET | `/thumb?path=&t=` | ffmpeg 抽帧（320px，磁盘缓存），失败 404 |
| GET | `/media?path=` | 本地 mp3/m4a/wav/jpg/png 流（Range，白名单外 403） |
| POST/GET | `/choose-folder` / `/choose-files` / `/choose-file` | Windows 原生选择框（失败返回空串，不报 500）；`/choose-file` 支持 `{kind:'audio'}` 切到音频过滤器 |
| GET | `/bgm/library` | 曲库列表 `{dirs, count, items[{name,file,path,size,source,url}]}`；扫描 `assets/bgm` + `<数据目录>/bgm` |
| POST/GET | `/tts/preview` | 单句试听 → `{url}` |
| GET | `/bgm/library` | 曲库列表（`assets/bgm` + 数据目录 `bgm`） |
| POST | `/bgm/preview` | 预设铺底试听 → `{url}` |
| GET/POST | `/projects` | 列表 / 创建 |
| GET/DELETE | `/projects/:id` | 读取 / 删除 |
| POST | `/projects/:id/update` | 保存配置与素材 |
| POST | `/projects/:id/run` | `{mode:'plan'\|'review'\|'render-from-review'\|'full'}`（忙时 409） |
| GET/POST | `/projects/:id/script` | 读/存脚本预览；POST 会 diff 人工改动并沉淀易错点 |
| POST | `/projects/:id/resume` | 按已保存脚本开渲（不再重跑 ASR/文案） |
| GET | `/projects/:id/publish` | 发布文案（标题/描述/话题，来自 `output/publish.json`） |
| GET | `/projects/:id/status` | `{phase,progress,stage,message,log,artifacts,error}` |
| POST | `/projects/:id/cancel` | 取消任务 |
| GET | `/projects/:id/artifact/<相对路径>` | 产物下载（Range 206） |
| POST | `/batch` | `{name,config,materials,count}` → 串行建 N 个项目 |
| GET | `/app/*` | SPA 静态资源 |

## 环境变量

| 变量 | 默认 | 说明 |
|---|---|---|
| `DSH_AI_VIDEO_ROOT` | `~/Documents/DSH AI视频解说` | 项目/模型/缓存根目录 |
| `DSH_AI_VIDEO_PYTHON` | DSH 自带 Python | 管线解释器 |
| `DSH_AI_VIDEO_FFMPEG` / `_FFPROBE` | `%LOCALAPPDATA%\DSH-AIVideo\bin` 或 `bin/` | 二进制覆盖 |
| `DSH_AI_VIDEO_GATEWAY` | `http://127.0.0.1:8326/v1` | OpenAI 兼容网关 |
| `DSH_AI_VIDEO_GATEWAY_KEY` | 自动读 `harness/openai-gateway/api-key` | 网关 key |
| `HF_ENDPOINT` | `https://hf-mirror.com` | whisper 模型下载镜像 |

> 注意：ffmpeg/ffprobe 必须放在**工作区之外**（默认 `%LOCALAPPDATA%\DSH-AIVideo\bin`），否则沙箱会让子进程只能写工作区，成片写不进用户目录。

## 验证（三层，均可离线复跑）

```powershell
# 1. 管线：5 个 fixture + 单元组
$env:PYTHONPATH="<插件>\.pipeline-deps"
$env:DSH_AI_VIDEO_FFMPEG="$env:LOCALAPPDATA\DSH-AIVideo\bin\ffmpeg.exe"
$env:DSH_AI_VIDEO_FFPROBE="$env:LOCALAPPDATA\DSH-AIVideo\bin\ffprobe.exe"
& "<DSH python>" pipeline\selfcheck.py        # 66/66 PASS

# 2. Host API（假 cordis + 真端口）
node scripts\test-host-ext.mjs                # 59/59 PASS

# 3. 端到端（起 dev Host + 真管线，plan + full + batch）
node scripts\verify-replica.mjs --full        # 23/23 PASS
```

实测（i5-12490F / 无 CUDA）：4 句文案 1080×1920 成片约 40s（TTS 8s + 渲染 25s）；plan 模式（custom 无 ASR）约 6s。

## 已知限制

- **素材匹配是"进度均摊 + 顺序游标"**，不做帧级/人脸级视觉检索（无 CLIP/Qdrant）。
- **无音色克隆**（IndexTTS 需 CUDA + 20 GB）；无 OCR 硬字幕提取（`subfinder` 类能力）。
- **无剪映草稿导出**：交付 `final.mp4` + `subtitles.ass`，剪映可导入字幕二次编辑。
- **视频模板是本地预设**（字幕样式 + BGM 预设），不含任何剪映花字/商业素材。
- **点数只展示不扣费**：本地执行，计费口径与幻剪对齐仅用于预估。
- `/batch` 队列只活在 Host 进程内，DSH 重启后未执行的子项目停在 `created`。
- 双语字幕第二行按素材时间窗取重叠转写段；`sourceMode=custom` 且非双语时跳过 ASR（`transcript.json` 为空数组，省算力）。
- TTS 依赖 edge-tts 在线端点，离线时单句失败会静音占位并告警。

## ASR 模型缓存与下载排障（2026-11-05 补记）

「素材索引质量」映射：常规=`small`（已缓存 ≈ 464MB）、精细=`medium`（≈ 1.53GB）、极致=`large-v3`。

- 模型缓存目录：`~/Documents/DSH AI视频解说/.models/models--Systran--faster-whisper-<size>/`；完整标志是 `snapshots/<rev>/model.bin` 存在且 >10MB。
- **hf-mirror 不支持 HuggingFace 的 Xet 传输后端**，`hf_hub` 走 Xet 时可能长时间停在 0 字节且无报错。`pipeline/runner.py` 已在导入前默认 `HF_HUB_DISABLE_XET=1`，也可由环境变量显式覆盖。
- 模型下载/加载期间每 5s 输出一条 `phase=asr` 心跳（含已等待秒数），面板不会看起来卡死；下载失败会直接报错并建议改用「标准」档（`small` 已缓存）。
- **ASR 崩溃修复（2026-11-05）**：`find_alignment` 的 `IndexError: boolean index ... size of axis is 0` 来自 faster-whisper 的 `word_timestamps=True`：某个 VAD 段没有可对齐 token 时 `time_indices` 为空而 `jumps` 非空。管线下游没有用到词级时间戳，现已改为 `word_timestamps=False`，并对单个素材加「关闭 VAD 重试 → 仍失败则跳过该素材」的保护，单个坏片段不会再让整个任务失败。
- **人物关系/事实纠正（2026-11-06）**：ASR 没有说话人分离，自动推断「谁等了谁」不可靠（实测会把丈夫等两小时误判成妻子），因此 `characterAnalysis` 默认关闭；请在「视频背景 / 剧集信息」里写清人物关系与事实（例：*等两个小时的是丈夫；前男友是妻子的前男友*），prompt 会把它作为必须遵守的创作依据。另对「前男友」首次出现自动补成「妻子的前男友」，`旧爱` 统一为「前男友」。显式开启 `characterAnalysis` 时才会先提取事实清单再做事实校验（`factCheck`）。
- **硬事实纠正 + 锁定文案（2026-11-07）**：仅靠 prompt 仍会反复写反主语，因此新增两层兜底：① `enforce_known_facts` 从「视频背景」里解析「在餐厅等两小时的是 X」，直接把文案里「女人/妻子/她在餐厅等两小时」改写成 X（实测 `女人在餐厅苦等两个钟头` → `方承远在餐厅苦等两个钟头`）；② `config.lockedScript`：把逐句校对过的文案写入后，每次生成都直接使用这份文案（不再让模型重写），只重跑 TTS/匹配/渲染。需要重新让 AI 写时清空该字段即可。
- **专用下载助手**（2026-11-05 新增，推荐）：`pipeline/fetch_model.py` + `scripts/fetch-whisper-model.ps1`，走 hf-mirror REST API 列文件、curl 断点续传、sha256 校验后按 HF 缓存结构安装，不依赖 hf_hub/Xet：

```powershell
cd <插件目录>
# 查看各档位缓存状态（不联网检查本地，--verify 时联网比对 sha256）
powershell -ExecutionPolicy Bypass -File scripts\fetch-whisper-model.ps1 -Check
# 下载并安装 medium（默认档位；自带进度、断点续传、sha256 校验）
powershell -ExecutionPolicy Bypass -File scripts\fetch-whisper-model.ps1 -Model medium
# 其他档位 / 极致
powershell -ExecutionPolicy Bypass -File scripts\fetch-whisper-model.ps1 -Model large-v3 -Verify
# 等价 npm 脚本
npm run fetch:whisper -- -Model medium
```

  也可直接调用 Python：`python pipeline/fetch_model.py --check`、`--model medium`、`--model large-v3 --verify`、`--list`（支持档位：tiny/tiny.en/base/base.en/small/small.en/medium/medium.en/large-v1/v2/v3）。
- `pipeline/runner.py` 的 `load_whisper_model` 在发现模型缺失时会**自动调用上面的下载助手**（并回退到 hf_hub），所以「精细/极致」首次运行也会自动装好模型，只是启动阶段会多花下载时间。
- 手动补模型（备用，等价于缓存安装）：把 `model.bin` 放到 `.../blobs/<sha256>`，再在 `snapshots/<rev>/model.bin` 建硬链接，并写 `refs/main` = revision；`--check --verify` 可确认完整。
- 校验：`HF_HUB_OFFLINE=1` 下 `WhisperModel("medium", ...)` 应能直接加载（本机实测 4.1s），对 10s 音频转写约 6s；实际吞吐 ≈ 60s 音频 / 17.4s（0.29× 实时）。
- 同一时间只跑一个 `medium` ASR 任务：两个并行任务会争抢系统 RAM（本机 15.9GB）且互相拖慢。

## v3 匹配 / 原片穿插 / 字幕打码（2026-11-05）

针对「画面和解说对不上、原片穿插只有几秒接不住剧情、节奏乱、要盖掉原片字幕」：

- **语义镜头匹配**（`match_stage` 有转写时走 `_v3_match_stage`）：
  - 把 29 个素材按文件名自然排序拼成一条绝对时间轴（`1,2,…,10`，不是 Host 的字典序）；
  - 每条文案 cue 用「中文 bigram + 实词 unigram」在转写里找最相关的句子窗口（0.90 权重），进度先验只占 0.10，避免把前几集压缩出来的多句台词推到后面章节；
  - 允许同段剧情内小幅回溯（跨集倒退降权 0.55、一次跳 >3 集降权 0.85），并避免连续镜头用同一秒起（重复画面）；
  - 连续 1–3 句且源窗口相邻时合并成一个镜头（单镜头 ≤11s），减少碎切；实测 45 句 → 37 个旁白镜头、平均 5.5s/镜头；
  - 无转写（自定义文案 / 无字幕素材）仍走旧 `_legacy_match_stage`，行为不变。
- **原片穿插**（`narrationMode=insert`）：只挑 3–8s、文本非空、尽量以句末停顿结尾的**完整句窗口**（相邻 ASR 短段合并），默认每 5 个旁白镜头插 1 段；插入后旁白对齐游标推进到该原片之后，保证剧情承接；找不到完整句就跳过，不再硬切 2.5s。
- **hook**：从素材 1–3 里挑含冲突关键词的 2.5–6s 完整句（不再从 0s 硬切 3s）。
- **原片字幕打码**（字幕页开关）：`config.subtitle.maskOriginal/maskMode/maskRegion/maskTop/maskHeight/maskInsetX`。**默认自动定位每段素材的原字幕紧包围盒**（`detect_subtitle_rects`：低分辨率灰度抽样 → 白色字幕笔画检测 → 行分组 + 列范围收缩 → 5 帧取并集 + padding），只模糊字幕行本身，不糊大色块；新字幕再烧在模糊区域上方：
  - 自动检测到的矩形高度通常 ≈100–150px（1080×1920），宽度贴合字幕文本长度，左右至少留 3% 边框；**未检测到字幕的片段不打码**；
  - 若自动定位失败/候选不足，退回「字幕行」窄带：`auto`=画面高度 65.5%–74.5%、`lower`=72%–82%、`custom` 用 maskTop/maskHeight；`maskInsetX` 控制左右留白（默认 6%）；
  - 新字幕位置 `mask`（「跟随原字幕区」）：**垂直居中对齐本片检测到的字幕中心中位数**（`style.maskCenterY`），文字正好压在模糊码上面；`bottom/middle/top` 行为不变；
  - `maskMode`：`blur`（默认，常规高斯/盒式模糊，最干净）或 `mosaic`（马赛克）；
  - 注意：源素材底部「内容由AI生成 无不良引导」水印（约 96%–98% 高度）不在字幕行检测范围内；需要一并盖住时用 custom（如 maskTop≈0.90 / maskHeight≈0.08）。

### v3.2 字幕语义分段与默认成片风格（2026-11-05 晚）
- **文案按句语义分段**（`resegment_script_lines`）：只把模型硬切出来的碎片拼回整句，**不按逗号拆句**；只有超过「三行字幕」容量的超长句才在逗号断句；同时清掉「原声：/旁白：/解说：」标签（prompt 也明确禁止模型写这些标签）。
- **一条字幕 = 一句话**：`build_ass` 不再把一句话切成多条顺序字幕，而是折成最多 3 行用 `\N` 同时显示，长行按画面宽度自动缩放字号（`{\fsXX}`）——一句话不会横跨两个画面。
- **字幕位置上移**：`position=mask` 时在检测到的字幕中心基础上再上移 **2% 画面高**，让新字幕完全压在模糊区域上。
- **新项目默认风格**（`DEFAULT_CONFIG` / `DEFAULT_SUBTITLE`）：9:16 / 1080P、原片穿插、自动爆款开头、精细索引、云希 +10%、金色字幕（#FFD75E / 3px 黑边 / 每行 9 字）、原片字幕自动模糊 + 新字幕跟随原字幕区、内置 tension BGM。旧项目仍使用各自保存的配置，不会被动改。
- 自检同步更新到新默认风格：`pipeline/selfcheck.py` **66/66 PASS**。

### v3.3 单行字幕 / 连贯配音 / 只糊解说片段（2026-11-05 晚）

- **字幕固定单行、按标点拆句**（`split_subtitle_clauses`）：一句文案按「，。！？；、」拆成多条**单行**字幕（例：「我妈妈很辛苦，我爱你亲爱的妈妈，我永远爱你」→ 三条），并去掉每条首尾标点；过长单行按画面宽度自适应缩小字号，不再折成 2–3 行、也不再从词中间切断。
- **连贯配音 + 可控句间留白**：TTS 逐句合成后裁掉首尾杂音，并在句尾补 **0.30s 静音**；同一句拆出的多条单行字幕共用这一句音频，按字数分配显示时长，句尾留白期间字幕不显示 → 句与句之间有明显呼吸感，又不会像逐句直接拼接那样出现长空白。
- **镜头按句合并**：同属一句话的多条单行字幕强制留在同一个镜头（`cue.sentence` + `can_merge` 放宽到 8 条/12s），避免字幕跨画面。
- **语义匹配以整句为单位且按时间顺序推进**：`align` 用整句文本匹配、同句字幕共享同一来源镜头；候选窗口限定在上一镜头之后 2s~60–120s（不再跨集大跳），画面/剧情按时间线推进。
- **只糊解说片段**：`detect_subtitle_rects` 只处理 `kind=narration` 的镜头；插入的原片（`kind=original`）保持原字幕、不打码。
- **爆款开头真正生效**：`hotOpening` 现在把**第 1 句解说压在原片高光画面上**（不再是无声的 3 秒原片），开头即有钩子文案+配音+字幕。
- **自动角色名称 / 角色名牌（2026-11-07 实现）**：从转写 + 用户填写的「视频背景/人物关系」提取角色表（姓名/性别/身份/关系/别名，用户背景里的姓名优先，修正 ASR 变体），文案 prompt 强制用姓名指代、禁止整段只用「他/她」；渲染时在角色首次出现的那条字幕上叠加左上角金色名牌（身份 + 姓名，约 3.2s），`config.roleTags=false` 可关闭。没有角色名时不会硬贴名牌。

### v3.4 幻剪 1.0.9.6 全字段对齐（2026-11-06）

完整逆向与字段映射见 [`docs/幻剪-AI解说-完整逆向规格.md`](docs/幻剪-AI解说-完整逆向规格.md)。本次新增/对齐：

- **写作手法**：幻剪 8 档（短剧/影视/叙事/创意/梗叙事/话题引入/角色视角/时间线打乱）+ 保留增强档 `drama_viral`。
- **视频时长**：8 档（自动 / 15~20s / 30~40s / 60~90s / 120~150s / 200~300s / 300~400s / 10min+），优先于 `targetChars` 决定目标字数。
- **标题**：7 种标题公式 × 6 档字数；`compose_title` 按档位校验/兜底。
- **模型档位**：4 档（600/300/150/100 字/点），用于面板计费口径。
- **时间线模式**：普通 / 固定时长（单素材、全解说、≤20 分钟、关闭爆款开头与高质量）。
- **解说模式**：全解说 / 原片穿插；新增原片穿插密度 auto/低/中/高（每 5/8/5/3 句）。
- **其它字段**：参考文案、视频背景、剧集信息、视频类型、高匹配模式、安全审查、高质量内容、显式片头/片尾秒数、素材语种（9 种幻剪语种）等全部贯通 UI → Host → 管线。
- **提示词重建**：按幻剪服务端枚举语义重建 8 档写作手法 directive，并把文案风格、时长、标题公式、剧集信息、参考文案拼进 prompt。
- **验证**：`pipeline/selfcheck.py` 86/86 PASS；`test-pipeline.ps1 -Mode plan` 正常产出。

> 幻剪云端成稿 system prompt 不在本地（服务端闭源），本次按字段语义重建；云端 OCR/音色克隆/视频模板/去重模块不在「AI 智能视频解说」表单内，未纳入。
## 剧情识别 plot card（2026-11-07）

写文案之前先建一张**带证据的剧情卡**：人物（含性别依据）、关系、按集事件时间线、财产方向、反转点、开场钩子。
卡片存 `output/plot_card.json`，注入 8 段式与长剧分章两套 prompt，并追加硬约束「卡上没有的一律不许写，标待定的只能写『对方』」。
只对短剧类写作手法生效（`drama_viral` / `shortdrama_v2` / `shortdrama_v1`），整部剧 1 次调用、命中缓存不重复；失败只降级，不阻断出片。
细节与回滚：`docs/剧情识别-接入说明.md`；冒烟：`python smoke-plot-card.py`。
### 称呼 / 动作 / BGM 修正（2026-11-07 晚，成片实测反馈）

- **开头先立关系**：前两句只用「妻子/丈夫/前男友」，第一次点名写「身份+姓名」（妻子许清宁），之后才单用姓名（`openByRelationLines`，默认 2）。
- **动作要自洽**：`丈夫/男人/男主姓名 + 把/接/带 + 前男友/旧爱/其姓名` 会被改写成妻子（`fix_actor_consistency`）；剧情卡新增 `actor/target`，冲突直接标记。
- **禁剧本术语**：男配/女配/男主/女主/男二/女二/反派/配角 → 按角色表落回身份称呼（`sanitize_role_terms`）。
- **BGM 跳过爆款开头**：`bgmSkipHook` 默认开，BGM 用 `adelay` 从钩子结束才开始铺，淡入同步后移；「背景音乐」页有开关。
### 硬事实与称呼比例（2026-11-07 深夜）

- **硬事实**：剧情卡新增 `key_facts`（谁等 / 谁道歉 / 谁把谁带回家 / 房车存款归谁），prompt 写死「你让我等 = 说话人在等」；无证据自动降级「待定」；`apply_key_facts()` 按卡改写主语。
- **称呼比例**：人名 > 角色 > 他/她；每个角色首次出现写「角色+人名」（丈夫方承远、妻子许清宁、前男友杜鸣安），之后只用姓名；代词只在句内重复时用。生成后打印 `称呼占比：人名 X ｜ 角色 Y ｜ 代词 Z`。
### 用户硬事实 / 重复字块 / 字幕覆盖（2026-11-07 夜）

- **剧情硬事实**：`factOverrides`（UI：文案页「剧情硬事实」），格式 `问题=答案` 一行一条，覆盖模型识别结果；`apply_key_facts` 连「角色+人名」一起换，把「等了他/她」改成「等了对方」。
- **重复字块**：`dedupe_repeats()` 压掉「前男友前男友」「妻子许清宁许清宁」；命名替换改为幂等。
- **字幕**：全片统一字号（不再逐句 `\fs`），并按原字幕检测框的中心/字高覆盖原字（`coverCenterY` / `coverHeight`）。
### 零主语流水句（2026-11-08）

- **问题**：每句都顶主语，「满仓说，满仓说」，听着像点名。
- **规则**：相邻两句不同主语开头；同一人连续出现第二句起省主语、动词起句；每 10 句同一名字做句首 ≤2 次；不写「XX 说」，台词直接上引号；句首主语密度 ≤50%。
- **代码**：`thin_repeated_subjects()` 确定性删重复句首主语（只删句首，句中不动）；`subject_density()` 统计密度；两档 prompt 加【主语节奏】。
- 详情：`docs/解说文风-零主语流水句.md`；回归：U56 / U57。
## 脚本预览 + 人工修正自学习（2026-11-07）

出片前先看脚本：「脚本」页 → 生成脚本（只出文案）→ 逐句改 → 保存（diff 出改动并沉淀易错点）→ 确认开渲。
改动会归到 主语/事实/数字/长度/口语/术语 六类写进 `<数据目录>/learning.json`，下一轮 prompt 自动带「别再犯」清单。
细节：`docs/脚本预览与自学习.md`；回归：U56 / U57 / U58。
