# dsh-idea-refiner（本地构思整理器）

一个给 DeepSeek Harness（DSH）使用的插件：把口语化想法整理成简洁、精确、可编辑的提示词；附带完全本机的连续语音对话与两档 Piper 中文语音一键配置。

[npm](https://www.npmjs.com/package/dsh-idea-refiner) · [English](README.en.md) · [语音对话说明](docs/VOICE_CHAT.md) · [English voice guide](docs/VOICE_CHAT.en.md) · [变更摘要](CHANGELOG.md)

> 适配 DSH `0.4.0-rc.2`，当前版本 `0.10.1`。语音对话为实验功能。

## 功能

- **✨ 精确化**：调用 OpenAI 兼容的本机模型，把输入整理为“目标 / 要求 / 输出”；有必须由用户回答的关键问题时，先通过提问窗口确认，再生成可编辑的提示词。只有点击“确认并发送”才会进入会话。
- **⚙ 模型设置**：配置 API 地址、模型名、可选 API Key、llama.cpp 扩展参数、输出上限、超时和额外 JSON；支持获取模型列表和检查连接。可在里面选用轻量对话模型。
- **关键信息安全追问**：健康、过敏、病史、用药、孕产等关键信息缺失时，不用默认值代替；未回答的问题保留为“待确认”，可继续补充。
- **🎙 语音对话**：打开面板即自动监听，直接说话，连续安静约 5 秒后自动发送；不需要点“开始说话/说完了”，也不需要唤醒词。回答运行时再次开口可随时插话、改方向；说“停一下/取消”可打断。回答的最终说明会被核对补读。
- **🔊 本地中文语音**：不预装 TTS，但可一键配置 Piper Huayan x_low 或音质更高的 Huayan medium；也可手动添加本机 OpenAI 兼容 TTS 服务、本机命令或脚本。没有可用模型时使用系统声音。
- **🌐 中英文界面**，面板与 DSH 原生输入框同宽对齐。

## 界面预览

![精确化预览：直接编辑提示词并确认后才发送](docs/preview.png)

![生成前提问窗口：候选选项与自定义回答](docs/preview-questions.png)

![模型设置：本地模型地址、参数和轻量模型推荐](docs/preview-settings.png)

## 安装

### 从 npm 安装（推荐）

1. 在 DSH 的 **插件** 页点击 **添加插件**，在包名字段输入 `dsh-idea-refiner`；需要固定此版本时输入 `dsh-idea-refiner@0.10.1`。选择 npm 源并按提示安装、启用。
2. 也可以在 DSH 中使用 `plugin_manager` 的 `install_bundle`，将目标设为同一个包名。
3. 启用后，输入栏旁会出现 **⚙ 模型设置**、**✨ 精确化** 和 **🎙 语音对话**。

npm 包页面：<https://www.npmjs.com/package/dsh-idea-refiner>。

### 从本地目录安装

1. 获取本仓库（克隆或下载 ZIP 后解压）。
2. 在 DSH 的 **插件** 页点击 **添加插件** 并选择本地目录，选中解压后的 `dsh-idea-refiner` 文件夹；或使用 `plugin_manager` 的 `install_bundle` 指向该文件夹。
3. 启用后，输入栏旁会出现 **⚙ 模型设置**、**✨ 精确化** 和 **🎙 语音对话**。更新插件时替换本目录内容并重新加载插件/重启 DSH。

### 前置条件

- DSH `0.4.0-rc.2`（见 `package.json` 的 `engines.dsh`）。
- **精确化**：需要你自己配置一个 OpenAI 兼容的模型服务。首次使用时没有预设的 API 地址或模型名；点击“精确化”会自动打开 **⚙ 模型设置**，你可以选择预设（llama.cpp、Ollama、LM Studio、vLLM 等）或填写自己的地址，获取或填写模型后保存。
- **语音识别**：DSH 官方实验性 **语音输入** 插件，并在其中配置本机识别器（SenseVoiceSmall INT8）。语音面板的录音只使用 `location: "host-local"` 的识别器，不会回退到云端识别；首次使用请按官方语音输入插件详情页下载识别模型。
- **TTS**：插件不预装任何 TTS。可先用系统朗读，或在 **管理本地语音模型…** 里一键配置 Piper / 手动添加模型。一键配置目前仅支持 Windows。
- **依赖清单**：插件本身没有 npm 依赖；DSH、语音输入、精确化、Python 包、外部模型/资源的版本、校验值、来源和手动复现步骤见 [依赖与运行时说明](docs/DEPENDENCIES.md)。medium 验证环境的完整 PyPI 包快照见 [requirements-medium.txt](requirements-medium.txt)。

## 使用

### 精确化

1. 在输入框里输入或说出想法。
2. 点击 **✨ 精确化**。如果模型发现缺少关键信息，会在提问窗口给出最多 3 个问题；选择候选或自行填写后提交。
3. 如果生成后仍有重要“待确认”项，可继续补充；最多自动追问两轮。
4. 检查最终提示词，可直接编辑；然后选择 **确认并发送** 或 **仅填入输入框**。未确认的内容不会发送。

提问、回答和预览只保存在当前插件页面内存中；输入框在整理期间被修改时，旧预览会被阻止发送，需要重新整理。

### 模型设置

点击 **⚙** 配置 OpenAI 兼容服务。设置保存在浏览器 `localStorage`（键 `idea-refiner-model-settings-v1`），不会改写 DSH 配置。

- 地址支持 `http://host:port/v1`，也可粘贴完整的 `/chat/completions` 或 `/models` 地址自动修剪；只接受 `http(s)`，不能带用户名、密码、查询参数或片段。
- API Key 只支持 `Authorization: Bearer`；本地服务通常不需要。它保存在本机 `localStorage` 的明文中，并会发给 DSH Host 和配置的模型服务。
- 默认开启 llama.cpp/Qwen 扩展参数：`top_k: 20`、`repeat_penalty: 1.05`、`reasoning_effort: "off"`；不兼容时可关闭。
- **获取模型列表 / 测试连接** 只检查 `GET /models`，不会生成文本或自动保存。
- **轻量对话模型推荐**（仅提示，不自动下载）：Qwen3-4B-Instruct-2507（Q4_K_M 约 2.5 GB）、Qwen2.5-3B-Instruct（约 2 GB）、Qwen3-1.7B（约 1.3 GB，稳定性较弱）。需先在本地服务中加载；模型越小，越可能漏问关键问题或无法按 JSON 提问格式输出。

### 语音对话

完整说明见 [语音对话说明](docs/VOICE_CHAT.md)。

- 打开 **🎙 语音对话** 即自动监听：直接说话，连续安静约 5 秒后自动提交；单段最长约 60 秒。可以手动 **暂停监听** 或关闭面板。
- 助手仍在运行或朗读时，直接开口说新指令会优先通过 DSH 的 `steer` 插入当前回合，不默认取消；若当前会话不支持 `steer`，会退化为取消后发送新指令。
- 停止口令（停一下、取消、别做了等）会取消当前回答；同一句里后续还有指令时会继续发送。句首的“小助手”会被兼容剥离，但不再需要唤醒词。
- 只朗读可见回答文本，不读思考、工具参数或代码块。每轮结束时会把最终 `assistant/message` 与已读文字核对，补读漏掉的最终说明。
- 面板会请求回声消除，并在朗读期间及结束后约 8 秒忽略长度至少 6 个字符、与最近朗读文字完全重复的转写；短口令不受此过滤。该防护是启发式，建议戴耳机。
- 依赖 DSH 官方本机 SenseVoice（`host-local`），不调用云端识别；只有用户说出的指令会发给当前 DSH 对话模型，该模型本身可能是云端模型。

#### 本地 TTS 选项

- **一键 Piper Huayan x_low（约 43 MB，Windows）**：下载旧版独立 Piper 程序与 16 kHz 中文语音，自动校验、解压、添加并选中；不需要 Python。音质为低档，自然度有限。
- **一键 Piper Huayan medium（安装约 600 MB，Windows）**：需要本机已有 Python 3.9–3.14（含 venv/pip），自动创建隔离环境、安装 `piper-tts[zh]==1.9.3`、下载并校验 g2pW 与 medium 语音、预热合成；成功后自动添加并选中。安装后约 596 MB，不含 PyTorch；需要网络。Python 依赖、非 pip 资源和手动安装方法见 [依赖与运行时说明](docs/DEPENDENCIES.md)。实际听感请自行试听判断。
- **手动添加**：本机 OpenAI 兼容 `/audio/speech` 服务（仅回环地址），或本机命令/脚本（写 WAV 到 `{output}`，可选把文字写入 stdin）。详见 [语音对话说明](docs/VOICE_CHAT.md)。
- 一键安装目录为 `~/.dsh/idea-refiner/tts/piper` 与 `~/.dsh/idea-refiner/tts/piper-medium`。删除模型列表条目不会删除已下载文件。

## 隐私与安全

- 精确化只访问你在模型设置中配置的地址；如果填写的是远程地址，输入、提问和回答会发到该地址。
- 模型设置、TTS 配置和选择保存在当前浏览器的 `localStorage`；API Key 为明文，清除站点数据会丢失。
- 语音面板录音只由本机语音识别服务转写；识别文字、问题回答会发给当前 DSH 对话模型。
- 本机命令 TTS 会以 DSH Host 账号执行程序，不经过 shell；只添加你信任的命令。手动 TTS 服务仅允许回环地址。
- 一键 Piper 安装会下载并执行第三方程序/模型。每个文件按源码中固定的 SHA-256 校验，但请自行确认许可证与模型来源；具体许可见安装目录的 `NOTICE.md`。

## 已知限制

- 精确化的提问与精简质量依赖所选模型；小模型可能漏问或格式不稳定。本插件不替代医生、律师等专业意见。
- 未在真实 Ollama、LM Studio、vLLM 实例上逐一验证；通用兼容路径用本地模拟服务验证。Host 错误提示主要为中文。
- 语音连续监听会在约 5 秒静音后**自动发送**，没有唤醒词确认；环境声、扬声器声音或误识别也可能成为指令。可在面板中暂停监听或关闭面板。
- 语音打断要等一段话结束、经过 VAD 和本机 ASR 后才生效；`steer` 不被支持时会取消当前回答再发送。`steer` 期间尚未朗读的旧文本不会补读。
- 一键 TTS 仅支持 Windows，需要网络；medium 还依赖本机 Python 和 pip。x_low 音质一般，medium 的实际听感与“每轮最终答复完整朗读”仍建议用户实测确认。
- 许可证：x_low 的旧版 Piper 运行程序为 MIT；medium 的新版 Piper（piper1-gpl 1.9.3）为 GPL-3.0，g2pW 为 Apache-2.0；`rhasspy/piper-voices` 标注 MIT，但 Huayan 模型卡注明训练数据许可 Unknown。Kokoro、Kitten 等推荐模型需自行安装，未自动集成测试。
- 朗读按句合成（单句最多 320 字符），不是流式音频或全双工语音模型。语音面板与精确化面板依赖 DSH 的布局变量和会话 API，DSH 升级后可能需要适配。

## 开发与验证状态

- 版本 `0.10.1`；JavaScript 语法与元数据检查通过；中英文界面字典 243 个键一致。
- 已在 DSH `0.4.0-rc.2`、Windows 上验证：打开语音面板自动监听、5 秒静音提交、回答最终说明补读、Piper x_low 与 medium 的下载/校验/安装、安装后自动添加并选中、medium 的 UTF-8 中文 stdin 修复与试听触发。
- 用户反馈 x_low 音质一般；medium 主观听感及完整“每轮最终答复朗读/插话后续读”仍待继续确认。
- 简短版本历史见 [CHANGELOG.md](CHANGELOG.md)。

## 文件

- `index.js`：DSH Host 路由（精确化、模型列表、语音转写、TTS、一键 Piper 安装）。
- `client.js`：客户端 UI（提问/预览、模型设置、语音对话、本地模型管理）。
- `piper-installer.js`：Piper x_low 一键安装器（下载、校验、ZIP 解压）。
- `piper-medium-installer.js`：Piper medium 一键安装器（Python 环境、pip、g2pW、预热）。
- `requirements-medium.txt`：medium 在 Windows + Python 3.14.2 下验证过的完整 pip 包快照（不是安装器的输入）。
- `locale/`、`icon.svg`、`cordis.patch.yml`，以及 `docs/` 中的截图、[语音对话说明](docs/VOICE_CHAT.md)、[依赖与运行时说明](docs/DEPENDENCIES.md) 和英文版文档。
- 第三方模型、Python 环境和 TTS 可执行文件不在本仓库内，按需下载到用户目录。

## 许可证

本仓库源码采用 [Apache License 2.0](LICENSE)。通过一键安装或手动接入的第三方组件（Piper、piper1-gpl、g2pW、语音模型及 Python 包）分别遵循其自身许可证；安装器会把相关来源与许可说明写入对应安装目录的 `NOTICE.md`。
