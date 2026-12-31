# 依赖与运行时说明

本文件说明运行 **dsh-idea-refiner 0.10.0** 所需和按需安装的组件。仓库只包含源码、安装器和文档；模型、Python 环境、TTS 程序和语音资源不在仓库中。

[English](DEPENDENCIES.en.md) · [返回 README](../README.md) · [语音对话说明](VOICE_CHAT.md)

> 验证环境：DSH `0.4.0-rc.2`、Windows；medium 环境使用 Python `3.14.2`。实测日期：2027-01-01。

## 依赖一览

| 组件 | 用途 | 由谁提供 | 随仓库分发 |
| --- | --- | --- | --- |
| DSH `0.4.0-rc.2` | 插件 Host、Web 客户端、Node.js 与 `react` | DSH 安装 | 否 |
| npm 包 | 无 | — | 否 |
| 精确化模型服务 | 将想法整理为提示词 | 用户自行配置 OpenAI 兼容服务 | 否 |
| 官方语音输入插件 | 本机语音转文字 | DSH 官方插件，用户启用并下载模型 | 否 |
| Piper x_low | 轻量中文朗读 | 插件在 Windows 联网下载 | 否 |
| Piper medium | 较高质量中文朗读 | 用户提供 Python，安装器联网安装 | 否 |

## 插件本体与 DSH

- `package.json` 没有 `dependencies`、`peerDependencies` 或 `optionalDependencies`。**不需要 `npm install`**，仓库不包含 `node_modules`。
- Host 端只使用 Node.js 内置模块（如 `node:child_process`、`node:fs`、`node:os`、`node:path`、`node:crypto`、`node:zlib`）和仓库内的安装器模块。
- 浏览器端通过 DSH 的插件加载器使用 DSH 提供的 `react`，不自行打包 React。
- 适配并验证的 DSH 版本为 `0.4.0-rc.2`；`package.json` 声明 `engines.dsh: "^0.4.0-rc.2"`。

## 精确化

- 需要用户自行配置一个 OpenAI 兼容的模型服务，地址和模型名**没有预设**。在 **⚙ 模型设置** 中填写并保存后，“精确化”才会发送请求。
- 服务需提供 `/chat/completions`；“获取模型列表 / 测试连接”使用可选的 `/models`。API Key 也是可选的，仅支持 `Authorization: Bearer`。
- 本插件不下载、不启动也不内置任何 LLM。README 中的 Qwen3-4B-Instruct-2507、Qwen2.5-3B-Instruct、Qwen3-1.7B 只是可选建议，需要自己在 llama.cpp、Ollama、LM Studio 或 vLLM 等服务中准备好。

## 语音识别

- 需要启用 DSH 官方实验性 **语音输入** 插件（`@deepseek-ai/dsh-experimental-voice-input-bundle`），并配置一个 `location: "host-local"` 的识别器：**SenseVoiceSmall INT8**。
- 语音识别模型由官方语音输入插件下载和管理，本插件不下载也不校验它。本机验证时缓存位于 `~/.dsh/speech-to-text/sensevoice`，约 241 MB（230 MiB）。
- 本插件只使用 `host-local` 识别器，没有云端回退；没有可用本机识别器时会直接报错。
- 连续监听需要当前 DSH 会话支持消息发送和 `steer`。不支持 `steer` 时，插件会取消当前回答后发送新指令。

## 一键 Piper 语音（仅 Windows）

安装位置是 `~/.dsh/idea-refiner/tts/`。底层安装器会校验下表中的文件大小与 SHA-256；下载失败、校验失败或预热失败时不会添加模型。一键安装需要网络。

### x_low：独立程序，无需 Python

使用 `piper-installer.js` 下载并解压，不需要 Python、pip 或任何 npm 包。ZIP 内包含运行所需的 DLL 与语音数据；语音为 16 kHz。

来源与校验值：

- 运行程序：[`rhasspy/piper` release `2023.11.14-2`](https://github.com/rhasspy/piper/releases/tag/2023.11.14-2) 的 `piper_windows_amd64.zip`；22,477,236 字节；SHA-256 `f3c58906402b24f3a96d92145f58acba6d86c9b5db896d207f78dc80811efcea`。许可证：MIT。
- 语音模型：[`rhasspy/piper-voices` 的 `zh_CN/huayan/x_low`](https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/huayan/x_low) 中 [zh_CN-huayan-x_low.onnx](https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/x_low/zh_CN-huayan-x_low.onnx)；20,628,813 字节；SHA-256 `d30b143fac66d821a1285aa013295adf5cd129d3cc11d70334e51c7b20662c37`。
- 语音配置：同目录的 [zh_CN-huayan-x_low.onnx.json](https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/x_low/zh_CN-huayan-x_low.onnx.json)；4,164 字节；SHA-256 `5521dcb09adf68a9bee289032f7f5af18d29bff020953429b5d223ec1f881816`。

安装布局：

```text
~/.dsh/idea-refiner/tts/piper/
  piper/piper.exe          独立运行程序，旁边是同 ZIP 解压出的 DLL 等文件
  voices/zh_CN-huayan-x_low.onnx
  voices/zh_CN-huayan-x_low.onnx.json
  NOTICE.md
```

### medium：Python 环境与 PyPI 包

前置条件：

- Windows，本机已有 **Python 3.9–3.14**，包含 `venv` 和 `pip`。安装器会创建独立环境；可用环境变量 `IDEA_REFINER_PYTHON` 指定解释器。
- 安装器用 Windows 的 `tar.exe` 解压 g2pW，并用 Python 做一次预热合成。
- 首次预热需要联网获取 `bert-base-chinese` 分词器；完成后才添加并选中模型。

安装器执行的安装命令（也可以手动在 PowerShell 中运行）：

```powershell
python -m venv "$HOME\.dsh\idea-refiner\tts\piper-medium\venv"
& "$HOME\.dsh\idea-refiner\tts\piper-medium\venv\Scripts\python.exe" -m pip install "piper-tts[zh]==1.9.3"
```

`piper-tts[zh]==1.9.3` 是唯一的顶层 Python 包；以下为它声明的直接依赖和 `zh` 额外依赖，版本约束来自该包的元数据：

| 包 | 约束 | 本机验证版本 | 用途 |
| --- | --- | --- | --- |
| `piper-tts[zh]` | `==1.9.3` | 1.9.3 | Piper 运行时；`[zh]` 启用中文所需依赖。许可证：GPL-3.0-or-later |
| `onnxruntime` | `>=1,<2` | 1.32.0 | ONNX 推理 |
| `pathvalidate` | `>=3,<4` | 3.3.1 | 路径校验 |
| `g2pW` | `>=0.1.1,<1` | 0.1.2 | 中文多音字消歧；安装名 `g2pW`，导入名 `g2pw`；许可证：Apache-2.0 |
| `transformers` | `>=4,<6` | 5.24.0 | 加载 `BertTokenizer`（仅分词器） |
| `sentence-stream` | `>=1.2.1,<2` | 1.4.0 | 中文分句 |
| `unicode-rbnf` | `>=2.4.0,<3` | 2.5.2 | 数字读法规范化 |

其他说明：

- `[zh]` 不会安装 PyTorch；`torch` 只出现在 `train` 等开发用 extra 中。本机验证环境没有 `torch`。
- pip 还会安装 `onnxruntime`、`transformers` 等带来的传递依赖。验证环境的完整列表（共 44 个发行包）在 [`requirements-medium.txt`](../requirements-medium.txt)。
- 安装器并不读取 `requirements-medium.txt`，而是让 pip 按 `piper-tts[zh]==1.9.3` 解析依赖。该清单只是 **Windows + Python 3.14.2** 的已知可用快照，不是所有平台的最低版本要求。若换用其他 Python 或平台，优先执行上面的 `pip install "piper-tts[zh]==1.9.3"`；确需逐字节复现验证环境时再使用快照：

```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements-medium.txt
```

### medium：非 pip 资源（必须另行下载）

安装位置为 `~/.dsh/idea-refiner/tts/piper-medium`。这些文件不在 PyPI 包中，安装器会从固定地址下载并校验：

- g2pW 资源：[`rhasspy/piper-checkpoints` 的 `zh/zh_CN/_resources/g2pw.tar.gz`](https://huggingface.co/datasets/rhasspy/piper-checkpoints/resolve/main/zh/zh_CN/_resources/g2pw.tar.gz?download=true)；112,991,734 字节；SHA-256 `252c6f561c11014fbb243d70aec993a816d82109887b91edcda0261ab9967060`。解压到 `g2pW/`，其中 `g2pw.onnx` 为 159,287,362 字节；同时包含词表和配置文件。压缩包及解压后的模型标注许可证为 MIT。
- 语音模型：[`zh/zh_CN/huayan/medium/zh_CN-huayan-medium.onnx`](https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/medium/zh_CN-huayan-medium.onnx)；63,221,984 字节；SHA-256 `ffa9ef7e80d8fc87e7b867a731c19f8dc1345b074e6ef2c5929661499e9ab1fc`；22.05 kHz。
- 语音配置：[`zh_CN-huayan-medium.onnx.json`](https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/medium/zh_CN-huayan-medium.onnx.json)；4,433 字节；SHA-256 `f28b7365a5998cbb83b3e951cf13ef4830b559bf103c28fe4b0477ffab7dc169`。

期望的目录布局：

```text
~/.dsh/idea-refiner/tts/piper-medium/
  venv/Scripts/python.exe
  g2pW/g2pw.onnx            及 g2pw.tar.gz 中的其他文件
  voices/zh_CN-huayan-medium.onnx
  voices/zh_CN-huayan-medium.onnx.json
  NOTICE.md
```

首次预热时，`piper_tts` 中的无 PyTorch ONNX 路径会通过 `transformers.BertTokenizer.from_pretrained('bert-base-chinese')` 获取分词器，并缓存到用户目录下的 Hugging Face 缓存（Windows 通常为 `~/.cache/huggingface`）。该分词器不是 pip 包，也不在安装器的固定哈希校验范围内；如果访问 Hugging Face 受阻，预热会失败。需要镜像时，请给 DSH 进程设置 `HF_ENDPOINT`，并确保 `piper-tts` 与 `g2pW` 的下载源可访问。

安装后的 medium 目录实测为 596,041,899 字节（约 596 MB，不含额外的 Hugging Face 缓存）。

### 下载源与镜像

- x_low 运行程序依次尝试 `ghfast.top`、`gh-proxy.com`、官方 GitHub Release；环境变量 `IDEA_REFINER_PIPER_RUNTIME_URL` 可指定覆盖地址（仍需通过固定校验）。
- x_low / medium 的 Hugging Face 资源依次使用 `HF_ENDPOINT`（如设置）、`hf-mirror.com`、`huggingface.co`。
- medium 的分词器下载由 `transformers` / `huggingface_hub` 按进程环境处理，不自动回退到 `hf-mirror.com`。
- 模型仓库 `rhasspy/piper-voices` 标注 MIT，但 Huayan 模型卡注明训练数据集许可为 Unknown；各 Python 包的许可证见其发行包元数据与安装目录中的 `NOTICE.md`。

## 相关文件

- [语音对话说明](VOICE_CHAT.md) / [Voice chat guide](VOICE_CHAT.en.md)：功能、安装和限制。
- [`requirements-medium.txt`](../requirements-medium.txt)：medium 验证环境的完整 pip 快照。
- `piper-installer.js`、`piper-medium-installer.js`：下载地址、固定哈希、目录布局和安装逻辑的最终依据。
