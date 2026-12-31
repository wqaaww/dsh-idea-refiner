// Optional higher-quality Chinese voice one-click installer.
//
// Unlike the compact x_low installer, Huayan medium needs the maintained
// piper-tts 1.9.3 runtime, g2pW pinyin lookup tables and its ONNX model.
// This installer detects an existing Python 3.9-3.14 on this machine, creates
// an isolated venv under the plugin's data directory, installs the pinned
// piper-tts[zh] package (no torch), downloads the pinned g2pW archive and
// voice files, then performs one warm-up synthesis before reporting ready.

import { spawn } from 'node:child_process'
import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { downloadWithFallback } from './piper-installer.js'

export const PIPER_MEDIUM_MODEL_ID = 'piper-zh-huayan-medium'
export const PIPER_MEDIUM_MODEL_NAME = 'Piper 中文语音（Huayan medium）'
export const PIPER_MEDIUM_TOTAL_BYTES = 176_218_151
const G2PW_ONNX_BYTES = 159_287_362
const PIPER_TTS_VERSION = '1.9.3'
const PIP_TITLE = `piper-tts[zh]==${PIPER_TTS_VERSION}`
const G2PW_PATH = 'zh/zh_CN/_resources/g2pw.tar.gz'
const VOICE_REPO_PATH = 'zh/zh_CN/huayan/medium'

const ASSETS = Object.freeze({
  g2pw: {
    name: 'g2pw.tar.gz',
    size: 112_991_734,
    sha256: '252c6f561c11014fbb243d70aec993a816d82109887b91edcda0261ab9967060',
  },
  model: {
    name: 'zh_CN-huayan-medium.onnx',
    size: 63_221_984,
    sha256: 'ffa9ef7e80d8fc87e7b867a731c19f8dc1345b074e6ef2c5929661499e9ab1fc',
  },
  config: {
    name: 'zh_CN-huayan-medium.onnx.json',
    size: 4_433,
    sha256: 'f28b7365a5998cbb83b3e951cf13ef4830b559bf103c28fe4b0477ffab7dc169',
  },
})

let currentJob = null

function dedupe(values) {
  const result = []
  for (const value of values) {
    const text = typeof value === 'string' ? value.trim() : ''
    if (text && !result.includes(text)) result.push(text)
  }
  return result
}

function hfBases() {
  return dedupe([process.env.HF_ENDPOINT, 'https://hf-mirror.com', 'https://huggingface.co'])
}

function g2pwUrls() {
  return hfBases().map(
    (base) =>
      `${base.replace(/\/+$/, '')}/datasets/rhasspy/piper-checkpoints/resolve/main/${G2PW_PATH}?download=true`,
  )
}

function voiceUrls(fileName) {
  return hfBases().map(
    (base) =>
      `${base.replace(/\/+$/, '')}/rhasspy/piper-voices/resolve/main/${VOICE_REPO_PATH}/${fileName}`,
  )
}

export function piperMediumPaths() {
  const base = path.join(os.homedir(), '.dsh', 'idea-refiner', 'tts', 'piper-medium')
  const venv = path.join(base, 'venv')
  const voiceDir = path.join(base, 'voices')
  return {
    base,
    venv,
    venvPython: path.join(venv, 'Scripts', 'python.exe'),
    voicesDir: voiceDir,
    model: path.join(voiceDir, ASSETS.model.name),
    config: path.join(voiceDir, ASSETS.config.name),
    g2pwdDir: path.join(base, 'g2pW'),
    g2pwdModel: path.join(base, 'g2pW', 'g2pw.onnx'),
    notice: path.join(base, 'NOTICE.md'),
  }
}

export function piperMediumProvider(paths = piperMediumPaths()) {
  return {
    kind: 'command',
    program: paths.venvPython,
    args: [
      '-X',
      'utf8',
      '-m',
      'piper_tts',
      '-m',
      paths.model,
      '-c',
      paths.config,
      '-f',
      '{output}',
      '--extra-models-dir',
      paths.base,
      '--sentence-silence',
      '0.05',
    ],
    cwd: paths.base,
    voice: '',
    stdin: true,
    timeoutSec: 180,
  }
}

export function piperMediumModel(paths = piperMediumPaths()) {
  const provider = piperMediumProvider(paths)
  return {
    id: PIPER_MEDIUM_MODEL_ID,
    name: PIPER_MEDIUM_MODEL_NAME,
    kind: 'command',
    program: provider.program,
    args: [...provider.args],
    cwd: provider.cwd,
    voice: '',
    stdin: true,
    timeoutSec: provider.timeoutSec,
  }
}

async function fileSize(filePath) {
  try {
    const stat = await fs.stat(filePath)
    return stat.isFile() ? stat.size : -1
  } catch (_) {
    return -1
  }
}

async function isInstalled(paths = piperMediumPaths()) {
  return (
    (await fileSize(paths.venvPython)) > 0 &&
    (await fileSize(paths.model)) === ASSETS.model.size &&
    (await fileSize(paths.config)) === ASSETS.config.size &&
    (await fileSize(paths.g2pwdModel)) === G2PW_ONNX_BYTES
  )
}

function runProcess(command, args, options = {}) {
  return new Promise((resolve) => {
    let child
    let settled = false
    let stdout = ''
    let stderr = ''
    let timer = null
    const finish = (result) => {
      if (settled) return
      settled = true
      if (timer) clearTimeout(timer)
      resolve({ stdout, stderr, ...result })
    }
    try {
      child = spawn(command, args, {
        cwd: options.cwd || undefined,
        env: options.env || process.env,
        windowsHide: true,
        shell: false,
        stdio: [options.input !== undefined ? 'pipe' : 'ignore', 'pipe', 'pipe'],
      })
    } catch (error) {
      finish({ error, code: null })
      return
    }
    timer = setTimeout(() => {
      try { child.kill() } catch (_) {}
      finish({ code: null, timeout: true })
    }, options.timeoutMs || 60_000)
    if (typeof timer.unref === 'function') timer.unref()
    if (options.input !== undefined && child.stdin) {
      child.stdin.on('error', () => {})
      try { child.stdin.end(String(options.input), 'utf8') } catch (_) {}
    }
    child.stdout.on('data', (chunk) => {
      stdout = (stdout + String(chunk)).slice(-16000)
    })
    child.stderr.on('data', (chunk) => {
      stderr = (stderr + String(chunk)).slice(-16000)
    })
    child.once('error', (error) => finish({ error, code: null }))
    child.once('close', (code, signal) => finish({ code, signal }))
  })
}

function tailText(result) {
  return String((result && (result.stderr || result.stdout)) || '')
    .trim()
    .split(/\r?\n/)
    .slice(-3)
    .join(' ')
    .slice(-500)
}

async function findSystemPython() {
  const candidates = []
  if (process.env.IDEA_REFINER_PYTHON) {
    candidates.push({ command: process.env.IDEA_REFINER_PYTHON, args: [] })
  }
  for (const version of ['3.12', '3.11', '3.13', '3.10', '3.14', '3']) {
    candidates.push({ command: 'py', args: [`-${version}`] })
  }
  candidates.push({ command: 'python', args: [] }, { command: 'python3', args: [] })
  const probe =
    'import sys, venv, ensurepip; print(sys.executable); print(sys.version_info[0]); print(sys.version_info[1])'
  for (const candidate of candidates) {
    const result = await runProcess(candidate.command, [...candidate.args, '-c', probe], {
      timeoutMs: 15_000,
    })
    if (result.code !== 0 || result.error) continue
    const lines = String(result.stdout || '')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
    if (lines.length < 3) continue
    const minor = Number(lines[lines.length - 1])
    const major = Number(lines[lines.length - 2])
    const executable = lines[lines.length - 3]
    if (major === 3 && minor >= 9 && minor <= 14 && executable) {
      return { executable, major, minor }
    }
  }
  return null
}

function snapshot(job) {
  const paths = piperMediumPaths()
  const ready = Boolean(job && job.state === 'ready')
  const result = {
    ok: true,
    state: job ? job.state : 'idle',
    installed: ready,
    installDir: paths.base,
    receivedBytes: job ? job.receivedBytes : 0,
    totalBytes: PIPER_MEDIUM_TOTAL_BYTES,
    error: (job && job.error) || '',
  }
  if (ready) {
    result.provider = piperMediumProvider(paths)
    result.model = piperMediumModel(paths)
  }
  return result
}

export async function getPiperMediumStatus() {
  const paths = piperMediumPaths()
  const running = (job) =>
    job && ['preparing', 'installing', 'downloading', 'extracting'].includes(job.state)
  if (currentJob && running(currentJob)) return snapshot(currentJob)
  if (await isInstalled(paths)) {
    return {
      ok: true,
      state: 'ready',
      installed: true,
      installDir: paths.base,
      receivedBytes: PIPER_MEDIUM_TOTAL_BYTES,
      totalBytes: PIPER_MEDIUM_TOTAL_BYTES,
      error: '',
      provider: piperMediumProvider(paths),
      model: piperMediumModel(paths),
    }
  }
  if (currentJob && currentJob.state === 'error') return snapshot(currentJob)
  currentJob = null
  return snapshot(null)
}

export async function startPiperMediumInstall() {
  if (process.platform !== 'win32') {
    throw new Error('高音质 Piper 一键安装目前仅支持 Windows。')
  }
  const paths = piperMediumPaths()
  if (
    currentJob &&
    ['preparing', 'installing', 'downloading', 'extracting'].includes(currentJob.state)
  ) {
    return snapshot(currentJob)
  }
  if (await isInstalled(paths)) {
    currentJob = null
    return getPiperMediumStatus()
  }
  const job = {
    state: 'preparing',
    receivedBytes: 0,
    completedBytes: 0,
    totalBytes: PIPER_MEDIUM_TOTAL_BYTES,
    error: '',
  }
  currentJob = job
  void runInstall(job, paths)
  return snapshot(job)
}

function noticeText() {
  return [
    '# Piper 高音质中文语音（Huayan medium）',
    '',
    `由本地构思整理器的“一键下载高音质语音”安装在 ${new Date().toISOString()}。`,
    '',
    '## 组件与来源',
    '',
    `- 新版 Piper TTS：piper-tts[zh]==${PIPER_TTS_VERSION}（OHF-Voice/piper1-gpl，GPL-3.0），由 pip 安装到本目录的 venv。`,
    '  https://github.com/OHF-Voice/piper1-gpl',
    '- 中文拼音消歧：g2pW（GitYCC/g2pW，Apache-2.0；本插件使用 piper-tts 内置的 ONNX 推理路径）。',
    '- g2pW ONNX 模型与词表：rhasspy/piper-checkpoints 数据集仓库，标注 MIT。',
    '  https://huggingface.co/datasets/rhasspy/piper-checkpoints',
    '- 语音权重与配置：rhasspy/piper-voices 的 zh/zh_CN/huayan/medium。',
    '  仓库标注 MIT；模型卡注明训练数据集许可 Unknown（原始 HuaYan_TTS 来源缺失）。',
    '  https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/huayan/medium',
    '',
    '## 固定文件校验值',
    '',
    `- g2pw.tar.gz：${ASSETS.g2pw.size} 字节，SHA-256 ${ASSETS.g2pw.sha256}`,
    `- ${ASSETS.model.name}：${ASSETS.model.size} 字节，SHA-256 ${ASSETS.model.sha256}`,
    `- ${ASSETS.config.name}：${ASSETS.config.size} 字节，SHA-256 ${ASSETS.config.sha256}`,
    `- 解压后 g2pw.onnx：${G2PW_ONNX_BYTES} 字节`,
    '',
    '## Python 与依赖',
    '',
    '- 使用本机已有的 Python 3.9–3.14 创建此目录下的独立虚拟环境（不随插件分发 Python）。',
    '- pip 安装的其余第三方包及其许可证位于 venv/Lib/site-packages 各自的 dist-info 中。',
    '- 首次试运行会把 bert-base-chinese 的分词器文件缓存到当前用户的 Hugging Face 缓存目录。',
    '',
  ].join('\n')
}

async function runInstall(job, paths) {
  const parent = path.dirname(paths.base)
  const staging = path.join(parent, `.piper-medium-installing-${process.pid}-${Date.now()}`)
  try {
    await fs.mkdir(parent, { recursive: true })
    await fs.mkdir(paths.base, { recursive: true })
    job.state = 'preparing'
    if (!(await fileSize(paths.venvPython) > 0)) {
      const python = await findSystemPython()
      if (!python) {
        throw new Error(
          '未找到可用的 Python 3.9–3.14（需要 venv/pip）。请先安装 Python，或设置环境变量 IDEA_REFINER_PYTHON 指向可用的 python.exe。',
        )
      }
      const created = await runProcess(
        python.executable,
        ['-m', 'venv', paths.venv],
        { timeoutMs: 180_000, cwd: paths.base },
      )
      if (created.error || created.code !== 0 || !(await fileSize(paths.venvPython) > 0)) {
        const detail = created.error
          ? created.error.message
          : tailText(created) || 'venv 创建失败'
        throw new Error(`创建 Python 虚拟环境失败：${detail}`)
      }
    }
    job.state = 'installing'
    const check = await runProcess(
      paths.venvPython,
      ['-c', 'import piper_tts, onnxruntime, transformers, numpy'],
      { timeoutMs: 60_000, cwd: paths.base },
    )
    if (check.code !== 0 || check.error) {
      const installed = await runProcess(
        paths.venvPython,
        [
          '-m',
          'pip',
          'install',
          '--disable-pip-version-check',
          '--no-input',
          '--prefer-binary',
          PIP_TITLE,
        ],
        {
          timeoutMs: 20 * 60 * 1000,
          cwd: paths.base,
          env: {
            ...process.env,
            PIP_DISABLE_PIP_VERSION_CHECK: '1',
            PIP_NO_INPUT: '1',
            PYTHONIOENCODING: 'utf-8',
          },
        },
      )
      if (installed.error || installed.code !== 0) {
        const detail = installed.error
          ? installed.error.message
          : tailText(installed) || 'pip 安装失败'
        throw new Error(`安装新版 Piper 与拼音依赖失败：${detail}`)
      }
    }
    await fs.mkdir(path.join(staging, 'g2pW'), { recursive: true })
    await fs.mkdir(path.join(staging, 'voices'), { recursive: true })
    job.state = 'downloading'
    job.completedBytes = 0
    job.receivedBytes = 0
    const archive = path.join(staging, 'g2pw.tar.gz')
    await downloadWithFallback(g2pwUrls(), archive, ASSETS.g2pw, job, 'g2pW 拼音模型')
    await downloadWithFallback(
      voiceUrls(ASSETS.model.name),
      path.join(staging, 'voices', ASSETS.model.name),
      ASSETS.model,
      job,
      '中文语音模型（medium）',
    )
    await downloadWithFallback(
      voiceUrls(ASSETS.config.name),
      path.join(staging, 'voices', ASSETS.config.name),
      ASSETS.config,
      job,
      '语音配置',
    )
    job.state = 'extracting'
    const extract = await runProcess(
      'tar.exe',
      ['-xzf', archive, '-C', path.join(staging, 'g2pW')],
      { timeoutMs: 180_000 },
    )
    if (extract.error || extract.code !== 0) {
      const detail = extract.error ? extract.error.message : tailText(extract)
      throw new Error(`解压 g2pW 失败：${detail || 'tar 解压失败'}`)
    }
    await fs.rm(archive, { force: true })
    if ((await fileSize(path.join(staging, 'g2pW', 'g2pw.onnx'))) !== G2PW_ONNX_BYTES) {
      throw new Error('g2pW 解压后缺少预期的 g2pw.onnx。')
    }
    const warmupOut = path.join(staging, 'warmup.wav')
    const warmup = await runProcess(
      paths.venvPython,
      [
        '-m',
        'piper_tts',
        '-m',
        path.join(staging, 'voices', ASSETS.model.name),
        '-c',
        path.join(staging, 'voices', ASSETS.config.name),
        '-f',
        warmupOut,
        '--extra-models-dir',
        staging,
        '--sentence-silence',
        '0.05',
      ],
      {
        timeoutMs: 240_000,
        cwd: staging,
        input: '你好。',
        env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
      },
    )
    if (warmup.error || warmup.code !== 0) {
      const detail = warmup.error ? warmup.error.message : tailText(warmup)
      throw new Error(`Piper 中文预热合成失败：${detail || '未知错误'}`)
    }
    if ((await fileSize(warmupOut)) <= 44) {
      throw new Error('Piper 预热合成没有生成有效 WAV。')
    }
    await fs.rm(warmupOut, { force: true })
    await fs.writeFile(path.join(staging, 'NOTICE.md'), noticeText(), 'utf8')
    await fs.rm(paths.g2pwdDir, { recursive: true, force: true })
    await fs.rm(paths.voicesDir, { recursive: true, force: true })
    await fs.rename(path.join(staging, 'g2pW'), paths.g2pwdDir)
    await fs.rename(path.join(staging, 'voices'), paths.voicesDir)
    await fs.rename(path.join(staging, 'NOTICE.md'), paths.notice)
    job.receivedBytes = PIPER_MEDIUM_TOTAL_BYTES
    job.state = 'ready'
  } catch (error) {
    job.state = 'error'
    job.error = (error && error.message) || '高音质 Piper 安装失败。'
    try { await fs.rm(staging, { recursive: true, force: true }) } catch (_) {}
  }
}
