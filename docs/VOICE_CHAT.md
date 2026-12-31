# 语音对话与本地 TTS

> 状态：实验功能，适配 DSH `0.4.0-rc.2`，当前插件版本 `0.10.0`。语音识别复用本机 SenseVoice，朗读默认使用系统声音或用户添加/一键配置的本地 TTS；不是全双工实时语音模型。

[English version](VOICE_CHAT.en.md) · [返回 README](../README.md)

## 前置条件

- DSH 官方实验性 **语音输入** 插件已启用，并在其中选择 `location: "host-local"` 的识别器（SenseVoiceSmall INT8）。语音面板不会把录音发送到云端识别；没有本机识别器时会直接报错。
- DSH 当前会话支持消息发送与 `steer`。不支持 `steer` 时会退化为“取消当前回答后发送新指令”。
- 使用一键 TTS 时仅支持 **Windows**：x_low 无需 Python；medium 需要本机已有 Python 3.9–3.14（含 venv/pip）和网络。完整依赖、校验值与手动复现步骤见 [依赖与运行时说明](DEPENDENCIES.md)。

## 使用语音对话

1. 点击输入栏旁的 **🎙 语音对话**。面板打开后自动开始监听，不需要点“开始说话”，也不需要唤醒词。
2. 直接说话。连续安静约 **5 秒**后，本机识别结果会自动提交；单段语音最长约 **60 秒**。如果说话中停一两秒思考，不会被提前发送。
3. 助手仍在运行或朗读时，再次开口说新指令：插件会优先通过 `session.prompt(text, 'steer')` 把新指令插入当前回合，不默认取消当前工作；若会话不接受 `steer`，则取消当前回合、等待空闲后作为新消息发送。
4. 停止口令（“停一下”“停下”“停”“停止”“暂停”“别说了”“不要说了”“别做了”“不要做了”“停止朗读”“先停一下”“取消”“算了”）会取消当前回答/工作。若同一句里在停止口令和标点后还有后续内容（例如“停一下，换个方案”），取消后再发送后半句。
5. 点击 **暂停监听** 或关闭面板会释放麦克风；再次打开面板恢复自动监听。回答中进行手动配置也可打开“管理本地语音模型…”（会暂停监听和当前朗读，关闭后恢复）。

### 行为说明

- 面板打开即自动监听，无需点开始或发送。手动暂停监听后回退为按钮式手动说话。
- 每个 VAD 检测到的语音片段（约 0.3 秒以上、连续安静约 5 秒结束、最长约 60 秒）都会送到本机 SenseVoice；识别出的内容会直接发给当前对话模型。**没有唤醒词确认**，环境声或误识别也可能成为指令；关闭面板或暂停监听可停止。
- 说话时出现约 1–2 秒思考停顿仍属于同一段语音；只有连续安静约 5 秒才提交。
- 句子开头的“小助手”会被兼容剥离，但不再需要它才能说话；出现在句中时作为普通文字保留。
- 只朗读可见回答文本，不朗读思考、工具参数或代码块内容。回答结束时，插件会把 `assistant/message` 中的最终文字与已读/待读文本核对，补入未进入流式片段的最终说明，不重复已读内容。
- 面板请求浏览器的回声消除、降噪和自动增益。此外，在朗读进行中或结束后约 8 秒内，会忽略至少 6 个规范化字符、且与最近朗读内容完全重复的转写，防止助手自问自答。短口令（例如“停一下”“换个方案”）不会被这项过滤拦截。
- 回声过滤是启发式，无法覆盖所有扬声器/麦克风环境；建议戴耳机。使用 `steer` 时不会重放朗读暂停期间已跳过的旧内容。
- 监听/识别/说话状态显示在面板；录音与朗读文字只在本机处理，识别文字交给当前 DSH 对话模型。

## 本地 TTS 模型

插件不预装任何 TTS 模型。可在“管理本地语音模型…”中：

- 一键下载 **Piper Huayan x_low**（约 43 MB）或 **Piper Huayan medium**（安装约 600 MB）；
- 手动添加本机 OpenAI 兼容 `/audio/speech` 服务；
- 手动添加本机命令/脚本，把 WAV 写到 `{output}`，并可选勾选“把朗读文字写入标准输入（stdin）”；
- 没有可用模型时使用系统朗读声音（Windows 上通常是 Microsoft Huihui）。可点 **试听朗读** 比较。

模型配置（含可选 API Key）保存在当前浏览器 `localStorage`，最多 20 个；删除模型条目不会删除已下载文件。`.dsh/idea-refiner/tts/piper` 与 `.../piper-medium` 需要手动删除才能释放空间。

### 一键 Piper Huayan x_low（Windows，约 43 MB）

- 点击“轻量中文语音”卡片中的 **一键下载并自动配置**。下载并校验：
  - `rhasspy/piper` `2023.11.14-2` 独立 Windows 运行程序（约 22.5 MB，MIT）；
  - `rhasspy/piper-voices` 的 `zh_CN-huayan-x_low` 语音与配置（约 20.6 MB，16 kHz，x_low 低档）。
- 安装器按固定大小与 SHA-256 校验，解压 ZIP 后自动添加并选中 **Piper 中文语音（Huayan x_low）**，无需手填路径。安装目录：`~/.dsh/idea-refiner/tts/piper`。
- 运行无需 Python。界面显示下载百分比、已下载大小和失败原因，可重试。
- 下载源：优先公共 GitHub 加速镜像，回退到官方 Release；环境变量 `IDEA_REFINER_PIPER_RUNTIME_URL` 可覆盖运行程序地址。模型优先使用 `HF_ENDPOINT`，再尝试 `hf-mirror.com`、Hugging Face 官方站。
- 该语音仓库标注 MIT，但模型卡注明训练数据集许可 Unknown；tokens 缺失时 Piper 会在 stderr 给出警告。**音质是本次选型中最低的一档**，用户反馈自然度一般；如需更好音质请选 medium。

### 一键 Piper Huayan medium（Windows，安装约 600 MB）

- 需要本机已有 **Python 3.9–3.14** 与 `venv`/`pip`；可用环境变量 `IDEA_REFINER_PYTHON` 指定解释器。当前未随插件分发 Python。
- 安装目录：`~/.dsh/idea-refiner/tts/piper-medium`。安装器会：
  1. 创建隔离虚拟环境，并用 pip 安装 `piper-tts[zh]==1.9.3`（由 pip 解析 onnxruntime、g2pW、transformers 等依赖；不安装 PyTorch；venv 安装后约 373 MB）；依赖说明和完整包快照见 [依赖与运行时说明](DEPENDENCIES.md) 与 [requirements-medium.txt](../requirements-medium.txt)。
  2. 下载并校验 `zh_CN-huayan-medium.onnx`（63,221,984 字节，22.05 kHz）、`.onnx.json` 与 g2pW 资源 `g2pw.tar.gz`（112,991,734 字节）；
  3. 用 Windows `tar.exe` 把 g2pW 解压到 `g2pW/`，核对 `g2pw.onnx` 大小（159,287,362 字节）；
  4. 用“你好。”做一次预热合成；首次会下载并缓存 `bert-base-chinese` 分词器；
  5. 预热成功后才添加并选中 **Piper 中文语音（Huayan medium）**。
- 运行命令为 `venv\Scripts\python.exe -X utf8 -m piper_tts -m <model> -c <config> -f {output} --extra-models-dir <base> --sentence-silence 0.05`，文字经 stdin 以 UTF-8 输入。`-X utf8` 是 Windows 中文 stdin 所必需的，避免本地代码页导致词法器异常。
- 界面阶段：准备 Python 环境 → 安装新版 Piper 与拼音依赖 → 下载语音资源（显示百分比/大小）→ 解压并预热合成。失败会显示原因，可重试；不会删除已有的 x_low。
- 与 x_low 一样使用固定的文件大小和 SHA-256 校验，下载源依次使用 `HF_ENDPOINT`、hf-mirror、Hugging Face 官方站；每个源最长 8 分钟总超时、连续 45 秒无数据自动切换。
- 许可证：新版 Piper（piper1-gpl 1.9.3）为 **GPL-3.0**；g2pW 为 Apache-2.0（ONNX 推理路径源自其代码）；g2pw 权重与数据资源来自 `rhasspy/piper-checkpoints`（标注 MIT）；`rhasspy/piper-voices` 标注 MIT，但 Huayan 模型卡注明训练数据许可 Unknown。来源、校验值和许可说明见安装目录 `NOTICE.md`。

### 推荐的其他轻量 TTS

这些仅作说明，当前**不会**自动下载或打开外部网页；需自行准备 Python/服务环境：

- Kokoro-82M：权重约 326 MB，另需约 28 MB 声音包；OpenAI 兼容服务接入最方便；中文需 `v1.1-zh` 权重与服务。
- Kitten TTS Nano：15M 参数，int8 约 25 MB，主要面向英文。
- Piper 其他声音：medium 约 63 MB、高音质约 114 MB；需要与模型兼容的新版 Piper 与语音许可证核对。

管理窗口的“其他轻量朗读模型”只显示说明文字，不再放外部链接。

### 手动接入本地 TTS

**本机 OpenAI 兼容服务**：填显示名称、服务地址（仅 `localhost`/`127.0.0.1`/`[::1]`，支持自定义端口）、模型名、声音 ID、可选 Bearer API Key、语速、超时。Host 会调用 `/audio/speech` 并返回音频；不转发到非回环地址。

**本机命令 / 脚本**：填程序路径与每行一个参数，可用 `{text}`、`{voice}`、`{output}` 占位符，程序把 WAV 写到 `{output}`；可勾选把朗读文字写入 stdin。程序直接启动，不经过 shell。只添加你信任的程序。

## 已知限制

- 连续监听在静音约 5 秒后自动发送，无唤醒词确认；环境声、扬声器声或误识别可能被发送。可在面板中暂停或关闭。
- 语音打断要等一句话说完、经过 VAD 静音判定和本机 ASR 后才生效；不是瞬时打断。说话中间的长停顿（超过约 5 秒）会被视为句末。
- `steer` 成功时当前回合继续，不补读暂停期间已跳过的旧文本；失败时会取消当前回合再发送新指令。
- x_low 使用 16 kHz 低档音色，音质有限；medium 输出 22.05 kHz，实际听感因人而异。medium 首次预热需要联网下载分词器；没有 Python、pip 安装失败、g2pW 下载失败或预热失败时不会添加模型。
- 一键安装依赖网络；镜像、pip 源或网络环境变化可能失败。文件按固定大小与 SHA-256 校验，失败不会安装。
- 语音面板与精确化面板依赖 DSH 布局变量和会话 API；DSH 升级后需要重新验证。
- TTS 按句合成，每句最多 320 字符；不是流式音频或全双工语音模型。

## 验证状态

- 插件 `0.10.0`：中英文界面键一致（243 个），四个 JS 文件语法与 JSON 检查通过；依赖、下载值与安装布局已对照安装器核对；medium 的 Python 3.14.2 验证环境已记录 44 个发行包。
- 已验证 x_low 和 medium 安装器的下载、SHA-256 校验、解压/安装、自动添加与选中；x_low 用户试听确认可听见；medium 用 Python 3.14 与 3.11 环境安装成功，修复 Windows stdin 编码问题（`-X utf8`）后中英文混排测试全部正常。
- 已在真实 DSH 窗口确认：打开面板自动监听、5 秒静音提交、最终说明补读、模型管理回答中可打开、安装后自动选中和试听触发。
- 待用户确认：medium 音质是否满意，以及多轮回答中最终说明补读、插话后续读的完整体验。
