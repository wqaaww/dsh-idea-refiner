// One-click installer for the lightweight Windows Piper runtime and the
// compatible Chinese "huayan x_low" voice.
//
// The runtime is the MIT-licensed rhasspy/piper 2023.11.14-2 standalone
// build (no Python). The compact voice is from rhasspy/piper-voices and loads
// with that binary. Like every recent piper-voices entry, its MODEL_CARD marks
// the training dataset license as Unknown; that is disclosed in NOTICE.md and
// in the plugin UI. Files are fetched into a private plugin directory, each
// checked against pinned size/SHA-256 values before extraction or use, and
// only then made visible to the TTS command runner.

import { createHash } from 'node:crypto'
import { promises as fs } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { inflateRawSync } from 'node:zlib'

export const PIPER_MODEL_ID = 'piper-zh-huayan-xlow'
export const PIPER_MODEL_NAME = 'Piper 中文语音（Huayan x_low）'
export const PIPER_RUNTIME_VERSION = '2023.11.14-2'
export const PIPER_TOTAL_BYTES = 43_110_213
const DOWNLOAD_TIMEOUT_MS = 8 * 60 * 1000
const DOWNLOAD_IDLE_TIMEOUT_MS = 45 * 1000
const RUNTIME_EXE_BYTES = 509_952

const RUNTIME_ZIP = Object.freeze({
  name: 'piper_windows_amd64.zip',
  size: 22_477_236,
  sha256: 'f3c58906402b24f3a96d92145f58acba6d86c9b5db896d207f78dc80811efcea',
})
const VOICE_MODEL = Object.freeze({
  name: 'zh_CN-huayan-x_low.onnx',
  size: 20_628_813,
  sha256: 'd30b143fac66d821a1285aa013295adf5cd129d3cc11d70334e51c7b20662c37',
})
const VOICE_CONFIG = Object.freeze({
  name: 'zh_CN-huayan-x_low.onnx.json',
  size: 4_164,
  sha256: '5521dcb09adf68a9bee289032f7f5af18d29bff020953429b5d223ec1f881816',
})
const VOICE_REPO_PATH = 'zh/zh_CN/huayan/x_low'
const OFFICIAL_RUNTIME_URL =
  `https://github.com/rhasspy/piper/releases/download/${PIPER_RUNTIME_VERSION}/piper_windows_amd64.zip`

let currentJob = null

function dedupe(values) {
  const result = []
  for (const value of values) {
    const text = typeof value === 'string' ? value.trim() : ''
    if (text && !result.includes(text)) result.push(text)
  }
  return result
}

function runtimeUrls() {
  return dedupe([
    process.env.IDEA_REFINER_PIPER_RUNTIME_URL,
    `https://ghfast.top/${OFFICIAL_RUNTIME_URL}`,
    `https://gh-proxy.com/${OFFICIAL_RUNTIME_URL}`,
    OFFICIAL_RUNTIME_URL,
  ])
}

function voiceUrls(fileName) {
  const bases = dedupe([
    process.env.HF_ENDPOINT,
    'https://hf-mirror.com',
    'https://huggingface.co',
  ])
  return bases.map(
    (base) =>
      `${base.replace(/\/+$/, '')}/rhasspy/piper-voices/resolve/main/${VOICE_REPO_PATH}/${fileName}`,
  )
}

export function piperInstallPaths() {
  const base = path.join(os.homedir(), '.dsh', 'idea-refiner', 'tts', 'piper')
  const runtimeDir = path.join(base, 'piper')
  const voiceDir = path.join(base, 'voices')
  return {
    base,
    runtimeDir,
    voiceDir,
    exe: path.join(runtimeDir, 'piper.exe'),
    model: path.join(voiceDir, VOICE_MODEL.name),
    config: path.join(voiceDir, VOICE_CONFIG.name),
    notice: path.join(base, 'NOTICE.md'),
  }
}

export function piperProvider(paths = piperInstallPaths()) {
  return {
    kind: 'command',
    program: paths.exe,
    args: [
      '--model',
      paths.model,
      '--config',
      paths.config,
      '--output_file',
      '{output}',
      '--sentence_silence',
      '0.05',
    ],
    cwd: paths.runtimeDir,
    voice: '',
    stdin: true,
    timeoutSec: 120,
  }
}

export function piperModel(paths = piperInstallPaths()) {
  const provider = piperProvider(paths)
  return {
    id: PIPER_MODEL_ID,
    name: PIPER_MODEL_NAME,
    kind: 'command',
    program: provider.program,
    args: [...provider.args],
    cwd: provider.cwd,
    voice: '',
    stdin: true,
    timeoutSec: provider.timeoutSec,
  }
}

async function matchesFile(filePath, size) {
  try {
    const stat = await fs.stat(filePath)
    return stat.isFile() && stat.size === size
  } catch (_) {
    return false
  }
}

async function isInstalled(paths = piperInstallPaths()) {
  return (
    (await matchesFile(paths.exe, RUNTIME_EXE_BYTES)) &&
    (await matchesFile(paths.model, VOICE_MODEL.size)) &&
    (await matchesFile(paths.config, VOICE_CONFIG.size))
  )
}

function snapshot(job) {
  const paths = piperInstallPaths()
  const ready = Boolean(job && job.state === 'ready')
  const result = {
    ok: true,
    state: job ? job.state : 'idle',
    installed: ready,
    installDir: paths.base,
    receivedBytes: job ? job.receivedBytes : 0,
    totalBytes: PIPER_TOTAL_BYTES,
    error: (job && job.error) || '',
  }
  if (ready) {
    result.provider = piperProvider(paths)
    result.model = piperModel(paths)
  }
  return result
}

export async function getPiperStatus() {
  const paths = piperInstallPaths()
  if (currentJob && (currentJob.state === 'downloading' || currentJob.state === 'extracting')) {
    return snapshot(currentJob)
  }
  if (await isInstalled(paths)) {
    return {
      ok: true,
      state: 'ready',
      installed: true,
      installDir: paths.base,
      receivedBytes: PIPER_TOTAL_BYTES,
      totalBytes: PIPER_TOTAL_BYTES,
      error: '',
      provider: piperProvider(paths),
      model: piperModel(paths),
    }
  }
  if (currentJob && currentJob.state === 'error') return snapshot(currentJob)
  currentJob = null
  return snapshot(null)
}

export async function startPiperInstall() {
  if (process.platform !== 'win32') {
    throw new Error('一键安装 Piper 中文语音目前仅支持 Windows。')
  }
  const paths = piperInstallPaths()
  if (currentJob && (currentJob.state === 'downloading' || currentJob.state === 'extracting')) {
    return snapshot(currentJob)
  }
  if (await isInstalled(paths)) {
    currentJob = null
    return { ...(await getPiperStatus()), state: 'ready', installed: true }
  }
  const job = {
    state: 'downloading',
    receivedBytes: 0,
    completedBytes: 0,
    error: '',
  }
  currentJob = job
  void runInstall(job, paths)
  return snapshot(job)
}

async function downloadSingle(url, destPath, spec, job) {
  const partPath = destPath + '.part'
  const controller = new AbortController()
  let timeoutMessage = ''
  let idleTimer = null
  const armIdleTimer = () => {
    if (idleTimer) clearTimeout(idleTimer)
    idleTimer = setTimeout(() => {
      timeoutMessage = '下载连接 45 秒没有收到数据'
      controller.abort()
    }, DOWNLOAD_IDLE_TIMEOUT_MS)
    if (typeof idleTimer.unref === 'function') idleTimer.unref()
  }
  const timer = setTimeout(() => {
    timeoutMessage = '下载超时（8 分钟）'
    controller.abort()
  }, DOWNLOAD_TIMEOUT_MS)
  if (typeof timer.unref === 'function') timer.unref()
  armIdleTimer()
  let response
  try {
    response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'DeepSeekHarness-IdeaRefiner/0.9',
        Accept: '*/*',
      },
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    if (!response.body) throw new Error('下载响应为空')
    const handle = await fs.open(partPath, 'w')
    const hash = createHash('sha256')
    let received = 0
    try {
      for await (const chunk of response.body) {
        armIdleTimer()
        const buffer = Buffer.from(chunk)
        received += buffer.length
        if (received > spec.size) throw new Error('下载内容超过预期大小')
        hash.update(buffer)
        await handle.write(buffer)
        job.receivedBytes = job.completedBytes + received
      }
    } finally {
      await handle.close()
    }
    if (received !== spec.size) {
      throw new Error(`下载大小不符（收到 ${received}，应为 ${spec.size} 字节）`)
    }
    const digest = hash.digest('hex')
    if (digest !== spec.sha256) throw new Error('SHA-256 校验失败')
    await fs.rename(partPath, destPath)
  } catch (error) {
    try { await fs.rm(partPath, { force: true }) } catch (_) {}
    if (timeoutMessage) throw new Error(timeoutMessage)
    throw error
  } finally {
    clearTimeout(timer)
    if (idleTimer) clearTimeout(idleTimer)
  }
}

export async function downloadWithFallback(urls, destPath, spec, job, label) {
  let lastError = null
  for (const url of urls) {
    try {
      await downloadSingle(url, destPath, spec, job)
      job.completedBytes += spec.size
      job.receivedBytes = job.completedBytes
      return
    } catch (error) {
      lastError = error
      job.receivedBytes = job.completedBytes
    }
  }
  const detail = lastError && lastError.message ? lastError.message : '没有可用下载源'
  throw new Error(`${label}下载失败：${detail}`)
}

function decodeZipName(buffer) {
  return buffer.toString('utf8')
}

// Minimal ZIP extractor for the pinned Piper runtime. It reads the central
// directory, supports stored/deflated files, and rejects absolute paths,
// parent traversal, ADS-like names and symlinks. The archive hash and file
// sizes are already verified before this is called.
export async function extractZipArchive(zipPath, destDir) {
  const archive = await fs.readFile(zipPath)
  let eocd = -1
  const earliest = Math.max(0, archive.length - 22 - 0xffff)
  for (let i = archive.length - 22; i >= earliest; i -= 1) {
    if (archive.readUInt32LE(i) === 0x06054b50) {
      eocd = i
      break
    }
  }
  if (eocd < 0) throw new Error('不是有效的 ZIP 压缩包。')
  const entryCount = archive.readUInt16LE(eocd + 10)
  const centralOffset = archive.readUInt32LE(eocd + 16)
  if (entryCount === 0xffff || centralOffset === 0xffffffff) {
    throw new Error('不支持 ZIP64 压缩包。')
  }
  await fs.mkdir(destDir, { recursive: true })
  const root = path.resolve(destDir)
  let offset = centralOffset
  for (let index = 0; index < entryCount; index += 1) {
    if (offset + 46 > archive.length || archive.readUInt32LE(offset) !== 0x02014b50) {
      throw new Error('ZIP 中央目录损坏。')
    }
    const flags = archive.readUInt16LE(offset + 8)
    const method = archive.readUInt16LE(offset + 10)
    const compressedSize = archive.readUInt32LE(offset + 20)
    const uncompressedSize = archive.readUInt32LE(offset + 24)
    const nameLength = archive.readUInt16LE(offset + 28)
    const extraLength = archive.readUInt16LE(offset + 30)
    const commentLength = archive.readUInt16LE(offset + 32)
    const externalAttrs = archive.readUInt32LE(offset + 38)
    const localOffset = archive.readUInt32LE(offset + 42)
    if (flags & 1) throw new Error('压缩包包含加密条目。')
    const name = decodeZipName(
      archive.subarray(offset + 46, offset + 46 + nameLength),
    )
    const normalized = name.replace(/\\/g, '/')
    const segments = normalized.split('/').filter((segment) => segment.length > 0)
    if (
      !segments.length ||
      segments.some(
        (segment) => segment === '.' || segment === '..' || segment.includes(':'),
      )
    ) {
      throw new Error('压缩包包含不安全的路径。')
    }
    const unixMode = (externalAttrs >>> 16) & 0xffff
    if ((unixMode & 0o170000) === 0o120000) {
      throw new Error('压缩包包含符号链接；已拒绝解压。')
    }
    const outputPath = path.resolve(root, ...segments)
    if (outputPath !== root && !outputPath.startsWith(root + path.sep)) {
      throw new Error('压缩包包含越界路径。')
    }
    if (normalized.endsWith('/')) {
      await fs.mkdir(outputPath, { recursive: true })
    } else {
      if (method !== 0 && method !== 8) {
        throw new Error(`不支持的 ZIP 压缩方式（${method}）。`)
      }
      if (localOffset + 30 > archive.length || archive.readUInt32LE(localOffset) !== 0x04034b50) {
        throw new Error('ZIP 本地文件头损坏。')
      }
      const localNameLength = archive.readUInt16LE(localOffset + 26)
      const localExtraLength = archive.readUInt16LE(localOffset + 28)
      const dataStart = localOffset + 30 + localNameLength + localExtraLength
      const dataEnd = dataStart + compressedSize
      if (dataEnd > archive.length) throw new Error('ZIP 内容不完整。')
      const compressed = archive.subarray(dataStart, dataEnd)
      const content = method === 0 ? compressed : inflateRawSync(compressed)
      if (content.length !== uncompressedSize) {
        throw new Error('ZIP 解压后大小异常。')
      }
      await fs.mkdir(path.dirname(outputPath), { recursive: true })
      await fs.writeFile(outputPath, content)
    }
    offset += 46 + nameLength + extraLength + commentLength
  }
}

function noticeText() {
  return [
    '# Piper 中文语音组件',
    '',
    `由本地构思整理器的“一键下载并自动配置”安装在 ${new Date().toISOString()}。`,
    '',
    '## 来源与许可证',
    '',
    `- Piper 运行程序：rhasspy/piper ${PIPER_RUNTIME_VERSION}，MIT License。`,
    `  项目：https://github.com/rhasspy/piper/releases/tag/${PIPER_RUNTIME_VERSION}`,
    '  压缩包来自该 GitHub Release；在部分网络环境中通过公共加速地址获取，随后用固定的 SHA-256 校验。',
    '  下载地址（官方）：' + OFFICIAL_RUNTIME_URL,
    `  压缩包 SHA-256：${RUNTIME_ZIP.sha256}`,
    '',
    '- 语音模型与配置：rhasspy/piper-voices，中文普通话音色 huayan x_low。',
    '  Hugging Face 仓库标注的许可证为 MIT；模型卡注明训练数据集许可为 Unknown。',
    `  项目：https://huggingface.co/rhasspy/piper-voices/tree/main/${VOICE_REPO_PATH}`,
    `  模型 SHA-256：${VOICE_MODEL.sha256}`,
    `  配置 SHA-256：${VOICE_CONFIG.sha256}`,
    '',
    '## MIT License（Piper）',
    '',
    'Copyright (c) 2022 Michael Hansen',
    '',
    'Permission is hereby granted, free of charge, to any person obtaining a copy',
    'of this software and associated documentation files (the "Software"), to deal',
    'in the Software without restriction, including without limitation the rights',
    'to use, copy, modify, merge, publish, distribute, sublicense, and/or sell',
    'copies of the Software, and to permit persons to whom the Software is',
    'furnished to do so, subject to the following conditions:',
    '',
    'The above copyright notice and this permission notice shall be included in all',
    'copies or substantial portions of the Software.',
    '',
    'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR',
    'IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,',
    'FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE',
    'AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER',
    'LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,',
    'OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE',
    'SOFTWARE.',
    '',
  ].join('\n')
}

async function runInstall(job, paths) {
  const staging = path.join(
    path.dirname(paths.base),
    `.piper-installing-${process.pid}-${Date.now()}`,
  )
  try {
    await fs.mkdir(path.dirname(paths.base), { recursive: true })
    await fs.mkdir(path.join(staging, 'voices'), { recursive: true })
    await downloadWithFallback(
      runtimeUrls(),
      path.join(staging, 'piper_runtime.zip'),
      RUNTIME_ZIP,
      job,
      'Piper 运行程序',
    )
    await downloadWithFallback(
      voiceUrls(VOICE_MODEL.name),
      path.join(staging, 'voices', VOICE_MODEL.name),
      VOICE_MODEL,
      job,
      '中文语音模型',
    )
    await downloadWithFallback(
      voiceUrls(VOICE_CONFIG.name),
      path.join(staging, 'voices', VOICE_CONFIG.name),
      VOICE_CONFIG,
      job,
      '语音配置',
    )
    job.state = 'extracting'
    const runtimeZip = path.join(staging, 'piper_runtime.zip')
    await extractZipArchive(runtimeZip, staging)
    await fs.rm(runtimeZip, { force: true })
    if (!(await matchesFile(path.join(staging, 'piper', 'piper.exe'), RUNTIME_EXE_BYTES))) {
      throw new Error('运行程序解压后缺少 piper.exe。')
    }
    await fs.writeFile(path.join(staging, 'NOTICE.md'), noticeText(), 'utf8')
    await fs.rm(paths.base, { recursive: true, force: true })
    await fs.rename(staging, paths.base)
    job.receivedBytes = PIPER_TOTAL_BYTES
    job.state = 'ready'
  } catch (error) {
    job.state = 'error'
    job.error = (error && error.message) || '下载或安装失败。'
    try { await fs.rm(staging, { recursive: true, force: true }) } catch (_) {}
  }
}
