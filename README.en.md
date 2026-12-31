# dsh-idea-refiner

A plugin for DeepSeek Harness (DSH) that turns rough spoken or typed thoughts into concise, precise, editable prompts. It also includes an experimental fully-local continuous voice chat and one-click setup for two Chinese Piper voices.

[npm](https://www.npmjs.com/package/dsh-idea-refiner) · [中文](README.md) · [Voice chat guide](docs/VOICE_CHAT.en.md) · [中文语音说明](docs/VOICE_CHAT.md) · [Changelog](CHANGELOG.md)

> Built for DSH `0.4.0-rc.2`; current version `0.10.1`. Voice chat is experimental.

## Features

- **✨ Refine** — calls an OpenAI-compatible local model and produces a concise **Goal / Requirements / Output** prompt. If critical information is missing, it asks first, then generates an editable preview. Nothing is sent until you choose **Confirm and send**.
- **⚙ Model settings** — configure API base URL, model, optional API key, llama.cpp extras, token limits, timeout, and extra JSON. The dialog can list models and test the connection, and includes lightweight model suggestions.
- **Safety-focused follow-up questions** — when health, allergy, medical, medication, pregnancy, or similar critical information is missing, the plugin does not silently assume defaults. Unanswered items remain as **Pending** and can be filled in later.
- **🎙 Voice chat** — opening the panel starts local listening immediately. Just speak; after about 5 seconds of continuous silence the utterance is submitted automatically. No Start/Done clicks or wake word are needed. While the assistant is working or reading, speak again to steer or redirect the current turn; say “停一下”/“取消” (stop/cancel) to interrupt. Final explanation text is checked and read at the end of each turn.
- **🔊 Local Chinese TTS** — no TTS model is preinstalled. You can one-click configure Piper Huayan x_low or the higher-quality Huayan medium, or add your own loopback OpenAI-compatible TTS service or local command/script. The system voice remains a fallback.
- **🌐 Chinese and English UI**, with panels aligned to the DSH composer.

## Screenshots

![Refine preview: edit the prompt, then confirm before sending](docs/preview.png)

![Pre-generation questions: suggested options and custom answers](docs/preview-questions.png)

![Model settings: local endpoint, parameters, and lightweight model suggestions](docs/preview-settings.png)

## Installation

### Install from npm (recommended)

1. In DSH, open **Plugins → Add plugin** and enter `dsh-idea-refiner` in the package field, or `dsh-idea-refiner@0.10.1` to pin this version. Choose the npm registry and complete the installation when prompted.
2. Alternatively, call DSH `plugin_manager` `install_bundle` with the same package name.
3. Once enabled, **⚙ Model settings**, **✨ Refine**, and **🎙 Voice chat** appear beside the composer.

npm package page: <https://www.npmjs.com/package/dsh-idea-refiner>.

### Install from a local folder

1. Clone this repository or download and extract its ZIP.
2. In DSH, open **Plugins → Add plugin** and select the extracted `dsh-idea-refiner` folder. Alternatively, use DSH `plugin_manager` with `install_bundle` pointing at that folder.
3. Once enabled, **⚙ Model settings**, **✨ Refine**, and **🎙 Voice chat** appear beside the composer. To update, replace the folder contents and reload the plugin / restart DSH.

### Requirements

- DSH `0.4.0-rc.2` (see `engines.dsh` in `package.json`).
- **Refine** — you must configure your own OpenAI-compatible model service. No endpoint or model is preselected on first use; clicking Refine opens **⚙ Model settings**, where you can choose a preset (llama.cpp, Ollama, LM Studio, vLLM, etc.) or enter your own address, list or type a model, and save.
- **Speech recognition** — the official experimental DSH **Voice input** plugin configured with a host-local recognizer (SenseVoiceSmall INT8). Voice chat sends recordings only to a `location: "host-local"` recognizer and never falls back to cloud recognition. Download its model from the official Voice input plugin details page on first use.
- **TTS** — nothing is bundled. Start with the system voice, one-click configure Piper, or add a local model manually. One-click configuration currently supports Windows only.
- **Dependencies** — the plugin itself has no npm dependencies. See [Dependencies and runtime notes](docs/DEPENDENCIES.en.md) for DSH, Voice input, Refine, Python packages, external models/assets, versions, hashes, sources, and manual reproduction steps. The complete PyPI snapshot of the verified medium environment is in [requirements-medium.txt](requirements-medium.txt).

## Usage

### Refining a prompt

1. Type or dictate an idea into the composer.
2. Click **✨ Refine**. If critical details are missing, a dialog asks up to 3 questions with suggested options or free-form answers.
3. If important **Pending** items remain after generation, you can answer them; the plugin automatically follows up for at most two rounds.
4. Review and edit the final prompt, then choose **Confirm and send** or **Fill composer only**. Nothing is sent before confirmation.

Questions, answers, and previews live only in the current plugin UI memory. If the composer changes while a preview is being prepared, the stale preview is blocked from sending and must be regenerated.

### Model settings

Click **⚙** to configure an OpenAI-compatible service. Settings are stored in browser `localStorage` (key `idea-refiner-model-settings-v1`) and do not modify DSH configuration.

- The base URL can be `http://host:port/v1`, or a full `/chat/completions` or `/models` URL (suffixes are trimmed). Only `http(s)` is accepted, without credentials, query parameters, or fragments.
- API keys support `Authorization: Bearer` only; local services usually need none. The key is stored in plain text in local `localStorage` and is sent to the DSH Host and the configured model service.
- llama.cpp/Qwen extras are enabled by default (`top_k: 20`, `repeat_penalty: 1.05`, `reasoning_effort: "off"`); turn them off if your service rejects them.
- **List models / Test connection** only checks `GET /models`; it does not generate text or save settings.
- **Lightweight LLM suggestions** (not downloaded automatically): Qwen3-4B-Instruct-2507 (Q4_K_M, about 2.5 GB), Qwen2.5-3B-Instruct (about 2 GB), and Qwen3-1.7B (about 1.3 GB, less stable). Load them in your local service first. Smaller models are more likely to miss critical questions or fail to return the required JSON question format.

### Voice chat

See the [Voice chat guide](docs/VOICE_CHAT.en.md) for complete details.

- Opening **🎙 Voice chat** starts listening automatically. Just speak; about 5 seconds of continuous silence submits the utterance. A single utterance can last up to about 60 seconds. You can pause listening or close the panel at any time.
- While the assistant is running or reading, speaking a new instruction prefers DSH `steer` to inject it into the current turn without cancelling by default. If the session does not support `steer`, the plugin cancels and sends the new instruction instead.
- Stop phrases (“停一下”, “取消”, “别做了”, etc.) cancel the current reply. A following instruction in the same sentence is sent after cancelling. A leading “小助手” is still stripped for compatibility, but no wake word is required.
- Only visible assistant text is read — not reasoning, tool arguments, or code blocks. At the end of each turn, the final `assistant/message` is compared with already-spoken text and any missing final explanation is read.
- The microphone requests echo cancellation. During reading and for about 8 seconds afterwards, transcripts of at least 6 normalized characters that exactly repeat recently spoken text are ignored as likely echo; short commands are not filtered. This is heuristic — headphones are recommended.
- The panel reuses DSH's official host-local SenseVoice and does not call cloud speech recognition. Recognized instructions still go to the current DSH conversation model, which may itself be remote.

#### Local TTS options

- **Piper Huayan x_low (about 43 MB, Windows)** — downloads the older standalone Piper runtime and a 16 kHz Chinese voice, verifies and extracts them, adds the model, and selects it. No Python required. This is a low-quality tier with limited naturalness.
- **Piper Huayan medium (about 600 MB installed, Windows)** — requires an existing local Python 3.9–3.14 with venv/pip. It creates an isolated environment, installs `piper-tts[zh]==1.9.3`, downloads and verifies g2pW and the medium voice, then runs a warm-up synthesis. On success it adds and selects the model automatically. About 596 MB installed, no PyTorch, network required. See [Dependencies and runtime notes](docs/DEPENDENCIES.en.md) for packages, non-pip assets, and manual setup. Listen to judge whether it meets your quality expectations.
- **Manual setup** — add a loopback OpenAI-compatible `/audio/speech` service, or a local command/script that writes a WAV to `{output}` and can optionally read the text from stdin. See the [Voice chat guide](docs/VOICE_CHAT.en.md).
- One-click install directories are `~/.dsh/idea-refiner/tts/piper` and `~/.dsh/idea-refiner/tts/piper-medium`. Removing the model entry from the UI does not delete downloaded files.

## Privacy and security

- Refine contacts only the service you configure; if you enter a remote address, inputs, questions, and answers are sent there.
- Model settings, TTS configurations, and voice choice are stored in browser `localStorage`. API keys are stored in plain text and are lost when site data is cleared.
- Voice recordings are transcribed only by the local speech recognition service. Recognized text and Q&A may be sent to the current DSH conversation model.
- Local command TTS runs with the DSH Host account, without a shell. Only add commands you trust. Manual TTS services are restricted to loopback addresses.
- One-click Piper setup downloads and executes third-party programs/models. Files are checked against pinned SHA-256 hashes in the source, but review licenses and model provenance yourself; details are written to each install directory's `NOTICE.md`.

## Known limitations

- The quality of questions and prompt compression depends on your selected LLM; small models may miss critical questions or produce invalid formats. This plugin is not a substitute for medical, legal, or other professional advice.
- Ollama, LM Studio, and vLLM have not been individually verified end-to-end; the generic compatibility path was tested with a local mock service. Host error messages are mainly Chinese.
- Continuous voice listening **sends automatically** after about 5 seconds of silence with no wake-word confirmation. Ambient speech, speaker output, or misrecognition may become an instruction. Pause listening or close the panel if needed.
- Voice interruption takes effect only after speech ends, VAD detects silence, and local ASR completes. If `steer` is unsupported, the current reply is cancelled and the new instruction is sent instead; text skipped while speech was paused is not replayed.
- One-click TTS is Windows-only and requires network access; medium also requires local Python and pip. x_low quality is limited, and the subjective quality of medium plus full end-of-turn reading should still be tested by the user.
- Licenses: the old standalone Piper runtime for x_low is MIT; the newer `piper1-gpl` 1.9.3 used by medium is GPL-3.0 and g2pW is Apache-2.0. `rhasspy/piper-voices` is marked MIT, but the Huayan model cards mark the training dataset license as Unknown. Kokoro, Kitten, and other suggested models are not installed or tested automatically.
- TTS is synthesized sentence by sentence (up to 320 characters per request); it is not a streaming audio or full-duplex speech model. The voice/refine panels depend on DSH layout variables and session APIs and may need adaptation after DSH upgrades.

## Development and verification status

- Version `0.10.1`; JavaScript syntax and metadata checks pass; the Chinese/English UI dictionaries have 243 keys each.
- Verified on DSH `0.4.0-rc.2` on Windows: automatic listening on open, 5-second silence submit, final-answer catch-up reading, Piper x_low and medium download/verification/installation, automatic model addition and selection, and the medium UTF-8 stdin fix plus test playback.
- User feedback: x_low sounds mediocre. Subjective quality of medium and full end-to-end “final reply read aloud / continue reading after steering” still need confirmation.
- See [CHANGELOG.md](CHANGELOG.md) for a brief version history.

## Repository layout

- `index.js` — DSH Host routes (refine, model listing, transcription, TTS, one-click Piper installation).
- `client.js` — client UI (questions/preview, model settings, voice chat, local model manager).
- `piper-installer.js` — x_low one-click installer (download, verification, ZIP extraction).
- `piper-medium-installer.js` — medium one-click installer (Python environment, pip, g2pW, warm-up).
- `requirements-medium.txt` — complete pip snapshot verified for medium on Windows + Python 3.14.2 (not an installer input).
- `locale/`, `icon.svg`, `cordis.patch.yml`, and `docs/` with screenshots, the [Voice chat guide](docs/VOICE_CHAT.en.md), [Dependencies and runtime notes](docs/DEPENDENCIES.en.md), and Chinese documentation.
- Third-party models, Python environments, and TTS executables are not included in this repository; they are downloaded to the user's directory on demand.

## License

This repository's source code is licensed under the [Apache License 2.0](LICENSE). Third-party components installed or connected on demand (Piper, piper1-gpl, g2pW, voice models, and Python packages) remain under their own licenses. Installers write provenance and license notes to the relevant installation directory's `NOTICE.md`.
