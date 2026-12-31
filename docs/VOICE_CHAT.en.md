# Voice chat and local TTS

> Status: experimental, built for DSH `0.4.0-rc.2`, current plugin version `0.10.1`. Speech recognition reuses local SenseVoice; reading uses the system voice, a user-added local TTS model, or one-click Piper setup. This is not a full-duplex real-time speech model.

[中文](VOICE_CHAT.md) · [Back to README](../README.en.md)

## Requirements

- The official experimental DSH **Voice input** plugin, configured with a `location: "host-local"` recognizer (SenseVoiceSmall INT8). Voice chat never sends recordings to cloud recognition and reports an error if no local recognizer is available.
- The current DSH session must support message sending and `steer`. If `steer` is unsupported, the plugin cancels the current reply and sends the new instruction instead.
- One-click TTS is currently **Windows-only**: x_low needs no Python; medium requires an existing local Python 3.9–3.14 (with venv/pip) and network access. See [Dependencies and runtime notes](DEPENDENCIES.en.md) for all dependencies, hashes, and manual reproduction steps.

## Using voice chat

1. Click **🎙 Voice chat** beside the composer. Listening starts automatically; there is no Start button and no wake word.
2. Just speak. After about **5 seconds of continuous silence**, the local transcription is submitted automatically. A single utterance can last up to about **60 seconds**. Short pauses of a second or two while thinking do not submit early.
3. If the assistant is still working or reading, speak a new instruction. The plugin prefers `session.prompt(text, 'steer')` to inject it into the running turn without cancelling by default. If the session rejects `steer`, it cancels the current turn, waits for idle, and sends the instruction as a new message.
4. Stop phrases (“停一下”, “停下”, “停止”, “暂停”, “别说了”, “别做了”, “停止朗读”, “先停一下”, “取消”, “算了”, etc.) cancel the current reply/work. If a sentence continues after the stop phrase and punctuation (for example “停一下，换个方案”), the rest is sent after cancelling.
5. **Pause listening** or closing the panel releases the microphone; reopening resumes automatic listening. The local model manager can be opened while a reply is active: it pauses listening and current reading, then resumes listening when closed.

### Behavior notes

- Opening the panel starts listening automatically. After manually pausing, the panel falls back to button-based recording.
- Every VAD segment (at least about 0.3 s, ending after about 5 s of silence, at most about 60 s) goes to local SenseVoice; the recognized text is sent directly to the current conversation model. There is **no wake-word confirmation**, so ambient speech or misrecognition can become an instruction. Pause listening or close the panel to stop.
- A leading “小助手” is stripped for compatibility, but it is not required. The word is preserved in the middle of a sentence.
- Only visible assistant text is read — not reasoning, tool arguments, or code blocks. At the end of a turn, final `assistant/message` text is compared with what was streamed/spoken; missing final explanation is appended without duplicating already-read text.
- The microphone requests browser echo cancellation, noise suppression, and automatic gain control. During reading and for about 8 seconds afterwards, transcripts of at least 6 normalized characters that exactly repeat recent spoken text are ignored as likely echo. Short commands such as “停一下” are not filtered.
- Echo filtering is heuristic and cannot cover every speaker/microphone setup; headphones are recommended. With `steer`, text skipped while reading was paused is not replayed.
- Audio and reading text are processed locally; recognized instructions go to the current DSH conversation model.

## Local TTS models

Nothing is preinstalled. In **Manage local TTS models…** you can:

- one-click install **Piper Huayan x_low** (about 43 MB) or **Piper Huayan medium** (about 600 MB installed);
- manually add a local OpenAI-compatible `/audio/speech` service;
- manually add a local command/script that writes a WAV to `{output}`, optionally with “write text to stdin” enabled;
- use the system voice as a fallback (Microsoft Huihui on Windows). Use **Test voice** to compare.

Model settings (including an optional API key) are stored in browser `localStorage`, up to 20 models. Removing a model entry does not delete downloaded files; delete `~/.dsh/idea-refiner/tts/piper` or `~/.dsh/idea-refiner/tts/piper-medium` manually to reclaim space.

### One-click Piper Huayan x_low (Windows, about 43 MB)

- Use **Download and configure** on the lightweight Chinese voice card. It installs:
  - `rhasspy/piper` `2023.11.14-2` standalone Windows runtime (about 22.5 MB, MIT);
  - `zh_CN-huayan-x_low` voice and config from `rhasspy/piper-voices` (about 20.6 MB, 16 kHz, x_low tier).
- Files are checked against pinned size and SHA-256 values, the ZIP is extracted, and **Piper Chinese voice (Huayan x_low)** is added and selected automatically. Install directory: `~/.dsh/idea-refiner/tts/piper`.
- No Python is required. The UI shows progress, downloaded size, and retryable errors.
- Sources: GitHub Release, trying public acceleration mirrors first; `IDEA_REFINER_PIPER_RUNTIME_URL` overrides the runtime URL. Voice files try `HF_ENDPOINT`, `hf-mirror.com`, then the official Hugging Face site.
- The voice repository is marked MIT, but its model card marks the training dataset license as Unknown. Some Piper phoneme-map warnings can appear on stderr. This is the lowest-quality tier; user feedback was that naturalness is limited. Choose medium for better quality.

### One-click Piper Huayan medium (Windows, about 600 MB installed)

- Requires an existing local **Python 3.9–3.14** with `venv`/`pip`. Set `IDEA_REFINER_PYTHON` to choose a specific interpreter. Python is not bundled.
- Install directory: `~/.dsh/idea-refiner/tts/piper-medium`. The installer:
  1. creates an isolated venv and installs `piper-tts[zh]==1.9.3` via pip, letting pip resolve onnxruntime, g2pW, transformers, and other dependencies (no PyTorch; about 373 MB installed); see [Dependencies and runtime notes](DEPENDENCIES.en.md) and [`requirements-medium.txt`](../requirements-medium.txt);
  2. downloads and verifies `zh_CN-huayan-medium.onnx` (63,221,984 bytes, 22.05 kHz), its `.onnx.json`, and the g2pW archive `g2pw.tar.gz` (112,991,734 bytes);
  3. extracts g2pW into `g2pW/` with Windows `tar.exe` and checks `g2pw.onnx` (159,287,362 bytes);
  4. runs a warm-up synthesis of “你好。”; the first run downloads and caches the `bert-base-chinese` tokenizer;
  5. adds and selects **Piper Chinese voice (Huayan medium)** only after warm-up succeeds.
- Runtime command: `venv\Scripts\python.exe -X utf8 -m piper_tts -m <model> -c <config> -f {output} --extra-models-dir <base> --sentence-silence 0.05`, with text sent via UTF-8 stdin. `-X utf8` is required on Windows to avoid code-page failures in Chinese tokenization.
- UI phases: preparing Python → installing newer Piper and pinyin dependencies → downloading voice resources (with percent and MB) → extracting and warming up. Failures show a reason and can be retried; the existing x_low installation is kept.
- Downloads use the same pinned size/SHA-256 validation and source order (`HF_ENDPOINT`, hf-mirror, official site). Each source has an 8-minute timeout and switches after 45 seconds without data.
- Licenses: newer Piper (`piper1-gpl` 1.9.3) is **GPL-3.0**; g2pW is Apache-2.0 (its ONNX inference path is derived from that code); g2pw weights and lookup data are from `rhasspy/piper-checkpoints` (marked MIT); `rhasspy/piper-voices` is marked MIT, but the Huayan model card marks the training dataset license as Unknown. See `NOTICE.md` in the install directory for sources and hashes.

### Other lightweight TTS suggestions

These are informational only; the plugin does not download them or open external sites from this list. They require your own Python/service environment:

- Kokoro-82M: about 326 MB of weights plus about 28 MB of voice packs; easiest through an OpenAI-compatible server; for Chinese use `v1.1-zh` weights/service.
- Kitten TTS Nano: 15M parameters, about 25 MB int8, mainly English.
- Other Piper voices: medium about 63 MB, high quality about 114 MB; require a compatible newer Piper and license review.

The “Other lightweight reading models” section is text-only and contains no clickable external links.

### Manual local TTS setup

**Local OpenAI-compatible service** — display name, service URL (loopback only: `localhost`, `127.0.0.1`, `[::1]`, any port), optional model name, voice ID, optional Bearer API key, speed, timeout. The Host calls `/audio/speech` and returns audio; non-loopback destinations are rejected.

**Local command/script** — program path and one argument per line, with `{text}`, `{voice}`, `{output}` placeholders. The program writes a WAV to `{output}`; optionally enable writing text to stdin. It is spawned directly without a shell. Only add commands you trust.

## Known limitations

- Continuous listening auto-submits after about 5 seconds of silence with no wake-word confirmation. Ambient speech, speaker output, or misrecognition may be submitted. Pause listening or close the panel to stop.
- Voice interruption takes effect after the utterance ends, VAD detects silence, and local ASR finishes — not instantly. Pauses longer than about 5 seconds are treated as end-of-utterance.
- `steer` keeps the current turn going; skipped unread text is not replayed. If `steer` fails, the current turn is cancelled and the new instruction is sent.
- x_low is a 16 kHz low tier with limited naturalness; medium is 22.05 kHz and its subjective quality may vary. Medium's first warm-up requires network access for the tokenizer. Without Python, successful pip install, g2pW download, or warm-up, no model is added.
- One-click setup requires network access and mirrors/pip sources may fail. Integrity is enforced with pinned size and SHA-256 checks; failed verification prevents installation.
- Voice and refine panels rely on DSH layout variables and session APIs; re-test after DSH upgrades.
- TTS is synthesized sentence by sentence (up to 320 characters per request); it is not streaming audio or full-duplex speech.

## Verification status

- Plugin `0.10.1`: Chinese/English UI dictionaries match (243 keys); four JS files pass syntax checks and JSON metadata validates. Dependencies, pinned values, and the installation layout were checked against the installers; the verified Python 3.14.2 medium environment records 44 distributions.
- Verified x_low and medium installers: download, SHA-256 verification, extraction/install, automatic model addition and selection. The user heard x_low test playback. Medium installed successfully with Python 3.14 and 3.11 environments; after the Windows stdin fix (`-X utf8`), mixed Chinese/English test phrases all synthesized correctly.
- Verified in the real DSH window: automatic listening on open, 5-second silence submit, final-explanation catch-up reading, manager opening during a reply, automatic selection after install, and test playback triggered without UI error.
- Pending user confirmation: whether medium quality is satisfactory, and the full multi-turn experience of final-explanation catch-up reading and continuing to read after steering.
