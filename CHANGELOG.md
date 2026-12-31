# Changelog

A concise history of user-visible changes. Detailed per-version test logs were removed from the documentation; the current verification summary lives in the READMEs.

## 0.10.1

- Published the plugin to npm as `dsh-idea-refiner` (unscoped). Removed the private flag, added public publish configuration and npm keywords, and updated the bundle patch and client module id to the new package name.
- Added npm installation instructions to the READMEs and added the `dsh-plugin` GitHub topic.

## 0.10.0

- Refine no longer ships with a product-specific default endpoint or model. First use opens Model settings and asks users to configure their own OpenAI-compatible service.
- Added one-click setup for the higher-quality Piper Huayan medium Chinese voice (Windows, about 596 MB installed).
- Documented runtime dependencies and external assets in `docs/DEPENDENCIES.md` / `docs/DEPENDENCIES.en.md`, and added `requirements-medium.txt` as the full pip snapshot of the verified Windows + Python 3.14.2 medium environment (not read by the installer).
- Requires an existing local Python 3.9–3.14 with venv/pip; the installer creates an isolated environment, installs `piper-tts[zh]==1.9.3`, downloads and verifies g2pW and voice files, and warms up synthesis before adding and selecting the model.
- Fixed medium synthesis on Windows by running Python with `-X utf8` for UTF-8 stdin.
- Keeps x_low installed and selectable; medium is preferred when both are installed.
- Added a second auto-install card, integrity checks, and license notices.

## 0.9.0–0.9.1

- Added one-click download and automatic model setup for Piper Huayan x_low (standalone Windows runtime + compact voice, about 43 MB, no Python).
- Removed external recommendation links from the model manager.
- Added `stdin` support to local command models for Piper-style CLIs.
- Fixed the “Preparing local voice model…” status for command providers and improved download fallback/timeout behavior.

## 0.8.3

- Changed continuous listening to submit after about **5 seconds of silence** (previously 0.7 s), raised the per-utterance limit to about 60 seconds, and extended the echo guard window to about 8 seconds.

## 0.8.2

- Allowed opening the local TTS model manager while a reply is running; doing so pauses listening and reading, and closing it restores listening.

## 0.8.1

- Fixed missing final explanation text at the end of a turn: final `assistant/message` text is compared with already-spoken text and missing parts are appended without duplication.

## 0.8.0

- Removed the wake-word requirement. Opening voice chat starts listening; every recognized utterance is submitted or steers the running turn.
- Added an echo guard for likely self-echo of assistant speech.
- Made a leading “小助手” optional and stripped for compatibility while preserving it mid-sentence.

## 0.7.0–0.7.2

- Added experimental hands-free wake mode, stop phrases, follow-up listening, and mid-turn `steer` via voice before wake mode was later removed.
- Opening voice chat started listening automatically; pause/resume controls and manager close behavior were fixed.

## 0.6.0

- Removed the bundled Spark-TTS, worker, and hardcoded voices. TTS models are now user-added only.
- Added local TTS model management, lightweight TTS/LLM suggestions, loopback-only OpenAI-compatible TTS, local command TTS, and panel alignment with the composer.

## 0.5.0

- Historical: added optional Spark-TTS neural voice support; superseded by 0.6.0.

## 0.4.0

- Experimental local voice chat prototype: record, transcribe locally, send to the current session, read replies sentence by sentence, and interrupt.

## 0.3.1

- Tightened prompt output: concise Goal / Requirements / Output sections, optional Pending questions only, less repetition.

## 0.1.0–0.3.0

- Initial local idea-refiner plugin: prompt optimization, follow-up questions, editable preview, explicit confirmation before sending.
