# Dependencies and runtime notes

This page lists the components required by **dsh-idea-refiner 0.10.1** and the optional components it downloads. The repository contains source code, installers, and documentation only; models, Python environments, TTS programs, and voice assets are not included.

[中文](DEPENDENCIES.md) · [Back to README](../README.en.md) · [Voice chat guide](VOICE_CHAT.en.md)

> Verified environment: DSH `0.4.0-rc.2` on Windows; the medium environment used Python `3.14.2`. Captured on 2027-01-01.

## At a glance

| Component | Purpose | Provided by | Included in this repository |
| --- | --- | --- | --- |
| DSH `0.4.0-rc.2` | Plugin Host, web client, Node.js, and `react` | Your DSH installation | No |
| npm packages | None | — | No |
| Refine model service | Turns rough ideas into prompts | Your own OpenAI-compatible service | No |
| Official Voice input plugin | Local speech-to-text | DSH's official plugin; enable and download its model | No |
| Piper x_low | Lightweight Chinese reading | Downloaded by this plugin on Windows | No |
| Piper medium | Higher-quality Chinese reading | Installer downloads it; you supply Python | No |

## The plugin itself and DSH

- `package.json` has no `dependencies`, `peerDependencies`, or `optionalDependencies`. **No `npm install` is needed**, and the repository has no `node_modules`.
- The Host uses only Node.js built-ins (such as `node:child_process`, `node:fs`, `node:os`, `node:path`, `node:crypto`, and `node:zlib`) plus the installer modules in this repository.
- The browser side uses `react` supplied by DSH's plugin loader; it does not bundle its own React.
- The supported and verified DSH version is `0.4.0-rc.2`; `package.json` declares `engines.dsh: "^0.4.0-rc.2"`.

## Refine

- You must configure your own OpenAI-compatible model service. **No endpoint or model is preselected**; Refine starts sending requests only after you save your settings in **⚙ Model settings**.
- The service must expose `/chat/completions`. Model listing / connection testing uses the optional `/models` endpoint. An API key is optional and supports `Authorization: Bearer` only.
- This plugin does not download, start, or bundle any LLM. Qwen3-4B-Instruct-2507, Qwen2.5-3B-Instruct, and Qwen3-1.7B in the README are optional suggestions; you must prepare them in llama.cpp, Ollama, LM Studio, vLLM, or another compatible service yourself.

## Speech recognition

- Enable DSH's official experimental **Voice input** plugin (`@deepseek-ai/dsh-experimental-voice-input-bundle`) and configure a `location: "host-local"` recognizer: **SenseVoiceSmall INT8**.
- The speech recognition model is downloaded and managed by the official Voice input plugin; this plugin neither downloads nor verifies it. In the verified environment its cache was `~/.dsh/speech-to-text/sensevoice`, about 241 MB (230 MiB).
- This plugin uses only the `host-local` recognizer and has no cloud fallback. It reports an error when no local recognizer is available.
- Continuous listening requires the current DSH session to support message sending and `steer`. Without `steer`, the plugin cancels the current reply and sends the new instruction instead.

## One-click Piper voices (Windows only)

Files are installed under `~/.dsh/idea-refiner/tts/`. The installers verify the sizes and SHA-256 hashes below. A failed download, hash check, or warm-up does not add a model. One-click setup needs network access.

### x_low: standalone program, no Python

`piper-installer.js` downloads and extracts this voice; no Python, pip, or npm package is required. The ZIP includes the runtime DLLs and voice data; the voice is 16 kHz.

Sources and hashes:

- Runtime: `piper_windows_amd64.zip` from the [`rhasspy/piper` release `2023.11.14-2`](https://github.com/rhasspy/piper/releases/tag/2023.11.14-2); 22,477,236 bytes; SHA-256 `f3c58906402b24f3a96d92145f58acba6d86c9b5db896d207f78dc80811efcea`. License: MIT.
- Voice model: [zh_CN-huayan-x_low.onnx](https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/x_low/zh_CN-huayan-x_low.onnx) from [`rhasspy/piper-voices`, `zh_CN/huayan/x_low`](https://huggingface.co/rhasspy/piper-voices/tree/main/zh/zh_CN/huayan/x_low); 20,628,813 bytes; SHA-256 `d30b143fac66d821a1285aa013295adf5cd129d3cc11d70334e51c7b20662c37`.
- Voice config: [zh_CN-huayan-x_low.onnx.json](https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/x_low/zh_CN-huayan-x_low.onnx.json) in the same directory; 4,164 bytes; SHA-256 `5521dcb09adf68a9bee289032f7f5af18d29bff020953429b5d223ec1f881816`.

Installed layout:

```text
~/.dsh/idea-refiner/tts/piper/
  piper/piper.exe          standalone runtime; the ZIP's DLLs and other files sit beside it
  voices/zh_CN-huayan-x_low.onnx
  voices/zh_CN-huayan-x_low.onnx.json
  NOTICE.md
```

### medium: Python environment and PyPI packages

Requirements:

- Windows with an existing **Python 3.9–3.14**, including `venv` and `pip`. The installer creates an isolated environment; set `IDEA_REFINER_PYTHON` to select a specific interpreter.
- The installer extracts g2pW with Windows `tar.exe` and runs a warm-up synthesis with Python.
- The first warm-up needs network access for the `bert-base-chinese` tokenizer. The model is added and selected only after warm-up succeeds.

The installation commands used by the installer (also usable manually in PowerShell):

```powershell
python -m venv "$HOME\.dsh\idea-refiner\tts\piper-medium\venv"
& "$HOME\.dsh\idea-refiner\tts\piper-medium\venv\Scripts\python.exe" -m pip install "piper-tts[zh]==1.9.3"
```

`piper-tts[zh]==1.9.3` is the only top-level Python package. The following are its declared direct dependencies and `zh` extra dependencies, with constraints from that package's metadata:

| Package | Constraint | Version verified here | Purpose |
| --- | --- | --- | --- |
| `piper-tts[zh]` | `==1.9.3` | 1.9.3 | Piper runtime; `[zh]` enables the Chinese dependencies. License: GPL-3.0-or-later |
| `onnxruntime` | `>=1,<2` | 1.32.0 | ONNX inference |
| `pathvalidate` | `>=3,<4` | 3.3.1 | Path validation |
| `g2pW` | `>=0.1.1,<1` | 0.1.2 | Chinese polyphone disambiguation; distribution `g2pW`, import name `g2pw`; license: Apache-2.0 |
| `transformers` | `>=4,<6` | 5.24.0 | Loads the `BertTokenizer` (tokenizer only) |
| `sentence-stream` | `>=1.2.1,<2` | 1.4.0 | Chinese sentence splitting |
| `unicode-rbnf` | `>=2.4.0,<3` | 2.5.2 | Number normalization |

Other notes:

- The `[zh]` extra does not install PyTorch; `torch` is only required by development extras such as `train`. The verified environment has no `torch`.
- pip also installs transitive dependencies pulled in by `onnxruntime`, `transformers`, and others. The complete list from the verified environment (44 distributions) is in [`requirements-medium.txt`](../requirements-medium.txt).
- The installer does not read `requirements-medium.txt`; it lets pip resolve `piper-tts[zh]==1.9.3`. That file is a known-good snapshot for **Windows + Python 3.14.2**, not a minimum-version requirement for every platform. On another Python version or platform, prefer `pip install "piper-tts[zh]==1.9.3"`; use the snapshot only when you need to reproduce the verified environment exactly:

```powershell
python -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements-medium.txt
```

### medium: non-pip assets (required separately)

The install directory is `~/.dsh/idea-refiner/tts/piper-medium`. These files are not in the PyPI package; the installer downloads them from fixed sources and verifies them:

- g2pW assets: [`zh/zh_CN/_resources/g2pw.tar.gz` in `rhasspy/piper-checkpoints`](https://huggingface.co/datasets/rhasspy/piper-checkpoints/resolve/main/zh/zh_CN/_resources/g2pw.tar.gz?download=true); 112,991,734 bytes; SHA-256 `252c6f561c11014fbb243d70aec993a816d82109887b91edcda0261ab9967060`. Extracted into `g2pW/`, containing `g2pw.onnx` at 159,287,362 bytes plus lookup tables and configuration files. The archive and extracted model are marked MIT.
- Voice model: [`zh_CN-huayan-medium.onnx`](https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/medium/zh_CN-huayan-medium.onnx); 63,221,984 bytes; SHA-256 `ffa9ef7e80d8fc87e7b867a731c19f8dc1345b074e6ef2c5929661499e9ab1fc`; 22.05 kHz.
- Voice config: [`zh_CN-huayan-medium.onnx.json`](https://huggingface.co/rhasspy/piper-voices/resolve/main/zh/zh_CN/huayan/medium/zh_CN-huayan-medium.onnx.json); 4,433 bytes; SHA-256 `f28b7365a5998cbb83b3e951cf13ef4830b559bf103c28fe4b0477ffab7dc169`.

Expected layout:

```text
~/.dsh/idea-refiner/tts/piper-medium/
  venv/Scripts/python.exe
  g2pW/g2pw.onnx            and the other files from g2pw.tar.gz
  voices/zh_CN-huayan-medium.onnx
  voices/zh_CN-huayan-medium.onnx.json
  NOTICE.md
```

On the first warm-up, the torch-free ONNX path in `piper_tts` fetches the tokenizer through `transformers.BertTokenizer.from_pretrained('bert-base-chinese')` and caches it in the user's Hugging Face cache (usually `~/.cache/huggingface` on Windows). This tokenizer is not a pip package and is not covered by the installer's pinned hash checks; warm-up fails if Hugging Face is unreachable. To use a mirror, set `HF_ENDPOINT` for the DSH process and make sure the download sources for `piper-tts` and `g2pW` are reachable.

The installed medium directory measured 596,041,899 bytes (about 596 MB, excluding any additional Hugging Face cache).

### Download sources and mirrors

- The x_low runtime tries `ghfast.top`, `gh-proxy.com`, then the official GitHub release. `IDEA_REFINER_PIPER_RUNTIME_URL` overrides the address (the pinned hash is still required).
- Hugging Face assets for x_low and medium try `HF_ENDPOINT` (if set), then `hf-mirror.com`, then `huggingface.co`.
- The medium tokenizer is downloaded by `transformers` / `huggingface_hub` according to the process environment; it does not automatically fall back to `hf-mirror.com`.
- The `rhasspy/piper-voices` repository is marked MIT, but the Huayan model cards mark the training dataset license as Unknown. For each Python package, see its distribution metadata and the installed `NOTICE.md`.

## Related files

- [Voice chat guide](VOICE_CHAT.en.md) / [中文语音说明](VOICE_CHAT.md): features, setup, and limitations.
- [`requirements-medium.txt`](../requirements-medium.txt): full pip snapshot of the verified medium environment.
- `piper-installer.js` and `piper-medium-installer.js`: the authoritative source for download URLs, pinned hashes, directory layout, and installation behavior.
