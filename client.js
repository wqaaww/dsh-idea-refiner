window.__ModuleLoader__.load({
  id: '@local/dsh-idea-refiner',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'idea-refiner'

    const zh = {
      'button.run': '精确化',
      'button.busy': '整理中…',
      'button.waiting': '等待补充…',
      'trigger.title': '用当前配置的模型把当前想法整理成精确提示词',
      'trigger.title.open': '整理面板已打开，请在面板中操作',
      'trigger.title.optimizing': '正在用模型整理，请稍候…',
      'trigger.title.finalizing': '正在根据补充生成提示词，请稍候…',
      'trigger.title.asking': '请在提问窗口中回答关键问题',
      'trigger.title.busyComposer': '当前输入框正在处理上一条消息，请稍后再试',
      'panel.title': '本地构思整理器',
      'panel.badge': 'OpenAI 兼容接口',
      'panel.close': '关闭',
      'panel.optimizing': '正在调用模型服务整理你的想法…',
      'panel.finalizing': '正在根据你的补充生成提示词…',
      'panel.cancel': '取消整理',
      'panel.readyHint':
        '检查并编辑下面的精确提示词。只有点击“确认并发送”后，内容才会作为你的消息交给 DeepSeek。',
      'panel.editorLabel': '精确提示词',
      'panel.send': '确认并发送',
      'panel.fill': '仅填入输入框',
      'panel.retry': '重新整理',
      'panel.retryFinalize': '重试生成',
      'panel.discard': '丢弃',
      'panel.showRaw': '查看原始想法',
      'panel.rawLabel': '原始想法',
      'panel.draftChanged':
        '输入框内容在整理期间或之后发生了变化。这个预览基于较早的输入，为避免覆盖你的最新内容，已禁用“确认并发送”和“仅填入输入框”。请点击“重新整理”按最新输入重新整理。',
      'panel.readyAnnounce':
        '整理完成。请检查精确提示词，再选择确认并发送或仅填入输入框。',
      'panel.emptyEditor': '精确提示词为空，请输入内容后再发送或填入。',
      'panel.pendingRemain':
        '仍有未确认的关键问题，已保留在“待确认”小节。你可以直接编辑，或继续补充这些待确认项；之前已填写的回答会保留。',
      'panel.continuePending': '继续补充待确认项',
      'panel.backToPreview': '返回原预览',
      'panel.retryHint': '按输入框当前内容重新整理，会替换上面的预览编辑',
      'panel.retryFinalizeHint': '使用刚才的回答重试生成提示词',
      'panel.busyComposer': '当前输入框正在处理上一条消息，请等待处理完成后再操作。',
      'question.title': '补充关键信息',
      'question.badge': '生成前确认',
      'question.hint':
        '这些问题用于补全会影响结果的关键信息，尤其是健康、安全等限制。选择答案或自己填写；未填写的关键项会保留为“待确认”，不会被自动假定。提交后模型会自动生成提示词，仍先给你预览，不会自动发送。',
      'question.answerLabel': '你的回答',
      'question.custom': '其他，自己填写',
      'question.customPlaceholder': '请填写你的答案',
      'question.submit': '提交并生成提示词',
      'question.skip': '清空填写并直接生成',
      'question.skipHint': '清空本轮已填写内容，再用未回答状态生成；未回答的问题会保留为“待确认”。',
      'question.close': '关闭提问',
      'settings.open': '模型设置',
      'settings.close': '收起模型设置',
      'settings.title': '模型设置',
      'settings.baseUrl': 'API 地址',
      'settings.baseUrlHint':
        '填写 OpenAI 兼容接口的基础地址，通常以 /v1 结尾；Ollama 用 http://127.0.0.1:11434/v1。',
      'settings.setupHint':
        '尚未配置模型服务。请填写你自己的 OpenAI 兼容 API 地址并选择模型（可使用上方预设或“获取模型列表”），保存设置后再使用“精确化”。',
      'settings.presets': '填入常用地址：',
      'settings.presetLlama': 'llama.cpp :8081',
      'settings.presetOllama': 'Ollama :11434',
      'settings.presetLmStudio': 'LM Studio :1234',
      'settings.presetVllm': 'vLLM :8000',
      'settings.model': '模型名称',
      'settings.modelHint': '必须是该服务实际提供的模型 ID；可先点“获取模型列表”。精确化只做文本整理，不一定要用最大的模型，下方有轻量模型推荐。',
      'settings.modelList': '服务返回的模型',
      'settings.modelPick': '从发现的模型中选择…',
      'settings.apiKey': 'API Key（可选）',
      'settings.apiKeyHint': '本地服务通常不需要；保存在本机浏览器 localStorage，并随请求发送给该模型服务。',
      'settings.llamaExtras': '发送 llama.cpp / Qwen 扩展参数',
      'settings.llamaExtrasHint': '包含 top_k、repeat_penalty、reasoning_effort=off。其它服务报参数错误时请关闭。',
      'settings.maxInputChars': '最大输入字数',
      'settings.maxOutputTokens': '最大输出 tokens',
      'settings.timeoutSec': '超时（秒）',
      'settings.extraJson': '额外请求参数（JSON，可选）',
      'settings.extraJsonHint':
        '例如 {"chat_template_kwargs":{"enable_thinking":false}}。可覆盖采样字段，但不能包含 model、messages、stream。',
      'settings.probe': '获取模型列表 / 测试连接',
      'settings.probing': '正在连接…',
      'settings.lightModelsTitle': '轻量模型推荐（需自行准备）',
      'settings.lightModelsNote':
        '精确化主要做文本整理与关键信息提问，4B 级小模型通常够用，速度更快、占用更少。先在 llama.cpp、Ollama 等本机服务中加载模型，再点上面的“获取模型列表 / 测试连接”选择；插件不下载、不内置模型，也没有逐一验证这些模型遵循提问格式的稳定性。',
      'settings.lightQwen4b':
        '4B；Q4_K_M GGUF 约 2.5 GB。首选：中文和指令跟随较稳，适合要严格输出 JSON 提问与 Markdown 格式的精确化。许可证 Apache-2.0。',
      'settings.lightQwen25_3b':
        '3B；Q4_K_M GGUF 约 2 GB。更小、更成熟；复杂输入下遵循 JSON / 待确认格式的稳定性可能略逊于 4B。许可证 Apache-2.0。',
      'settings.lightQwen17b':
        '1.7B；Q4_K_M GGUF 约 1.3 GB。资源很紧时可试；更可能漏问关键问题或输出非 JSON，插件会回退普通预览，建议自己多试几轮。许可证 Apache-2.0。',
      'settings.save': '保存设置',
      'settings.reset': '恢复默认值',
      'settings.cancel': '取消',
      'settings.unsaved': '未保存',
      'settings.unsavedHint': '当前修改尚未保存；点击“保存设置”后才会生效。',
      'settings.probeOk': '连接成功，服务返回的模型数量：',
      'settings.probeNoList': '连接成功，但服务没有返回模型列表；可手动填写模型名称后直接试一次“精确化”。',
      'settings.probeNoModel': '连接成功，但当前填写的模型不在返回列表里；请从下方选择或检查模型名称。',
      'settings.probeFailed': '连接失败。',
      'settings.remoteWarning': '这个地址不在本机或常见局域网网段内；点“精确化”时，你的输入会发送到该地址。请确认这是你信任的模型服务。',
      'settings.errorBaseUrl': '请填写有效的 http(s) API 基础地址。',
      'settings.errorModel': '请填写有效的模型名称（最多 200 字符）。',
      'settings.errorNumber': '请填写有效数字：最大输入 500–20000 字、最大输出 16–8192 tokens、超时 5–600 秒。',
      'settings.errorExtra': '额外请求参数必须为空或一个 JSON 对象；不能包含 model、messages、stream。',
      'settings.errorStorage': '设置无法保存到本机浏览器存储；请检查浏览器是否禁用了 localStorage。',
      'error.empty': '请先在输入框中说出或输入你的想法，再点“精确化”。',
      'error.host': '整理服务返回了未知错误。',
      'error.emptyResult': '模型服务没有返回可用的整理结果，请重试。',
      'error.network':
        '无法连接 DSH 插件服务。请确认“本地构思整理器”已安装并启用，然后重试。',
      'error.aborted': '整理已取消。',
      'voice.trigger': '语音对话',
      'voice.trigger.open': '语音对话面板已打开，点击关闭',
      'voice.trigger.title': '实验性语音对话：打开后直接说话，回答自动朗读，可随时插话或打断',
      'voice.panelTitle': '语音对话',
      'voice.badge': '实验',
      'voice.close': '关闭语音对话',
      'voice.hint':
        '点一下开始说话，说完再点一次；识别后的文字会直接发到当前对话，回答会按句朗读，可随时打断。',
      'voice.recordingHint': '正在录音。说完后点“说完了，发送”；说错了可以取消。',
      'voice.ready': '准备好了，点击开始说话。',
      'voice.starting': '正在打开麦克风…',
      'voice.recording': '正在听你说…',
      'voice.transcribing': '正在本机识别…',
      'voice.sending': '正在发送到当前对话…',
      'voice.waiting': '已发送，正在等待回答…',
      'voice.working': '助手正在处理…',
      'voice.speaking': '正在朗读回答…',
      'voice.start': '开始说话',
      'voice.stop': '说完了，发送',
      'voice.testVoice': '试听朗读',
      'voice.testPhrase': '你好，这是本机语音朗读测试。',
      'voice.cancelRecording': '取消录音',
      'voice.sendRecognized': '发送这句话',
      'voice.cancelSend': '取消发送',
      'voice.interrupt': '打断',
      'voice.interruptAndSend': '打断并发送',
      'voice.assistantBusy': '当前回答还在进行中',
      'voice.transcriptLabel': '你说',
      'voice.answerLabel': '朗读字幕',
      'voice.noAnswer': '回答会显示在这里。',
      'voice.voiceLabel': '朗读声音',
      'voice.optionSystem': '系统语音（备用）',
      'voice.customGroup': '本地模型（你添加的）',
      'voice.manageModels': '管理本地语音模型…',
      'voice.closeModels': '关闭本地 TTS 模型管理',
      'voice.modelsTitle': '本地 TTS 模型',
      'voice.modelsHint':
        '接入本机运行或可启动的 TTS 模型。插件不内置、不下载任何 TTS 模型；模型文件、运行环境和依赖需要你自己准备好；朗读文字只发到本机服务或本机命令，不会发送到云端。',
      'voice.modelsListTitle': '已添加的模型',
      'voice.modelsEmpty': '还没有添加自定义模型。',
      'voice.noModelsHint':
        '还没有本地 TTS 模型；点“管理本地语音模型…”添加，或先用系统朗读。',
      'voice.recommendTitle': '其他轻量朗读模型（仅说明，需自行安装）',
      'voice.recommendNote':
        '下方仅作选型说明，点击名称不会打开网站；除 Piper 中文语音可在上方一键下载外，Kokoro 与 Kitten 仍需自行准备 Python 或服务环境，插件不会自动安装它们。',
      'voice.recommendKokoro':
        '82M 参数，权重约 326 MB（另需约 28 MB 声音包）；轻量、速度快，社区提供 OpenAI 兼容服务（Kokoro-FastAPI）。中文请选用支持中文的 v1.1-zh 权重与服务。模型与封装通常为 Apache-2.0。',
      'voice.recommendPiper':
        '本地 VITS 朗读模型。上方一键下载使用兼容旧版独立程序的 huayan x_low（约 21 MB，16 kHz，无 Python 依赖）；medium 约 63 MB，需要自行准备新版 Piper 与 Python。旧版独立程序为 MIT，新版 piper1-gpl 为 GPL-3.0；语音权重与训练数据许可证需逐个核对。',
      'voice.recommendKitten':
        'Kitten TTS Nano：15M 参数，int8 权重约 25 MB（非量化约 56 MB）；超轻量，主要面向英文朗读，适合配置较低的机器。Apache-2.0。',
      'voice.stdinLabel': '把朗读文字写入程序的标准输入（stdin，适合 Piper 等）',
      'voice.piperAutoTitle': '轻量中文语音（Piper Huayan x_low）',
      'voice.piperAutoNote':
        '下载 Windows 独立程序和 Huayan x_low 中文语音（约 43 MB），无需 Python；x_low 是最轻的低档音色，自然度有限。完成后会自动添加为本地朗读模型并选中，不需要手填路径、模型名或参数。',
      'voice.piperAutoDownload': '一键下载并自动配置',
      'voice.piperAutoChecking': '正在检查已下载的语音…',
      'voice.piperAutoStarting': '正在开始下载…',
      'voice.piperAutoProgress': '正在下载并安装…',
      'voice.piperAutoExtracting': '正在校验并解压…',
      'voice.piperAutoInstalled': '已下载并自动配置',
      'voice.piperAutoSuccess':
        '已完成：已自动添加并选中这个中文语音。关闭窗口后可以试听或直接使用。',
      'voice.piperAutoError': '下载或安装失败：',
      'voice.piperAutoRetry': '重试下载',
      'voice.piperAutoLicense':
        '运行程序采用 MIT；语音仓库标注 MIT，模型卡注明训练数据许可未知。文件来自官方发布/语音库及其镜像，并经过哈希校验。',
      'voice.piperMediumTitle': '高音质中文语音（Piper Huayan medium）',
      'voice.piperMediumNote':
        '音质更高，但需要本机已有 Python 3.9–3.14。会创建独立 Python 环境，安装新版 Piper 1.9.3 与中文拼音依赖（约 370 MB），再下载语音和 g2pW 资源（约 176 MB）；总安装约 600 MB。完成后会自动添加为本地模型并选中，不需要手填路径或参数。',
      'voice.piperMediumDownload': '一键下载高音质语音（需要 Python）',
      'voice.piperMediumChecking': '正在检查高音质语音…',
      'voice.piperMediumPreparing': '正在准备 Python 环境…',
      'voice.piperMediumInstalling': '正在安装新版 Piper 与拼音依赖…（可能需要几分钟）',
      'voice.piperMediumProgress': '正在下载高音质语音资源…',
      'voice.piperMediumExtracting': '正在解压并预热合成…',
      'voice.piperMediumInstalled': '高音质语音已就绪',
      'voice.piperMediumSuccess':
        '已完成：已自动添加并选中高音质中文语音。关闭窗口后可以试听或直接使用。',
      'voice.piperMediumError': '高音质语音安装失败：',
      'voice.piperMediumRetry': '重试安装',
      'voice.piperMediumLicense':
        '新版 Piper 为 GPL-3.0；g2pW 为 Apache-2.0；语音仓库标注 MIT，模型卡注明训练数据许可未知。需要本机已有 Python 与 pip；只有预热合成成功才会添加模型。',
      'voice.addModel': '添加模型',
      'voice.editModel': '编辑',
      'voice.deleteModel': '删除',
      'voice.confirmDelete': '确认删除',
      'voice.cancelDelete': '不删了',
      'voice.formAddTitle': '添加本地 TTS 模型',
      'voice.formEditTitle': '编辑本地 TTS 模型',
      'voice.modelName': '显示名称',
      'voice.modelNameHint': '会显示在“朗读声音”列表里，例如：我的 Kokoro 朗读',
      'voice.modelKind': '接入方式',
      'voice.kindOpenai': '本机 OpenAI 兼容服务',
      'voice.kindCommand': '本机命令 / 脚本（高级）',
      'voice.baseUrl': '服务地址',
      'voice.baseUrlHint': '只允许本机回环地址，例如 http://127.0.0.1:8880/v1；插件会调用它的 /audio/speech 并返回音频。',
      'voice.modelId': '模型名（可留空）',
      'voice.voiceId': '声音 ID（voice 参数，可留空）',
      'voice.apiKey': 'API Key（可留空）',
      'voice.speed': '语速（0.5–2.0，可留空）',
      'voice.timeoutSec': '超时（秒）',
      'voice.program': '程序路径',
      'voice.programHint': '例如 C:\\Python311\\python.exe；参数直接传给程序，不经过命令行 shell。',
      'voice.args': '参数（每行一个）',
      'voice.argsHint': '可用占位符 {text}（要朗读的文字）、{voice}（声音 ID）、{output}（需要生成的 WAV 文件路径）。至少一个参数需包含 {output}。',
      'voice.cwd': '工作目录（可留空）',
      'voice.commandTimeoutHint': '超时范围 5–300 秒。',
      'voice.saveModel': '保存模型',
      'voice.cancelEdit': '取消编辑',
      'voice.openaiNote': '适配提供 OpenAI /audio/speech 接口的本地服务（如 Kokoro-FastAPI、LocalAI、openedai-speech），不需要修改服务。',
      'voice.commandNote': '需要自己准备一个本机脚本或程序：读取参数里的文字并输出 WAV。适合 GPT-SoVITS、CosyVoice、Fish Speech 等没有 OpenAI 兼容接口的模型。',
      'voice.customPreparing': '正在准备本地语音模型…',
      'voice.customReady': '本地 TTS 已就绪',
      'voice.customSynthesizing': '正在用本地语音模型合成…',
      'voice.errorLocalFallback': '本地语音模型暂时无法启动，已改用系统朗读声音。',
      'voice.errorLocalTts': '本地语音模型合成失败，已改用系统朗读声音。',
      'voice.errorModelMissing': '所选本地语音模型不存在，已用系统声音朗读。',
      'voice.wakeStart': '开始监听',
      'voice.wakeStop': '暂停监听',
      'voice.wakeStarting': '正在打开麦克风…',
      'voice.wakeListening': '正在听：直接说话，停顿约 5 秒后自动发送',
      'voice.wakeTranscribing': '正在本机识别…',
      'voice.wakeBargeInHint': '正在说话：直接开口可以插话或改方向',
      'voice.wakeHint':
        '打开语音对话会自动开始监听，直接说话即可，停顿约 5 秒后自动发送，不需要说唤醒词或点开始。回答时直接开口可以插话或改方向；说“停一下”可以取消当前回答。',
      'voice.wakeUnsupported': '当前环境无法开始监听：需要麦克风和 Web Audio。',
      'voice.errorName': '请填写显示名称（最多 60 个字符）。',
      'voice.errorBaseUrl': '请填写有效的本机 http(s) 服务地址。',
      'voice.errorLocalOnly': '只支持本机回环地址：127.0.0.1、localhost 或 [::1]。',
      'voice.errorProgram': '请填写程序路径（最多 1000 个字符）。',
      'voice.errorOutputRequired': '参数中至少需要一处 {output}，用来指定生成的 WAV 文件。',
      'voice.errorArgs': '命令参数每行一个，最多 24 项、总长度不超过 16000 个字符。',
      'voice.errorTimeout': '超时需为 5–300 秒的整数。',
      'voice.errorSpeed': '语速需为 0.5–2.0 的数字。',
      'voice.errorStorage': '无法保存到本机浏览器存储；请检查 localStorage 是否可用或已满。',
      'voice.errorTooManyModels': '最多添加 20 个本地 TTS 模型。',
      'voice.errorModelName': '请填写有效的模型名称（最多 200 个字符）。',
      'voice.errorVoiceId': '声音 ID 最多 200 个字符。',
      'voice.errorApiKey': 'API Key 最多 1000 个字符。',
      'voice.errorKind': '请选择接入方式。',
      'voice.errorCwd': '工作目录过长（最多 1000 个字符）。',
      'voice.stopReading': '停止朗读',
      'voice.audioNote': '只使用本机语音识别、本机 TTS 服务或本机命令；连续监听时麦克风持续在本机监听，每段语音都会送到本机 SenseVoice 识别，识别出的指令会发给当前对话模型。录音和朗读文字不会发送到云端。',
      'voice.recordingLimit': '最长约 60 秒。',
      'voice.errorMicDenied': '无法访问麦克风：权限被拒绝。请允许麦克风后重试。',
      'voice.errorMicMissing': '没有找到可用的麦克风，请连接后重试。',
      'voice.errorMicBusy': '麦克风无法启动，可能正被其他应用占用。',
      'voice.errorMicUnsupported': '当前环境不支持麦克风录音。',
      'voice.errorMic': '无法启动麦克风，请检查设备和权限后重试。',
      'voice.errorEmpty': '没有识别到清晰的语音，请再试一次。',
      'voice.errorTranscribe': '语音识别失败。',
      'voice.errorSend': '无法发送到当前对话。',
      'voice.errorBusy': '当前回答还在进行中。点“打断并发送”会先打断它，再把这句话发到当前对话。',
      'voice.errorNoSession': '当前没有可用的对话会话，无法发送语音消息。',
      'voice.ttsUnsupported': '当前环境不支持语音朗读；你仍可继续说话，回答会显示在屏幕上。',
      'voice.errorTtsVoice': '未找到可用的本机中文朗读声音；回答会显示在屏幕上。',
      'voice.errorTts': '朗读失败；回答会显示在屏幕上。',
      'voice.ttsLoading': '正在准备朗读声音…',
      'voice.ttsVoice': '朗读：',
      'voice.asrProvider': '识别：',
      'voice.providerUnknown': '本机语音识别',
      'voice.errorGeneric': '语音对话出错，请重试。',
    }

    const en = {
      'button.run': 'Refine',
      'button.busy': 'Refining…',
      'button.waiting': 'Waiting for answers…',
      'trigger.title': 'Turn the current draft into a precise prompt with the configured model',
      'trigger.title.open': 'The refiner panel is open; use its actions',
      'trigger.title.optimizing': 'Refining with the model, please wait…',
      'trigger.title.finalizing': 'Generating the prompt from your answers, please wait…',
      'trigger.title.asking': 'Answer the key questions in the dialog',
      'trigger.title.busyComposer': 'The composer is busy; try again after it finishes',
      'panel.title': 'Local idea refiner',
      'panel.badge': 'OpenAI-compatible',
      'panel.close': 'Close',
      'panel.optimizing': 'Organizing your thoughts with the model service…',
      'panel.finalizing': 'Generating the prompt from your answers…',
      'panel.cancel': 'Cancel',
      'panel.readyHint':
        'Review and edit the precise prompt below. Only when you choose Confirm and send does it become your message to DeepSeek.',
      'panel.editorLabel': 'Precise prompt',
      'panel.send': 'Confirm and send',
      'panel.fill': 'Fill only',
      'panel.retry': 'Refine again',
      'panel.retryFinalize': 'Retry generation',
      'panel.discard': 'Discard',
      'panel.showRaw': 'Show original thoughts',
      'panel.rawLabel': 'Original thoughts',
      'panel.draftChanged':
        'The composer changed while the preview was being prepared or after it appeared. This preview is based on an earlier draft, so Confirm and send and Fill only are disabled to avoid overwriting your latest text. Choose Refine again to refine the current draft.',
      'panel.readyAnnounce':
        'Refinement complete. Review the precise prompt, then choose Confirm and send or Fill only.',
      'panel.emptyEditor': 'The precise prompt is empty. Enter some text before sending or filling.',
      'panel.pendingRemain':
        'Some critical questions are still unconfirmed and remain under Pending confirmation. Edit the prompt directly, or continue answering these pending items; your previous answers are kept.',
      'panel.continuePending': 'Continue answering pending items',
      'panel.backToPreview': 'Back to previous preview',
      'panel.retryHint': 'Refine the current composer draft again; this replaces edits in the preview above.',
      'panel.retryFinalizeHint': 'Retry generating the prompt with the same answers.',
      'panel.busyComposer':
        'The composer is busy handling a message. Wait for it to finish before using these actions.',
      'question.title': 'A few quick questions',
      'question.badge': 'Before generating',
      'question.hint':
        'These questions fill critical gaps that could affect the result, especially health and safety constraints. Choose an answer or write your own; unanswered critical questions stay under Pending confirmation and are never silently assumed. After you submit, the model will generate the prompt automatically and still ask you to review it before sending.',
      'question.answerLabel': 'Your answer',
      'question.custom': 'Other (write your own)',
      'question.customPlaceholder': 'Type your answer',
      'question.submit': 'Submit and generate prompt',
      'question.skip': 'Clear answers and generate',
      'question.skipHint': 'Clear what you have entered in this round and generate with the questions unanswered; unanswered questions stay under Pending confirmation.',
      'question.close': 'Close questions',
      'settings.open': 'Model settings',
      'settings.close': 'Close model settings',
      'settings.title': 'Model settings',
      'settings.baseUrl': 'API base URL',
      'settings.baseUrlHint':
        'Base URL of the OpenAI-compatible API, normally ending in /v1. For Ollama use http://127.0.0.1:11434/v1.',
      'settings.setupHint':
        'No model service is configured yet. Enter your own OpenAI-compatible API URL and choose a model (use a preset above or “List models”), then save settings before using Refine.',
      'settings.presets': 'Fill a common address:',
      'settings.presetLlama': 'llama.cpp :8081',
      'settings.presetOllama': 'Ollama :11434',
      'settings.presetLmStudio': 'LM Studio :1234',
      'settings.presetVllm': 'vLLM :8000',
      'settings.model': 'Model name',
      'settings.modelHint': 'Must be a model ID the service actually provides; choose Fetch model list first if unsure. Refine only reorganizes text, so a smaller model may be enough; see the lightweight recommendations below.',
      'settings.modelList': 'Models returned by the service',
      'settings.modelPick': 'Choose from discovered models…',
      'settings.apiKey': 'API key (optional)',
      'settings.apiKeyHint': 'Local servers usually need none. Stored in this browser’s localStorage and sent to that model service with requests.',
      'settings.llamaExtras': 'Send llama.cpp / Qwen extension parameters',
      'settings.llamaExtrasHint': 'Adds top_k, repeat_penalty and reasoning_effort=off. Turn off if another server rejects those fields.',
      'settings.maxInputChars': 'Maximum input characters',
      'settings.maxOutputTokens': 'Maximum output tokens',
      'settings.timeoutSec': 'Timeout (seconds)',
      'settings.extraJson': 'Extra request parameters (JSON, optional)',
      'settings.extraJsonHint':
        'For example {"chat_template_kwargs":{"enable_thinking":false}}. Sampling fields can be overridden; model, messages and stream are not allowed.',
      'settings.probe': 'Fetch models / test connection',
      'settings.probing': 'Connecting…',
      'settings.lightModelsTitle': 'Lightweight model recommendations (bring your own)',
      'settings.lightModelsNote':
        'Refine mainly reorganizes text and asks for missing key facts, so a 4B-class model is usually enough and is faster with a smaller footprint. Load the model in llama.cpp, Ollama, or another local service first, then use Fetch models / test connection above to select it. The plugin downloads and bundles no model and has not verified how reliably each model follows the question format.',
      'settings.lightQwen4b':
        '4B; about 2.5 GB as Q4_K_M GGUF. First choice: stronger Chinese instruction following for the strict JSON questions and Markdown output Refine expects. Apache-2.0 license.',
      'settings.lightQwen25_3b':
        '3B; about 2 GB as Q4_K_M GGUF. Smaller and mature; on complex inputs it may be a little less reliable at following the JSON and Pending formats than 4B. Apache-2.0 license.',
      'settings.lightQwen17b':
        '1.7B; about 1.3 GB as Q4_K_M GGUF. Worth trying on very limited hardware; it is more likely to miss key questions or return non-JSON, and the plugin then falls back to a plain preview, so test it for a few rounds. Apache-2.0 license.',
      'settings.save': 'Save settings',
      'settings.reset': 'Reset to defaults',
      'settings.cancel': 'Cancel',
      'settings.unsaved': 'Unsaved',
      'settings.unsavedHint': 'Your changes are not saved yet; choose Save settings to apply them.',
      'settings.probeOk': 'Connected. Models returned by the service: ',
      'settings.probeNoList': 'Connected, but the service returned no model list. You can still enter a model name manually and try Refine.',
      'settings.probeNoModel': 'Connected, but the current model name is not in the returned list. Choose one below or check the name.',
      'settings.probeFailed': 'Connection failed.',
      'settings.remoteWarning': 'This address is outside this machine and common LAN ranges. Refine sends your input to it; make sure it is a model service you trust.',
      'settings.errorBaseUrl': 'Enter a valid http(s) API base URL.',
      'settings.errorModel': 'Enter a valid model name (at most 200 characters).',
      'settings.errorNumber': 'Enter valid numbers: 500–20000 input characters, 16–8192 output tokens, 5–600 seconds timeout.',
      'settings.errorExtra': 'Extra request parameters must be empty or a JSON object; model, messages and stream are not allowed.',
      'settings.errorStorage': 'Settings could not be saved in this browser’s storage; check whether localStorage is disabled.',
      'error.empty': 'Speak or type your thoughts in the composer first, then choose Refine.',
      'error.host': 'The refiner service returned an unknown error.',
      'error.emptyResult': 'The model service returned no usable prompt. Please try again.',
      'error.network':
        'Cannot reach the DSH plugin service. Make sure Local idea refiner is installed and enabled, then try again.',
      'error.aborted': 'Refinement was cancelled.',
      'voice.trigger': 'Voice chat',
      'voice.trigger.open': 'Voice chat panel is open; click to close',
      'voice.trigger.title': 'Experimental voice chat: open it and just speak; replies are read aloud and you can interrupt at any time',
      'voice.panelTitle': 'Voice chat',
      'voice.badge': 'Experimental',
      'voice.close': 'Close voice chat',
      'voice.hint':
        'Click once to start speaking and again when you finish. The recognized text is sent directly to this conversation; replies are read aloud sentence by sentence and can be interrupted.',
      'voice.recordingHint': 'Recording. Choose “Done, send” when finished, or cancel if it was a mistake.',
      'voice.ready': 'Ready. Choose Start speaking.',
      'voice.starting': 'Opening the microphone…',
      'voice.recording': 'Listening…',
      'voice.transcribing': 'Recognizing on this machine…',
      'voice.sending': 'Sending to this conversation…',
      'voice.waiting': 'Sent. Waiting for the reply…',
      'voice.working': 'The assistant is working…',
      'voice.speaking': 'Reading the reply aloud…',
      'voice.start': 'Start speaking',
      'voice.stop': 'Done, send',
      'voice.testVoice': 'Test voice',
      'voice.testPhrase': 'Hello, this is a local speech playback test.',
      'voice.cancelRecording': 'Cancel recording',
      'voice.sendRecognized': 'Send this sentence',
      'voice.cancelSend': 'Cancel sending',
      'voice.interrupt': 'Interrupt',
      'voice.interruptAndSend': 'Interrupt and send',
      'voice.assistantBusy': 'The current reply is still in progress',
      'voice.transcriptLabel': 'You said',
      'voice.answerLabel': 'Spoken reply',
      'voice.noAnswer': 'The reply will appear here.',
      'voice.voiceLabel': 'Reading voice',
      'voice.optionSystem': 'System voice (fallback)',
      'voice.customGroup': 'Local models (added by you)',
      'voice.manageModels': 'Manage local TTS models…',
      'voice.closeModels': 'Close local TTS model manager',
      'voice.modelsTitle': 'Local TTS models',
      'voice.modelsHint':
        'Connect a TTS model that runs on this machine or can be started here. The plugin does not bundle or download any TTS model; model files, runtimes, and dependencies are up to you. Reading text goes only to your loopback service or local command, never to the cloud.',
      'voice.modelsListTitle': 'Added models',
      'voice.modelsEmpty': 'No custom models added yet.',
      'voice.noModelsHint':
        'No local TTS model yet. Choose “Manage local TTS models…” to add one, or keep the system voice for now.',
      'voice.recommendTitle': 'Other lightweight reading models (manual setup)',
      'voice.recommendNote':
        'These entries are reference only and do not open websites. Apart from the Chinese Piper voice available with one click above, Kokoro and Kitten still need you to prepare Python or a service environment; the plugin does not install them automatically.',
      'voice.recommendKokoro':
        '82M parameters, about 326 MB of weights plus roughly 28 MB of voice packs. Small, fast, and light on VRAM, with community OpenAI-compatible servers (Kokoro-FastAPI). For Chinese, use a Chinese-capable v1.1-zh weight and server. Model and wrapper are typically Apache-2.0.',
      'voice.recommendPiper':
        'Local VITS reading models. The one-click download above uses huayan x_low (about 21 MB, 16 kHz, no Python), compatible with the older standalone runtime. Medium voices (about 63 MB) need a manually prepared newer Piper and Python. The older standalone runtime is MIT; newer piper1-gpl is GPL-3.0; check each voice model and dataset license.',
      'voice.recommendKitten':
        'Kitten TTS Nano: 15M parameters and about 25 MB for the int8 weights (about 56 MB non-quantized). Very small, mainly for English reading, and suited to low-spec machines. Apache-2.0.',
      'voice.stdinLabel': 'Write the reading text to the program’s standard input (stdin; for Piper and similar CLIs)',
      'voice.piperAutoTitle': 'Lightweight Chinese voice (Piper Huayan x_low)',
      'voice.piperAutoNote':
        'Downloads the standalone Windows runtime and the Huayan x_low Chinese voice (about 43 MB), with no Python needed. x_low is the lightest, lowest-quality tier, so naturalness is limited. When done, it is added as a local reading model and selected automatically — no paths, model names, or parameters to fill in.',
      'voice.piperAutoDownload': 'Download and configure',
      'voice.piperAutoChecking': 'Checking for a downloaded voice…',
      'voice.piperAutoStarting': 'Starting download…',
      'voice.piperAutoProgress': 'Downloading and installing…',
      'voice.piperAutoExtracting': 'Verifying and extracting…',
      'voice.piperAutoInstalled': 'Downloaded and configured',
      'voice.piperAutoSuccess':
        'Done: the Chinese voice was added and selected automatically. Close this window to test it or use it directly.',
      'voice.piperAutoError': 'Download or installation failed: ',
      'voice.piperAutoRetry': 'Retry download',
      'voice.piperAutoLicense':
        'The runtime is MIT; the voice repository is marked MIT, while its model card marks the training-data license as Unknown. Files come from official releases / voice repositories and their mirrors and are hash-verified.',
      'voice.piperMediumTitle': 'Higher-quality Chinese voice (Piper Huayan medium)',
      'voice.piperMediumNote':
        'Better sound, but requires Python 3.9–3.14 already installed on this machine. It creates an isolated Python environment, installs newer Piper 1.9.3 and the Chinese pinyin dependencies (about 370 MB installed), then downloads the voice and g2pW resources (about 176 MB); total installation is about 600 MB. When done, it is added as a local model and selected automatically — no paths or parameters to fill in.',
      'voice.piperMediumDownload': 'Download higher-quality voice (needs Python)',
      'voice.piperMediumChecking': 'Checking for the higher-quality voice…',
      'voice.piperMediumPreparing': 'Preparing the Python environment…',
      'voice.piperMediumInstalling': 'Installing newer Piper and pinyin dependencies… (may take a few minutes)',
      'voice.piperMediumProgress': 'Downloading higher-quality voice resources…',
      'voice.piperMediumExtracting': 'Extracting and warming up synthesis…',
      'voice.piperMediumInstalled': 'Higher-quality voice ready',
      'voice.piperMediumSuccess':
        'Done: the higher-quality Chinese voice was added and selected automatically. Close this window to test it or use it directly.',
      'voice.piperMediumError': 'Higher-quality voice installation failed: ',
      'voice.piperMediumRetry': 'Retry installation',
      'voice.piperMediumLicense':
        'Newer Piper is GPL-3.0; g2pW is Apache-2.0; the voice repository is marked MIT, while its model card marks the training-data license as Unknown. Python and pip must already be installed; the model is added only after warm-up synthesis succeeds.',
      'voice.addModel': 'Add model',
      'voice.editModel': 'Edit',
      'voice.deleteModel': 'Delete',
      'voice.confirmDelete': 'Confirm delete',
      'voice.cancelDelete': 'Keep',
      'voice.formAddTitle': 'Add a local TTS model',
      'voice.formEditTitle': 'Edit local TTS model',
      'voice.modelName': 'Display name',
      'voice.modelNameHint': 'Shown in the reading voice list, for example: My Kokoro voice',
      'voice.modelKind': 'Connection type',
      'voice.kindOpenai': 'Local OpenAI-compatible service',
      'voice.kindCommand': 'Local command / script (advanced)',
      'voice.baseUrl': 'Service address',
      'voice.baseUrlHint': 'Loopback only, for example http://127.0.0.1:8880/v1. The plugin calls its /audio/speech and receives audio.',
      'voice.modelId': 'Model name (optional)',
      'voice.voiceId': 'Voice ID (voice parameter, optional)',
      'voice.apiKey': 'API key (optional)',
      'voice.speed': 'Speed (0.5–2.0, optional)',
      'voice.timeoutSec': 'Timeout (seconds)',
      'voice.program': 'Program path',
      'voice.programHint': 'For example C:\\Python311\\python.exe. Arguments go directly to the program, without a command-line shell.',
      'voice.args': 'Arguments (one per line)',
      'voice.argsHint': 'Placeholders: {text} (text to read), {voice} (voice ID), {output} (WAV file to create). At least one argument must contain {output}.',
      'voice.cwd': 'Working directory (optional)',
      'voice.commandTimeoutHint': 'Timeout must be 5–300 seconds.',
      'voice.saveModel': 'Save model',
      'voice.cancelEdit': 'Cancel editing',
      'voice.openaiNote': 'For local services with an OpenAI /audio/speech endpoint, such as Kokoro-FastAPI, LocalAI, or openedai-speech; no service changes are needed.',
      'voice.commandNote': 'Write or use a local script that reads the text argument and writes a WAV file. Useful for models without an OpenAI-compatible endpoint, such as GPT-SoVITS, CosyVoice, or Fish Speech.',
      'voice.customPreparing': 'Preparing the local voice model…',
      'voice.customReady': 'Local TTS ready',
      'voice.customSynthesizing': 'Synthesizing with the local voice model…',
      'voice.errorLocalFallback': 'The local voice model could not start; using the system voice for now.',
      'voice.errorLocalTts': 'Local voice model synthesis failed; switched to the system voice.',
      'voice.errorModelMissing': 'The selected local model no longer exists; reading with the system voice.',
      'voice.wakeStart': 'Start listening',
      'voice.wakeStop': 'Pause listening',
      'voice.wakeStarting': 'Opening the microphone…',
      'voice.wakeListening': 'Listening: just speak; after about 5 seconds of silence your words are sent',
      'voice.wakeTranscribing': 'Recognizing on this machine…',
      'voice.wakeBargeInHint': 'Speaking: jump in directly to steer or redirect',
      'voice.wakeHint':
        'Opening voice chat starts listening automatically — just speak, and your words are sent after about 5 seconds of silence. No wake word, Start, or Send click is needed. Speak directly while a reply is running to steer it, or say “停一下” to cancel the current reply.',
      'voice.wakeUnsupported': 'Listening cannot start here: a microphone and Web Audio are required.',
      'voice.errorName': 'Enter a display name (up to 60 characters).',
      'voice.errorBaseUrl': 'Enter a valid local http(s) service address.',
      'voice.errorLocalOnly': 'Only loopback addresses are allowed: 127.0.0.1, localhost, or [::1].',
      'voice.errorProgram': 'Enter a program path (up to 1000 characters).',
      'voice.errorOutputRequired': 'At least one argument must contain {output}, the WAV file the command should create.',
      'voice.errorArgs': 'Use one argument per line: at most 24 arguments and 16000 characters in total.',
      'voice.errorTimeout': 'Timeout must be a whole number from 5 to 300 seconds.',
      'voice.errorSpeed': 'Speed must be a number from 0.5 to 2.0.',
      'voice.errorStorage': 'Could not save to local browser storage. Check that localStorage is available and not full.',
      'voice.errorTooManyModels': 'You can add up to 20 local TTS models.',
      'voice.errorModelName': 'Enter a valid model name (up to 200 characters).',
      'voice.errorVoiceId': 'Voice ID can be up to 200 characters.',
      'voice.errorApiKey': 'API key can be up to 1000 characters.',
      'voice.errorKind': 'Choose a connection type.',
      'voice.errorCwd': 'Working directory can be up to 1000 characters.',
      'voice.stopReading': 'Stop reading',
      'voice.audioNote': 'Uses local speech recognition and local TTS services or commands only. With continuous listening the microphone is always on for this page, each utterance is transcribed locally by SenseVoice, and the recognized instruction is sent to the current conversation model. Recordings and reading text are not sent to the cloud.',
      'voice.recordingLimit': 'Up to about 60 seconds.',
      'voice.errorMicDenied': 'Cannot access the microphone: permission was denied. Allow microphone access and try again.',
      'voice.errorMicMissing': 'No available microphone was found. Connect one and try again.',
      'voice.errorMicBusy': 'The microphone could not start; another application may be using it.',
      'voice.errorMicUnsupported': 'This environment does not support microphone recording.',
      'voice.errorMic': 'Could not start the microphone. Check the device and permission, then try again.',
      'voice.errorEmpty': 'No clear speech was recognized. Please try again.',
      'voice.errorTranscribe': 'Speech recognition failed.',
      'voice.errorSend': 'Could not send to this conversation.',
      'voice.errorBusy': 'The current reply is still in progress. Interrupt and send first stops it, then sends this sentence to this conversation.',
      'voice.errorNoSession': 'There is no active conversation to send a voice message to.',
      'voice.ttsUnsupported': 'Speech playback is not supported here. You can keep speaking; replies will appear on screen.',
      'voice.errorTtsVoice': 'No local Chinese voice is available; replies will appear on screen.',
      'voice.errorTts': 'Speech playback failed; replies will appear on screen.',
      'voice.ttsLoading': 'Preparing the voice…',
      'voice.ttsVoice': 'Voice: ',
      'voice.asrProvider': 'Recognizer: ',
      'voice.providerUnknown': 'Local speech recognition',
      'voice.errorGeneric': 'Voice chat failed. Please try again.',
    }

    // Only the 8 built-in locale ids are registered, matching the official
    // optional plugins; languages other than zh fall back to English copy.
    const dictionaries = { zh, en, ja: en, es: en, fr: en, de: en, ru: en, pt: en }

    const CSS = `
      .idea-refiner-trigger {
        display: inline-flex; align-items: center; gap: 4px; height: 28px;
        padding: 0 8px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px;
        line-height: 1; cursor: pointer; white-space: nowrap;
      }
      .idea-refiner-trigger:hover:not(:disabled) {
        border-color: var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-brand-primary);
      }
      .idea-refiner-trigger:disabled { opacity: .55; cursor: default; }
      .idea-refiner-gear {
        display: inline-grid; place-items: center; width: 28px; height: 28px;
        padding: 0; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: transparent; color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 14px; line-height: 1; cursor: pointer;
      }
      .idea-refiner-gear:hover, .idea-refiner-gear[aria-expanded="true"] {
        border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary);
      }
      .idea-refiner-trigger:focus-visible, .idea-refiner-button:focus-visible,
      .idea-refiner-close:focus-visible, .idea-refiner-editor:focus-visible,
      .idea-refiner-gear:focus-visible, .idea-refiner-chip:focus-visible,
      .idea-refiner-question-option input:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px;
      }
      .idea-refiner-spark { line-height: 1; }
      .idea-refiner-panel {
        margin-bottom: 10px; padding: 10px 12px 11px; display: flex;
        flex-direction: column; gap: 8px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 14px; background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 1.6;
      }
      /* The two composer-space panels use the exact same width axis as the
         native input card. DSH publishes both values from the conversation
         body, so resizing, zooming and fullscreen stay in step without JS. */
      .idea-refiner-dock-panel {
        box-sizing: border-box;
        align-self: center;
        width: calc(100% - 2 * var(--dsh-composer-side-clearance, 0px));
        max-width: var(--dsh-composer-card-max-width, none);
      }
      .idea-refiner-head { display: flex; align-items: flex-start; gap: 10px; }
      .idea-refiner-heading { flex: 1; min-width: 0; display: flex; align-items: center; flex-wrap: wrap; gap: 6px 8px; }
      .idea-refiner-title { font-size: 13px; font-weight: 600; }
      .idea-refiner-badge {
        padding: 1px 7px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px; color: var(--dsw-alias-label-secondary);
        font-size: 11px; font-weight: 400; white-space: nowrap;
        max-width: 280px; overflow: hidden; text-overflow: ellipsis;
      }
      .idea-refiner-unsaved-badge {
        color: var(--dsw-alias-state-warn-primary); border-color: currentColor;
      }
      .idea-refiner-close {
        flex: none; width: 24px; height: 24px; padding: 0; border: 0;
        border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 13px; line-height: 24px; text-align: center; cursor: pointer;
      }
      .idea-refiner-close:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .idea-refiner-hint { margin: 0; color: var(--dsw-alias-label-secondary); }
      .idea-refiner-field { display: flex; flex-direction: column; gap: 5px; }
      .idea-refiner-field > span { color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .idea-refiner-editor {
        width: 100%; min-height: 150px; max-height: 48vh; resize: vertical;
        box-sizing: border-box; padding: 8px 10px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px; background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px;
        line-height: 1.65;
      }
      .idea-refiner-editor:focus { border-color: var(--dsw-alias-brand-primary); }
      .idea-refiner-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
      .idea-refiner-actions-end { margin-left: auto; display: flex; flex-wrap: wrap; gap: 8px; }
      .idea-refiner-button {
        height: 30px; padding: 0 11px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px;
        cursor: pointer; white-space: nowrap;
      }
      .idea-refiner-button:hover:not(:disabled) { border-color: var(--dsw-alias-brand-primary); }
      .idea-refiner-button.primary {
        border-color: var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-bg-base);
      }
      .idea-refiner-button.subtle { color: var(--dsw-alias-label-secondary); border-color: transparent; background: transparent; }
      .idea-refiner-button:disabled { opacity: .5; cursor: default; }
      .idea-refiner-progress { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; color: var(--dsw-alias-label-secondary); }
      .idea-refiner-spinner {
        width: 13px; height: 13px; flex: none; border-radius: 50%;
        border: 2px solid var(--dsw-alias-border-l2);
        border-top-color: var(--dsw-alias-brand-primary);
        animation: idea-refiner-spin .8s linear infinite;
      }
      @keyframes idea-refiner-spin { to { transform: rotate(360deg); } }
      .idea-refiner-error { margin: 0; color: var(--dsw-alias-state-error-primary); white-space: pre-wrap; }
      .idea-refiner-warning { margin: 0; color: var(--dsw-alias-state-warn-primary); font-size: 11px; line-height: 1.6; }
      .idea-refiner-pending { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
      .idea-refiner-pending .idea-refiner-warning { flex: 1 1 240px; }
      .idea-refiner-unsaved-note { color: var(--dsw-alias-state-warn-primary); }
      .idea-refiner-sr {
        position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
        overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
      }
      .idea-refiner-note { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .idea-refiner-raw { margin-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .idea-refiner-raw summary { cursor: pointer; width: fit-content; }
      .idea-refiner-raw div {
        margin-top: 5px; padding: 7px 9px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px; background: var(--dsw-alias-bg-base);
        white-space: pre-wrap; overflow-wrap: anywhere; max-height: 140px; overflow: auto;
      }
      .idea-refiner-settings-backdrop {
        position: fixed; inset: 0; z-index: 1000; display: flex;
        align-items: center; justify-content: center; box-sizing: border-box;
        padding: 24px; background: var(--dsw-alias-bg-mask-3);
      }
      .idea-refiner-settings {
        width: 100%; max-width: 720px; max-height: min(82vh, 760px);
        margin: 0; overflow: auto; overscroll-behavior: contain;
        border-color: var(--dsw-alias-border-l2);
        box-shadow: 0 18px 48px var(--dsw-alias-bg-mask-3);
      }
      .idea-refiner-question-backdrop {
        position: fixed; inset: 0; z-index: 1000; display: flex;
        align-items: center; justify-content: center; box-sizing: border-box;
        padding: 24px; background: var(--dsw-alias-bg-mask-3);
      }
      .idea-refiner-question-dialog {
        width: 100%; max-width: 680px; max-height: min(82vh, 760px);
        margin: 0; overflow: auto; overscroll-behavior: contain;
        border-color: var(--dsw-alias-border-l2);
        box-shadow: 0 18px 48px var(--dsw-alias-bg-mask-3);
      }
      .idea-refiner-question-form { display: flex; flex-direction: column; gap: 10px; }
      .idea-refiner-question {
        min-width: 0; margin: 0; padding: 10px 12px 11px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-base);
      }
      .idea-refiner-question legend {
        max-width: 100%; padding: 0 4px; color: var(--dsw-alias-label-primary);
        font-size: 12px; font-weight: 600; line-height: 1.6; overflow-wrap: anywhere;
      }
      .idea-refiner-question-options { display: flex; flex-direction: column; gap: 6px; margin-top: 7px; }
      .idea-refiner-question-option {
        display: flex; align-items: flex-start; gap: 8px; padding: 6px 9px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
        cursor: pointer; font-size: 12px; line-height: 1.5;
      }
      .idea-refiner-question-option:hover { border-color: var(--dsw-alias-brand-primary); }
      .idea-refiner-question-option:has(input:checked) {
        border-color: var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-bg-layer-2);
      }
      .idea-refiner-question-option input { margin: 3px 0 0; flex: none; accent-color: var(--dsw-alias-brand-primary); }
      .idea-refiner-question-option span { min-width: 0; overflow-wrap: anywhere; }
      .idea-refiner-question-custom { margin-top: 9px; }
      .idea-refiner-question-dialog input[type="text"] {
        width: 100%; box-sizing: border-box; padding: 7px 9px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; line-height: 1.5;
      }
      .idea-refiner-question-dialog input[type="text"]:focus {
        border-color: var(--dsw-alias-brand-primary);
      }
      .idea-refiner-question-dialog small { color: var(--dsw-alias-label-secondary); font-size: 11px; }
      .idea-refiner-settings-form { display: flex; flex-direction: column; gap: 10px; }
      .idea-refiner-settings-grid {
        display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 12px;
      }
      .idea-refiner-settings-grid-3 {
        display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 12px;
      }
      .idea-refiner-full { grid-column: 1 / -1; }
      .idea-refiner-settings-form input[type="text"],
      .idea-refiner-settings-form input[type="password"],
      .idea-refiner-settings-form input[type="number"],
      .idea-refiner-settings-form select,
      .idea-refiner-settings-form textarea {
        width: 100%; box-sizing: border-box; padding: 7px 9px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px;
        background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; line-height: 1.5;
      }
      .idea-refiner-settings-form input:focus, .idea-refiner-settings-form select:focus,
      .idea-refiner-settings-form textarea:focus {
        border-color: var(--dsw-alias-brand-primary);
      }
      .idea-refiner-settings-form textarea { resize: vertical; min-height: 54px; }
      .idea-refiner-settings-form small {
        color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 1.5;
      }
      .idea-refiner-stack { display: flex; flex-direction: column; gap: 8px; }
      .idea-refiner-json {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important;
        font-size: 11px !important;
      }
      .idea-refiner-presets {
        display: flex; align-items: center; flex-wrap: wrap; gap: 6px;
        color: var(--dsw-alias-label-secondary); font-size: 11px;
      }
      .idea-refiner-chip {
        height: 24px; padding: 0 8px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px; background: transparent; color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 11px; cursor: pointer; white-space: nowrap;
      }
      .idea-refiner-chip:hover {
        border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary);
      }
      .idea-refiner-check {
        display: flex; align-items: flex-start; gap: 8px;
        color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 1.5; cursor: pointer;
      }
      .idea-refiner-check input { margin: 2px 0 0; flex: none; accent-color: var(--dsw-alias-brand-primary); }
      .idea-refiner-check small { display: block; margin-top: 1px; }
      .idea-refiner-probe {
        margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11px;
        line-height: 1.6; white-space: pre-wrap;
      }
      .idea-refiner-probe.error { color: var(--dsw-alias-state-error-primary); }
      .idea-refiner-probe.ok { color: var(--dsw-alias-state-success-primary); }
      .idea-refiner-probe.warn { color: var(--dsw-alias-state-warn-primary); }
      @media (max-width: 700px) {
        .idea-refiner-settings-grid, .idea-refiner-settings-grid-3 { grid-template-columns: 1fr; }
        .idea-refiner-settings-backdrop { padding: 12px; }
        .idea-refiner-settings { max-height: 88vh; }
        .idea-refiner-question-backdrop { padding: 12px; }
        .idea-refiner-question-dialog { max-height: 88vh; }
      }
      @media (max-height: 640px) {
        .idea-refiner-settings, .idea-refiner-question-dialog { max-height: 92vh; }
      }
      @media (prefers-reduced-motion: reduce) { .idea-refiner-spinner { animation: none; } }
      .idea-refiner-voice-trigger[aria-expanded="true"] {
        border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary);
      }
      .idea-refiner-voice-panel { border-color: var(--dsw-alias-border-l2); }
      .idea-refiner-voice-status {
        display: flex; align-items: center; gap: 8px; min-height: 20px;
        color: var(--dsw-alias-label-primary); font-weight: 600;
      }
      .idea-refiner-voice-dot {
        width: 8px; height: 8px; flex: none; border-radius: 50%;
        background: var(--dsw-alias-label-secondary);
      }
      .idea-refiner-voice-dot.recording { background: var(--dsw-alias-state-error-primary); animation: idea-refiner-voice-pulse 1.4s ease-in-out infinite; }
      .idea-refiner-voice-dot.speaking { background: var(--dsw-alias-state-success-primary); animation: idea-refiner-voice-pulse 1.8s ease-in-out infinite; }
      @keyframes idea-refiner-voice-pulse {
        0%, 100% { opacity: .35; transform: scale(.85); }
        50% { opacity: 1; transform: scale(1.15); }
      }
      .idea-refiner-voice-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
      .idea-refiner-voice-wake {
        display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px;
        color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.6;
      }
      .idea-refiner-voice-wake .idea-refiner-button { height: 26px; padding: 0 9px; font-size: 11px; }
      .idea-refiner-voice-wake-text { flex: 1 1 220px; min-width: 0; overflow-wrap: anywhere; }
      .idea-refiner-voice-wake.on .idea-refiner-voice-wake-text { color: var(--dsw-alias-label-primary); }
      .idea-refiner-button.idea-refiner-voice-primary {
        height: 38px; padding: 0 16px; border-radius: 999px; font-size: 13px;
        font-weight: 600; display: inline-flex; align-items: center; gap: 6px;
      }
      .idea-refiner-button.idea-refiner-voice-primary.recording {
        border-color: var(--dsw-alias-state-error-primary);
      }
      .idea-refiner-voice-captions {
        display: flex; flex-direction: column; gap: 7px; padding: 8px 10px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-base); max-height: 190px; overflow: auto;
      }
      .idea-refiner-voice-caption-label {
        display: block; margin-bottom: 2px; color: var(--dsw-alias-label-secondary); font-size: 11px;
      }
      .idea-refiner-voice-caption { white-space: pre-wrap; overflow-wrap: anywhere; }
      .idea-refiner-voice-caption.muted { color: var(--dsw-alias-label-secondary); }
      .idea-refiner-voice-meta {
        display: flex; flex-wrap: wrap; gap: 2px 12px;
        color: var(--dsw-alias-label-secondary); font-size: 10px;
      }
      .idea-refiner-voice-picker {
        display: inline-flex; align-items: center; gap: 5px;
        color: var(--dsw-alias-label-secondary);
      }
      .idea-refiner-voice-picker select {
        height: 24px; max-width: 220px; padding: 0 6px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 6px;
        background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 11px; line-height: 1.2; cursor: pointer;
      }
      .idea-refiner-voice-picker select:disabled { opacity: .55; cursor: default; }
      .idea-refiner-voice-picker select:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px;
      }
      .idea-refiner-button.idea-refiner-voice-manage {
        height: 24px; padding: 0 8px; font-size: 11px; line-height: 1;
      }
      .idea-refiner-models-dialog { max-width: 780px; }
      .idea-refiner-models-section { display: flex; flex-direction: column; gap: 6px; }
      .idea-refiner-models-section-title { font-size: 12px; font-weight: 600; }
      .idea-refiner-models-note {
        margin: 0; color: var(--dsw-alias-label-secondary);
        font-size: 11px; line-height: 1.6; overflow-wrap: anywhere;
      }
      .idea-refiner-recommend {
        padding: 8px 10px; border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px; background: var(--dsw-alias-bg-base);
      }
      .idea-refiner-recommend summary {
        cursor: pointer; font-size: 12px; font-weight: 600;
      }
      .idea-refiner-recommend-list {
        margin: 6px 0 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px;
        color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.6;
      }
      .idea-refiner-recommend-list a {
        color: var(--dsw-alias-brand-primary); text-decoration: underline;
      }
      .idea-refiner-piper-autodl {
        display: flex; flex-direction: column; gap: 6px; padding: 10px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-base);
      }
      .idea-refiner-piper-autodl-title { font-size: 12px; font-weight: 600; }
      .idea-refiner-piper-autodl-actions {
        display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
      }
      .idea-refiner-piper-progress {
        width: 100%; height: 6px; accent-color: var(--dsw-alias-brand-primary);
      }
      .idea-refiner-piper-status {
        flex: 1 1 200px; min-width: 0; color: var(--dsw-alias-label-secondary);
        font-size: 11px; line-height: 1.5; overflow-wrap: anywhere;
      }
      .idea-refiner-models-list { display: flex; flex-direction: column; gap: 8px; }
      .idea-refiner-model-row {
        display: flex; align-items: center; gap: 10px; padding: 8px 10px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-base);
      }
      .idea-refiner-model-row-info {
        flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px;
      }
      .idea-refiner-model-row-name { font-size: 12px; font-weight: 600; overflow-wrap: anywhere; }
      .idea-refiner-model-row-meta {
        color: var(--dsw-alias-label-secondary); font-size: 10px;
        overflow-wrap: anywhere;
      }
      .idea-refiner-model-row-actions {
        flex: none; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px;
      }
      .idea-refiner-model-row-actions .idea-refiner-button {
        height: 26px; padding: 0 8px; font-size: 11px;
      }
      .idea-refiner-models-empty {
        margin: 0; padding: 10px; border: 1px dashed var(--dsw-alias-border-l1);
        border-radius: 10px; color: var(--dsw-alias-label-secondary);
        text-align: center; font-size: 11px;
      }
      .idea-refiner-models-form {
        padding-top: 8px; border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .idea-refiner-models-form-title { margin: 0; font-size: 12px; font-weight: 600; }
      .idea-refiner-voice-privacy {
        margin: 0; color: var(--dsw-alias-label-secondary); font-size: 10px; line-height: 1.6;
      }
      @media (prefers-reduced-motion: reduce) {
        .idea-refiner-voice-dot.recording, .idea-refiner-voice-dot.speaking { animation: none; }
      }
    `

    const stores = new Map()
    const settingsUiStores = new Map()
    const requests = new Map()
    const voiceUiStores = new Map()
    let sessionsService = null
    const SETTINGS_KEY = 'idea-refiner-model-settings-v1'
    const MAX_QUESTION_ROUNDS = 2
    const MAX_ANSWER_CHARS = 2000
    const VOICE_CHOICE_KEY = 'idea-refiner-voice-choice-v1'
    const TTS_MODELS_KEY = 'idea-refiner-tts-models-v1'
    const MAX_CUSTOM_TTS_MODELS = 20
    const MAX_TTS_COMMAND_ARGS = 24
    const MAX_TTS_ARG_CHARS = 4000
    const MAX_TTS_COMMAND_TOTAL_CHARS = 16000
    const CUSTOM_VOICE_PREFIX = 'custom:'
    const TTS_MODEL_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/
    const PIPER_STATUS_URL = '/idea-refiner/voice/tts/piper/status'
    const PIPER_INSTALL_URL = '/idea-refiner/voice/tts/piper/install'
    const PIPER_MEDIUM_STATUS_URL = '/idea-refiner/voice/tts/piper-medium/status'
    const PIPER_MEDIUM_INSTALL_URL = '/idea-refiner/voice/tts/piper-medium/install'
    function isVoiceChoiceKey(value) {
      if (value === 'system') return true
      if (typeof value !== 'string' || !value.startsWith(CUSTOM_VOICE_PREFIX)) return false
      return TTS_MODEL_ID_PATTERN.test(value.slice(CUSTOM_VOICE_PREFIX.length))
    }
    function isLoopbackClientHost(hostname) {
      const host = String(hostname || '').toLowerCase().replace(/^\[|\]$/g, '')
      if (host === 'localhost' || host === '::1' || host === '0:0:0:0:0:0:0:1') return true
      if (host.startsWith('::ffff:127.')) return true
      return /^127(?:\.\d{1,3}){3}$/.test(host)
    }
    function ttsBaseUrlError(raw) {
      const text = typeof raw === 'string' ? raw.trim() : ''
      if (!text || text.length > 2048) return 'base'
      let url
      try {
        url = new URL(text)
      } catch (_) {
        return 'base'
      }
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return 'base'
      if (url.username || url.password || url.search || url.hash) return 'base'
      if (!isLoopbackClientHost(url.hostname)) return 'local'
      return ''
    }
    function newTtsModelId() {
      try {
        if (typeof crypto !== 'undefined' && crypto && typeof crypto.randomUUID === 'function') {
          return 'm-' + crypto.randomUUID().replace(/-/g, '').slice(0, 16)
        }
      } catch (_) {}
      return 'm-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
    }
    function sanitizeStoredTtsModel(raw) {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
      const id = typeof raw.id === 'string' ? raw.id.trim() : ''
      if (!TTS_MODEL_ID_PATTERN.test(id)) return null
      const name = typeof raw.name === 'string' ? raw.name.trim() : ''
      if (!name || name.length > 60) return null
      const kind = raw.kind === 'openai' || raw.kind === 'command' ? raw.kind : ''
      if (!kind) return null
      const voice = typeof raw.voice === 'string' ? raw.voice.trim() : ''
      if (voice.length > 200) return null
      const timeoutSec = Number(raw.timeoutSec)
      if (!Number.isInteger(timeoutSec) || timeoutSec < 5 || timeoutSec > 300) return null
      if (kind === 'openai') {
        if (ttsBaseUrlError(raw.baseUrl)) return null
        const model = typeof raw.model === 'string' ? raw.model.trim() : ''
        const apiKey = typeof raw.apiKey === 'string' ? raw.apiKey.trim() : ''
        if (model.length > 200 || apiKey.length > 1000) return null
        const speed = raw.speed === '' || raw.speed === undefined || raw.speed === null
          ? 1
          : Number(raw.speed)
        if (!Number.isFinite(speed) || speed < 0.5 || speed > 2) return null
        return {
          id,
          name,
          kind,
          baseUrl: raw.baseUrl.trim(),
          model,
          voice,
          apiKey,
          speed: Math.round(speed * 100) / 100,
          timeoutSec,
        }
      }
      const program = typeof raw.program === 'string' ? raw.program.trim() : ''
      if (!program || program.length > 1000) return null
      const cwd = typeof raw.cwd === 'string' ? raw.cwd.trim() : ''
      if (cwd.length > 1000) return null
      if (!Array.isArray(raw.args)) return null
      const args = []
      let total = 0
      for (const item of raw.args) {
        if (typeof item !== 'string' || item.length > MAX_TTS_ARG_CHARS) return null
        total += item.length
        if (total > MAX_TTS_COMMAND_TOTAL_CHARS) return null
        args.push(item)
        if (args.length > MAX_TTS_COMMAND_ARGS) return null
      }
      if (!args.some((arg) => arg.includes('{output}'))) return null
      return { id, name, kind, program, args, cwd, voice, stdin: raw.stdin === true, timeoutSec }
    }
    function loadTtsModels() {
      try {
        const raw = JSON.parse(localStorage.getItem(TTS_MODELS_KEY) || '[]')
        if (!Array.isArray(raw)) return []
        const result = []
        const seen = new Set()
        for (const item of raw) {
          const model = sanitizeStoredTtsModel(item)
          if (!model || seen.has(model.id)) continue
          seen.add(model.id)
          result.push(model)
          if (result.length >= MAX_CUSTOM_TTS_MODELS) break
        }
        return result
      } catch (_) {
        return []
      }
    }
    function saveTtsModels(models) {
      if (!Array.isArray(models)) throw new Error('invalid models')
      localStorage.setItem(TTS_MODELS_KEY, JSON.stringify(models))
      customTtsModels = models
    }
    function prepareCustomTtsModel(draft, t, existingId) {
      const name = String(draft.name ?? '').trim()
      if (!name || name.length > 60) throw new Error(t('voice.errorName'))
      const kind = draft.kind === 'openai' || draft.kind === 'command' ? draft.kind : ''
      if (!kind) throw new Error(t('voice.errorKind'))
      const voice = String(draft.voice ?? '').trim()
      if (voice.length > 200) throw new Error(t('voice.errorVoiceId'))
      const timeoutSec = Number(draft.timeoutSec)
      if (!Number.isInteger(timeoutSec) || timeoutSec < 5 || timeoutSec > 300) {
        throw new Error(t('voice.errorTimeout'))
      }
      const id = existingId || newTtsModelId()
      if (!TTS_MODEL_ID_PATTERN.test(id)) throw new Error(t('voice.errorStorage'))
      if (kind === 'openai') {
        const urlError = ttsBaseUrlError(draft.baseUrl)
        if (urlError === 'local') throw new Error(t('voice.errorLocalOnly'))
        if (urlError) throw new Error(t('voice.errorBaseUrl'))
        const model = String(draft.model ?? '').trim()
        if (model.length > 200) throw new Error(t('voice.errorModelName'))
        const apiKey = String(draft.apiKey ?? '').trim()
        if (apiKey.length > 1000) throw new Error(t('voice.errorApiKey'))
        const rawSpeed = String(draft.speed ?? '').trim()
        const speed = rawSpeed ? Number(rawSpeed) : 1
        if (!Number.isFinite(speed) || speed < 0.5 || speed > 2) {
          throw new Error(t('voice.errorSpeed'))
        }
        return {
          id,
          name,
          kind,
          baseUrl: String(draft.baseUrl).trim(),
          model,
          voice,
          apiKey,
          speed: Math.round(speed * 100) / 100,
          timeoutSec,
        }
      }
      const program = String(draft.program ?? '').trim()
      if (!program || program.length > 1000) throw new Error(t('voice.errorProgram'))
      const args = String(draft.argsText ?? '')
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
      if (args.length > MAX_TTS_COMMAND_ARGS) throw new Error(t('voice.errorArgs'))
      let total = 0
      for (const arg of args) {
        if (arg.length > MAX_TTS_ARG_CHARS) throw new Error(t('voice.errorArgs'))
        total += arg.length
        if (total > MAX_TTS_COMMAND_TOTAL_CHARS) throw new Error(t('voice.errorArgs'))
      }
      if (!args.some((arg) => arg.includes('{output}'))) {
        throw new Error(t('voice.errorOutputRequired'))
      }
      const cwd = String(draft.cwd ?? '').trim()
      if (cwd.length > 1000) throw new Error(t('voice.errorCwd'))
      return {
        id,
        name,
        kind,
        program,
        args,
        cwd,
        voice,
        stdin: draft.stdin === true,
        timeoutSec,
      }
    }
    function ttsProviderFromModel(model) {
      if (!model || typeof model !== 'object') return null
      if (model.kind === 'openai') {
        return {
          kind: 'openai',
          baseUrl: model.baseUrl,
          model: model.model || '',
          voice: model.voice || '',
          apiKey: model.apiKey || '',
          speed: model.speed || 1,
          timeoutSec: model.timeoutSec || 120,
        }
      }
      if (model.kind === 'command') {
        return {
          kind: 'command',
          program: model.program,
          args: Array.isArray(model.args) ? [...model.args] : [],
          cwd: model.cwd || '',
          voice: model.voice || '',
          stdin: model.stdin === true,
          timeoutSec: model.timeoutSec || 120,
        }
      }
      return null
    }
    function customTtsModelForChoice(choice, models) {
      if (typeof choice !== 'string' || !choice.startsWith(CUSTOM_VOICE_PREFIX)) return null
      const id = choice.slice(CUSTOM_VOICE_PREFIX.length)
      const list = Array.isArray(models) ? models : []
      return list.find((model) => model && model.id === id) || null
    }
    function voiceProviderForChoice(choice, models) {
      if (choice === 'system') return null
      return ttsProviderFromModel(customTtsModelForChoice(choice, models))
    }
    function defaultVoiceChoice(models) {
      const first = Array.isArray(models) && models.length > 0 ? models[0] : null
      return first && TTS_MODEL_ID_PATTERN.test(String(first.id || ''))
        ? CUSTOM_VOICE_PREFIX + first.id
        : 'system'
    }
    function resolveVoiceChoice(choice, models) {
      if (choice === 'system') return 'system'
      return customTtsModelForChoice(choice, models) ? choice : defaultVoiceChoice(models)
    }
    function loadVoiceChoice() {
      try {
        const stored = localStorage.getItem(VOICE_CHOICE_KEY)
        if (isVoiceChoiceKey(stored)) return stored
      } catch (_) {}
      return null
    }
    function saveVoiceChoice(value) {
      if (!isVoiceChoiceKey(value)) return
      try {
        localStorage.setItem(VOICE_CHOICE_KEY, value)
      } catch (_) {}
    }
    let customTtsModels = loadTtsModels()
    const DEFAULT_MODEL_SETTINGS = Object.freeze({
      baseUrl: '',
      model: '',
      apiKey: '',
      llamaExtras: true,
      maxInputChars: 5000,
      maxOutputTokens: 1200,
      timeoutSec: 150,
      extraJson: '',
    })
    const BASE_URL_PRESETS = Object.freeze([
      { labelKey: 'settings.presetLlama', url: 'http://127.0.0.1:8081/v1' },
      { labelKey: 'settings.presetOllama', url: 'http://127.0.0.1:11434/v1' },
      { labelKey: 'settings.presetLmStudio', url: 'http://127.0.0.1:1234/v1' },
      { labelKey: 'settings.presetVllm', url: 'http://127.0.0.1:8000/v1' },
    ])
    const NUMERIC_SETTINGS_FIELDS = Object.freeze([
      { key: 'maxInputChars', labelKey: 'settings.maxInputChars', min: 500, max: 20000 },
      { key: 'maxOutputTokens', labelKey: 'settings.maxOutputTokens', min: 16, max: 8192 },
      { key: 'timeoutSec', labelKey: 'settings.timeoutSec', min: 5, max: 600 },
    ])
    const IDLE_PROBE = Object.freeze({ state: 'idle', message: '' })
    let modelSettings = loadModelSettings()
    const IDLE = {
      phase: 'idle',
      raw: '',
      optimized: '',
      error: '',
      target: '',
      questions: [],
      clarifications: null,
      rounds: 0,
      openQuestions: [],
      followUpAllowed: false,
      returnState: null,
    }

    function createStore(initial) {
      let state = initial
      const listeners = new Set()
      return {
        get() { return state },
        set(next) {
          state = next
          for (const listener of listeners) listener()
        },
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
      }
    }

    function getStore(sessionId) {
      let store = stores.get(sessionId)
      if (!store) {
        store = createStore(IDLE)
        stores.set(sessionId, store)
      }
      return store
    }

    function getSettingsUiStore(sessionId) {
      let store = settingsUiStores.get(sessionId)
      if (!store) {
        store = createStore({ open: false, openCount: 0 })
        settingsUiStores.set(sessionId, store)
      }
      return store
    }

    function useStore(store) {
      return React.useSyncExternalStore(store.subscribe, store.get, store.get)
    }

    function abortRequest(sessionId) {
      const controller = requests.get(sessionId)
      if (controller) {
        requests.delete(sessionId)
        controller.abort()
      }
    }

    function reset(sessionId) {
      abortRequest(sessionId)
      getStore(sessionId).set(IDLE)
    }

    function friendlyError(error, t) {
      if (error && error.name === 'AbortError') return t('error.aborted')
      const message = error && error.message ? error.message : ''
      if (!message || message === 'Failed to fetch' || message === 'Load failed' ||
          message === 'NetworkError when attempting to fetch resource.') {
        return t('error.network')
      }
      return message
    }

    function getVoiceUiStore(sessionId) {
      let store = voiceUiStores.get(sessionId)
      if (!store) {
        store = createStore({ open: false, openCount: 0 })
        voiceUiStores.set(sessionId, store)
      }
      return store
    }

    function maxDurableSeq(entries) {
      let max = -1
      for (const entry of entries || []) {
        if (
          entry &&
          entry.type === 'event' &&
          entry.event &&
          typeof entry.event.seq === 'number' &&
          entry.event.seq > max
        ) {
          max = entry.event.seq
        }
      }
      return max
    }

    function extractAssistantText(message) {
      if (!message || !Array.isArray(message.content)) return ''
      return message.content
        .filter((block) => block && block.type === 'text' && typeof block.text === 'string')
        .map((block) => block.text)
        .join('\n')
    }

    // A final assistant/message carries the authoritative text for a step.
    // Live text chunks normally arrive first, but the last step's streaming
    // fragments may be gone before the turn becomes idle. Compare the
    // speakable text so the final explanation is spoken exactly once: skip it
    // when the streamed text already ends with it, otherwise let the caller
    // append the missing final text.
    function isAssistantTextAlreadySpoken(rawText, finalText) {
      const normalizedFinal = normalizeVoiceWakeText(speechTextFromMarkdown(finalText))
      if (!normalizedFinal) return true
      const normalizedRaw = normalizeVoiceWakeText(speechTextFromMarkdown(rawText))
      return Boolean(normalizedRaw) && normalizedRaw.endsWith(normalizedFinal)
    }

    // Convert visible Markdown into short spoken text. Code, links, and markup
    // are removed so the voice layer reads the answer, not its formatting.
    function speechTextFromMarkdown(markdown) {
      let text = String(markdown || '').replace(/\r\n?/g, '\n')
      text = text.replace(/```[^\n]*\n?[\s\S]*?```/g, '\n ')
      text = text.replace(/```[\s\S]*$/g, '\n ')
      text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      text = text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      text = text.replace(/https?:\/\/\S+/g, ' ')
      text = text.replace(/<[^>]+>/g, ' ')
      text = text.replace(/^\s{0,3}#{1,6}\s+/gm, '')
      text = text.replace(/^\s*[-*+]\s+/gm, '')
      text = text.replace(/^\s*\d+[.)、]\s+/gm, '')
      text = text.replace(/^\s*\|?[-: ]+\|[-|: ]*\s*$/gm, '')
      text = text.replace(/[*_~`>]/g, '')
      text = text.replace(/\|/g, ' ')
      text = text.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n')
      return text.trim()
    }

    function takeSpeechReady(text) {
      const source = String(text || '')
      const sentences = []
      let start = 0
      let index = 0
      const isStop = (ch) =>
        ch === '。' || ch === '！' || ch === '？' || ch === '!' || ch === '?' || ch === '；' || ch === ';'
      while (index < source.length) {
        const ch = source[index]
        let end = -1
        if (ch === '\n') {
          end = index + 1
          while (end < source.length && source[end] === '\n') end++
        } else if (isStop(ch)) {
          end = index + 1
          while (end < source.length && isStop(source[end])) end++
          while (end < source.length && /[”’"」』）)\]】]/.test(source[end])) end++
        } else if (ch === '.' && index + 1 < source.length && /\s/.test(source[index + 1])) {
          end = index + 2
          while (end < source.length && /\s/.test(source[end])) end++
        }
        if (end < 0) {
          index++
          continue
        }
        const piece = source.slice(start, end).trim()
        if (piece) sentences.push(piece)
        start = end
        index = end
      }
      return { sentences, consumed: start }
    }

    function splitSpeechChunk(text, limit = 180) {
      const source = String(text || '').trim()
      if (!source) return []
      if (source.length <= limit) return [source]
      const pieces = []
      let remaining = source
      while (remaining.length > limit) {
        let cut = -1
        for (let i = Math.min(limit, remaining.length - 1); i >= 40; i--) {
          if ('，,、：:；;'.includes(remaining[i])) {
            cut = i + 1
            break
          }
        }
        if (cut < 0) {
          const space = remaining.lastIndexOf(' ', limit)
          if (space >= 40) cut = space + 1
        }
        if (cut < 0) cut = limit
        pieces.push(remaining.slice(0, cut).trim())
        remaining = remaining.slice(cut).trim()
      }
      if (remaining) pieces.push(remaining)
      return pieces.filter(Boolean)
    }

    function pickLocalSpeechVoice(voices) {
      const list = Array.isArray(voices) ? voices : []
      const chinese = list.filter(
        (voice) =>
          voice &&
          voice.localService === true &&
          /^zh(?:$|[-_])/i.test(String(voice.lang || '')),
      )
      return (
        chinese.find((voice) => /^zh[-_]cn$/i.test(String(voice.lang || ''))) ||
        chinese[0] ||
        null
      )
    }

    function createSpeechController(options) {
      const getVoice = options.getVoice
      const onActiveChange = options.onActiveChange
      const onError = options.onError
      let queue = []
      let busy = false
      let generation = 0
      function supported() {
        return (
          typeof window !== 'undefined' &&
          'speechSynthesis' in window &&
          typeof SpeechSynthesisUtterance !== 'undefined'
        )
      }
      function finish(token) {
        if (token !== generation) return
        busy = false
        if (queue.length > 0) speakNext()
        else onActiveChange(false)
      }
      function fail(token, code) {
        if (token !== generation) return
        queue = []
        busy = false
        onActiveChange(false)
        if (code) onError(code)
      }
      function speakNext() {
        if (busy) return
        if (queue.length === 0) {
          onActiveChange(false)
          return
        }
        if (!supported()) {
          fail(generation, 'unsupported')
          return
        }
        const voice = getVoice()
        if (!voice) {
          fail(generation, 'novoice')
          return
        }
        const text = queue.shift()
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.voice = voice
        utterance.lang = voice.lang || 'zh-CN'
        utterance.rate = 1.05
        utterance.pitch = 1
        utterance.volume = 1
        const token = generation
        let settled = false
        utterance.onend = () => {
          if (settled) return
          settled = true
          finish(token)
        }
        utterance.onerror = (event) => {
          if (settled) return
          settled = true
          if (token !== generation) return
          const error = event && event.error
          if (error === 'canceled' || error === 'interrupted') {
            finish(token)
            return
          }
          fail(token, error || 'tts')
        }
        busy = true
        onActiveChange(true)
        try {
          if (window.speechSynthesis.paused) window.speechSynthesis.resume()
          window.speechSynthesis.speak(utterance)
        } catch (error) {
          fail(token, (error && error.error) || 'tts')
        }
      }
      return {
        enqueue(text) {
          const value = String(text || '').trim()
          if (!value) return
          queue.push(value)
          if (!busy) speakNext()
        },
        stop() {
          generation++
          queue = []
          busy = false
          try {
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel()
            }
          } catch (_) {}
          onActiveChange(false)
        },
        isActive() {
          return busy
        },
      }
    }

    function createNeuralSpeechController(options) {
      const getProvider = options.getProvider
      const getAudioContext = options.getAudioContext
      const onActiveChange = options.onActiveChange
      const onError = options.onError
      const onStage = typeof options.onStage === 'function' ? options.onStage : null
      let textQueue = []
      let readyQueue = []
      let token = 0
      let starting = false
      let playing = false
      let active = false
      let currentSource = null
      let playResolve = null

      function setActive(next) {
        if (active === next) return
        active = next
        if (!next && onStage) onStage('idle')
        onActiveChange(active)
      }

      function abortItem(item) {
        if (!item) return
        try {
          item.controller.abort()
        } catch (_) {}
      }

      function beginFetch(text) {
        const controller = new AbortController()
        const provider = typeof getProvider === 'function' ? getProvider() : null
        const item = { token, controller }
        const request = provider
          ? fetch('/idea-refiner/voice/tts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text, provider }),
              signal: controller.signal,
            })
          : Promise.reject(new Error('未选择可用的本地语音模型。'))
        item.promise = request
          .then(async (response) => {
            const contentType = response.headers.get('content-type') || ''
            if (!response.ok || !contentType.includes('audio')) {
              let detail = ''
              try {
                const data = await response.json()
                if (data && typeof data.error === 'string') detail = data.error
              } catch (_) {}
              throw new Error(detail || '本地语音请求失败（HTTP ' + response.status + '）。')
            }
            return await response.arrayBuffer()
          })
          .then(
            (buffer) => ({ ok: true, buffer }),
            (error) => ({ ok: false, error }),
          )
        return item
      }

      function abortPending() {
        for (const item of readyQueue) abortItem(item)
        readyQueue = []
        textQueue = []
      }

      function resolvePlayback() {
        if (!playResolve) return
        const resolve = playResolve
        playResolve = null
        resolve()
      }

      function fail(currentToken, error) {
        if (currentToken !== token) return
        token++
        abortPending()
        if (currentSource) {
          try { currentSource.stop() } catch (_) {}
          currentSource = null
        }
        resolvePlayback()
        starting = false
        playing = false
        setActive(false)
        if (error && onError) onError(error)
      }

      function prefetchOne() {
        if (readyQueue.length === 0 && textQueue.length > 0) {
          readyQueue.push(beginFetch(textQueue.shift()))
        }
      }

      async function pump() {
        if (starting || playing) return
        if (readyQueue.length === 0) {
          if (textQueue.length === 0) {
            setActive(false)
            return
          }
          readyQueue.push(beginFetch(textQueue.shift()))
        }
        const item = readyQueue.shift()
        const myToken = item.token
        starting = true
        setActive(true)
        if (onStage) onStage('generating')
        let result
        try {
          result = await item.promise
        } catch (error) {
          result = { ok: false, error }
        }
        if (myToken !== token) return
        if (!result.ok) {
          starting = false
          fail(myToken, result.error || new Error('本地语音请求失败。'))
          return
        }
        let ctx
        let audioBuffer
        try {
          ctx = getAudioContext()
          if (!ctx) throw new Error('浏览器音频输出不可用。')
          audioBuffer = await ctx.decodeAudioData(result.buffer.slice(0))
        } catch (error) {
          if (myToken !== token) return
          starting = false
          fail(myToken, error)
          return
        }
        if (myToken !== token) return
        starting = false
        playing = true
        if (onStage) onStage('playing')
        prefetchOne()
        await new Promise((resolve) => {
          const source = ctx.createBufferSource()
          source.buffer = audioBuffer
          source.connect(ctx.destination)
          currentSource = source
          playResolve = resolve
          let settled = false
          const finish = () => {
            if (settled) return
            settled = true
            if (playResolve === resolve) playResolve = null
            if (currentSource === source) currentSource = null
            resolve()
          }
          source.onended = finish
          try {
            if (ctx.state === 'suspended') {
              const resumed = ctx.resume()
              if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {})
            }
            source.start(0)
          } catch (error) {
            finish()
            fail(myToken, error)
          }
        })
        if (myToken !== token) return
        playing = false
        if (readyQueue.length === 0 && textQueue.length > 0) {
          readyQueue.push(beginFetch(textQueue.shift()))
        }
        if (readyQueue.length > 0) pump()
        else setActive(false)
      }

      return {
        enqueue(text) {
          const value = String(text || '').trim()
          if (!value) return
          textQueue.push(value)
          if (!starting && !playing) pump()
          else if (playing) prefetchOne()
        },
        stop() {
          token++
          abortPending()
          if (currentSource) {
            try { currentSource.stop() } catch (_) {}
            currentSource = null
          }
          resolvePlayback()
          starting = false
          playing = false
          setActive(false)
        },
        isActive() {
          return active
        },
      }
    }

    function mergeAudioChunks(chunks) {
      let total = 0
      for (const chunk of chunks) total += chunk.length
      const merged = new Float32Array(total)
      let offset = 0
      for (const chunk of chunks) {
        merged.set(chunk, offset)
        offset += chunk.length
      }
      return merged
    }

    function waitForSessionIdle(session, timeoutMs) {
      return new Promise((resolve, reject) => {
        let settled = false
        let unsubscribe = null
        let timer = null
        const settle = (error) => {
          if (settled) return
          settled = true
          if (timer) clearTimeout(timer)
          try { if (unsubscribe) unsubscribe() } catch (_) {}
          if (error) reject(error)
          else resolve()
        }
        const check = () => {
          if (settled) return
          const next = session.getSnapshot()
          if (next && next.running) return
          settle()
        }
        unsubscribe = session.subscribe(check)
        timer = setTimeout(() => settle(new Error('timeout')), timeoutMs)
        check()
      })
    }

    function resampleTo16k(samples, inputRate) {
      const rate = Number(inputRate) || 16_000
      if (rate === 16_000) return samples
      const ratio = rate / 16_000
      const length = Math.max(1, Math.round(samples.length / ratio))
      const output = new Float32Array(length)
      for (let i = 0; i < length; i++) {
        const start = Math.floor(i * ratio)
        const end = Math.min(samples.length, Math.floor((i + 1) * ratio))
        let sum = 0
        for (let j = start; j < end; j++) sum += samples[j]
        output[i] = sum / Math.max(1, end - start)
      }
      return output
    }

    function encodeVoiceWav(samples) {
      const bytesPerSample = 2
      const buffer = new ArrayBuffer(44 + samples.length * bytesPerSample)
      const view = new DataView(buffer)
      const writeText = (offset, value) => {
        for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i))
      }
      writeText(0, 'RIFF')
      view.setUint32(4, 36 + samples.length * bytesPerSample, true)
      writeText(8, 'WAVE')
      writeText(12, 'fmt ')
      view.setUint32(16, 16, true)
      view.setUint16(20, 1, true)
      view.setUint16(22, 1, true)
      view.setUint32(24, 16_000, true)
      view.setUint32(28, 32_000, true)
      view.setUint16(32, 2, true)
      view.setUint16(34, 16, true)
      writeText(36, 'data')
      view.setUint32(40, samples.length * bytesPerSample, true)
      for (let i = 0; i < samples.length; i++) {
        const value = Math.max(-1, Math.min(1, samples[i]))
        view.setInt16(44 + i * 2, value < 0 ? value * 0x8000 : value * 0x7fff, true)
      }
      return buffer
    }

    const WAKE_WORDS = Object.freeze(['小助手'])
    const VAD_SILENCE_MS = 5000
    const VAD_MAX_UTTERANCE_MS = 60_000
    const ECHO_GUARD_MS = 8000
    const WAKE_STOP_PHRASES = Object.freeze([
      '停',
      '停下',
      '停一下',
      '停止',
      '暂停',
      '别说了',
      '不要说了',
      '别做了',
      '不要做了',
      '停止朗读',
      '先停一下',
      '取消',
      '算了',
    ])
    const WAKE_TEXT_SEPARATORS = /[\s，。！？、,.!?;；:："“”'‘’（）()【】\[\]…—\-~～]/
    function normalizeVoiceWakeText(value) {
      const text = String(value || '')
      let normalized = ''
      for (const ch of text) {
        if (!WAKE_TEXT_SEPARATORS.test(ch)) normalized += ch.toLowerCase()
      }
      return normalized
    }
    function isWakeStopCommand(value) {
      const normalized = normalizeVoiceWakeText(value)
      return Boolean(normalized) && WAKE_STOP_PHRASES.includes(normalized)
    }
    // "停下，换一个方案" cancels the current turn and uses the rest as the
    // next instruction. A stop word without a following separator (for
    // example "停止播放") stays an ordinary instruction instead.
    function parseWakeStopAndRest(value) {
      const raw = String(value || '').trim()
      if (!raw) return { stop: false, rest: '' }
      const tokens = [...WAKE_STOP_PHRASES].sort((a, b) => b.length - a.length)
      for (const token of tokens) {
        if (!raw.startsWith(token)) continue
        const next = raw.charAt(token.length)
        if (next && !WAKE_TEXT_SEPARATORS.test(next)) continue
        const rest = raw
          .slice(token.length)
          .replace(/^[\s，。！？、,.!?;；:：]+/, '')
          .trim()
        return { stop: true, rest }
      }
      return { stop: false, rest: '' }
    }
    // "小助手" is no longer required. This parser keeps compatibility for
    // people who still say it: only a leading wake word is recognized and
    // stripped; the same word in the middle of an ordinary sentence is ignored
    // here and stays part of that sentence.
    function parseWakeUtterance(text, wakeWords) {
      const raw = String(text || '').trim()
      if (!raw) return { woke: false, leading: false, command: '', stopOnly: false }
      const words = (Array.isArray(wakeWords) && wakeWords.length > 0 ? wakeWords : WAKE_WORDS)
        .map(normalizeVoiceWakeText)
        .filter(Boolean)
        .sort((a, b) => b.length - a.length)
      let normalized = ''
      const rawIndex = []
      for (let i = 0; i < raw.length; i += 1) {
        const ch = raw[i]
        if (WAKE_TEXT_SEPARATORS.test(ch)) continue
        normalized += ch.toLowerCase()
        rawIndex.push(i)
      }
      let match = null
      for (const word of words) {
        const at = normalized.indexOf(word)
        if (at < 0) continue
        if (!match || at < match.at || (at === match.at && word.length > match.word.length)) {
          match = { at, word }
        }
      }
      if (!match || match.at !== 0) {
        return { woke: false, leading: false, command: raw, stopOnly: false }
      }
      const end = rawIndex[match.at + match.word.length - 1]
      const command =
        end === undefined
          ? ''
          : raw
              .slice(end + 1)
              .replace(/^[\s，。！？、,.!?;；:：]+/, '')
              .trim()
      return {
        woke: true,
        leading: match.at === 0,
        command,
        stopOnly: isWakeStopCommand(command),
      }
    }
    // Requesting echoCancellation usually removes the assistant's own voice,
    // but do not rely on it alone: while (or right after) reading aloud, ignore
    // a transcript that is a long verbatim piece of what was just spoken.
    // Short commands such as "停一下" are never filtered this way.
    function isLikelySpeechEcho(text, spokenText, options = {}) {
      const normalized = normalizeVoiceWakeText(text)
      if (normalized.length < 6) return false
      const endedAgoMs = Number(options.endedAgoMs)
      const recentlySpoken =
        Number.isFinite(endedAgoMs) && endedAgoMs >= 0 && endedAgoMs < ECHO_GUARD_MS
      if (options.active !== true && !recentlySpoken) return false
      const recent = normalizeVoiceWakeText(spokenText).slice(-3200)
      return Boolean(recent) && recent.includes(normalized)
    }
    function voiceRms(samples) {
      let sum = 0
      for (let i = 0; i < samples.length; i += 1) {
        const value = Number(samples[i]) || 0
        sum += value * value
      }
      return Math.sqrt(sum / Math.max(1, samples.length))
    }
    // Energy-based endpointing for the always-on wake listener. It only
    // segments audio locally; the resulting utterance is then transcribed by
    // the existing local SenseVoice route. Adaptive noise-floor updates while
    // silent keep a steady room noise from being treated as speech forever.
    function createWakeVad(options = {}) {
      const silenceLimitMs = Number.isFinite(options.silenceMs)
        ? options.silenceMs
        : VAD_SILENCE_MS
      const minSpeechMs = Number.isFinite(options.minSpeechMs) ? options.minSpeechMs : 300
      const maxUtteranceMs = Number.isFinite(options.maxUtteranceMs)
        ? options.maxUtteranceMs
        : VAD_MAX_UTTERANCE_MS
      let noiseFloor = Number.isFinite(options.initialNoise) ? options.initialNoise : 0.006
      let speaking = false
      let onset = []
      let preRoll = []
      let utterance = []
      let speechMs = 0
      let totalMs = 0
      let silenceMs = 0
      function reset() {
        speaking = false
        onset = []
        preRoll = []
        utterance = []
        speechMs = 0
        totalMs = 0
        silenceMs = 0
      }
      function push(chunk, sampleRate) {
        if (!chunk || !chunk.length) return { type: 'none' }
        const rate = Number(sampleRate) || 48_000
        const samples = new Float32Array(chunk)
        const chunkMs = (samples.length * 1000) / rate
        const rms = voiceRms(samples)
        if (!speaking) {
          const speechThreshold = Math.max(0.012, noiseFloor * 3)
          if (rms >= speechThreshold) {
            onset.push(samples)
            if (onset.length >= 2) {
              speaking = true
              utterance = preRoll.slice(-2).concat(onset)
              totalMs = utterance.reduce((sum, item) => sum + (item.length * 1000) / rate, 0)
              speechMs = onset.length * chunkMs
              silenceMs = 0
              onset = []
              preRoll = []
              return { type: 'start', atMs: totalMs }
            }
          } else {
            onset = []
            preRoll.push(samples)
            if (preRoll.length > 2) preRoll.shift()
            noiseFloor = noiseFloor * 0.97 + rms * 0.03
          }
          return { type: 'none' }
        }
        utterance.push(samples)
        totalMs += chunkMs
        const releaseThreshold = Math.max(0.008, noiseFloor * 2)
        if (rms >= releaseThreshold) {
          speechMs += chunkMs
          silenceMs = 0
        } else {
          silenceMs += chunkMs
        }
        if (silenceMs >= silenceLimitMs || totalMs >= maxUtteranceMs) {
          const result = {
            type: 'end',
            chunks: utterance.slice(),
            speechMs,
            totalMs,
          }
          reset()
          return result
        }
        return { type: 'none' }
      }
      return {
        push,
        reset,
        isSpeaking: () => speaking,
        noiseFloor: () => noiseFloor,
        minSpeechMs: () => minSpeechMs,
      }
    }

    function microphoneErrorKey(error) {
      switch (error && error.name) {
        case 'NotAllowedError':
        case 'SecurityError':
          return 'voice.errorMicDenied'
        case 'NotFoundError':
        case 'OverconstrainedError':
          return 'voice.errorMicMissing'
        case 'NotReadableError':
        case 'AbortError':
          return 'voice.errorMicBusy'
        case 'TypeError':
        case 'NotSupportedError':
          return 'voice.errorMicUnsupported'
        default:
          return 'voice.errorMic'
      }
    }

    function releaseVoiceRecording(rec) {
      if (!rec) return
      rec.closed = true
      if (rec.maxTimer) {
        clearTimeout(rec.maxTimer)
        rec.maxTimer = null
      }
      try { rec.processor.disconnect() } catch (_) {}
      try { rec.source.disconnect() } catch (_) {}
      try { rec.sink.disconnect() } catch (_) {}
      try {
        for (const track of rec.stream.getTracks()) track.stop()
      } catch (_) {}
      try {
        const closing = rec.audioCtx.close()
        if (closing && typeof closing.catch === 'function') closing.catch(() => {})
      } catch (_) {}
    }

    function clampClientInt(value, fallback, min, max) {
      let n = Number(value)
      if (!Number.isFinite(n)) n = fallback
      return Math.min(max, Math.max(min, Math.round(n)))
    }

    function normalizeClientBaseUrl(value) {
      if (typeof value !== 'string' || !value.trim()) throw new Error('baseUrl')
      let url
      try { url = new URL(value.trim()) } catch { throw new Error('baseUrl') }
      if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('baseUrl')
      if (url.username || url.password || url.search || url.hash) throw new Error('baseUrl')
      let pathname = url.pathname.replace(/\/+$/, '')
      if (pathname.endsWith('/chat/completions')) {
        pathname = pathname.slice(0, -'/chat/completions'.length)
      }
      if (pathname.endsWith('/models')) pathname = pathname.slice(0, -'/models'.length)
      if (!pathname) pathname = '/v1'
      url.pathname = pathname
      return url.toString().replace(/\/+$/, '')
    }

    function parseExtraParamsClient(extraJson) {
      if (!extraJson) return {}
      let parsed
      try { parsed = JSON.parse(extraJson) } catch { throw new Error('extra') }
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('extra')
      for (const key of Object.keys(parsed)) {
        if (['model', 'messages', 'stream', '__proto__', 'prototype', 'constructor'].includes(key)) {
          throw new Error('extra')
        }
      }
      return parsed
    }

    function loadModelSettings() {
      const settings = { ...DEFAULT_MODEL_SETTINGS }
      try {
        const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null')
        if (!raw || typeof raw !== 'object') return settings
        if (typeof raw.baseUrl === 'string' && raw.baseUrl.trim()) {
          try { settings.baseUrl = normalizeClientBaseUrl(raw.baseUrl) } catch {}
        }
        if (typeof raw.model === 'string') settings.model = raw.model.trim()
        if (typeof raw.apiKey === 'string') settings.apiKey = raw.apiKey.trim()
        if (typeof raw.llamaExtras === 'boolean') settings.llamaExtras = raw.llamaExtras
        settings.maxInputChars = clampClientInt(raw.maxInputChars, settings.maxInputChars, 500, 20000)
        settings.maxOutputTokens = clampClientInt(raw.maxOutputTokens, settings.maxOutputTokens, 16, 8192)
        settings.timeoutSec = clampClientInt(raw.timeoutSec, settings.timeoutSec, 5, 600)
        if (typeof raw.extraJson === 'string') settings.extraJson = raw.extraJson
      } catch {}
      return settings
    }

    function settingsDraftFrom(settings) {
      return {
        ...settings,
        maxInputChars: String(settings.maxInputChars),
        maxOutputTokens: String(settings.maxOutputTokens),
        timeoutSec: String(settings.timeoutSec),
      }
    }

    function prepareSettings(raw, t, requireModel) {
      let baseUrl
      try { baseUrl = normalizeClientBaseUrl(raw.baseUrl) } catch { throw new Error(t('settings.errorBaseUrl')) }
      const model = String(raw.model ?? '').trim()
      if ((requireModel && !model) || model.length > 200) throw new Error(t('settings.errorModel'))
      const maxInputChars = Number(raw.maxInputChars)
      const maxOutputTokens = Number(raw.maxOutputTokens)
      const timeoutSec = Number(raw.timeoutSec)
      const validInput = Number.isInteger(maxInputChars) && maxInputChars >= 500 && maxInputChars <= 20000
      const validOutput = Number.isInteger(maxOutputTokens) && maxOutputTokens >= 16 && maxOutputTokens <= 8192
      const validTimeout = Number.isInteger(timeoutSec) && timeoutSec >= 5 && timeoutSec <= 600
      if (!validInput || !validOutput || !validTimeout) throw new Error(t('settings.errorNumber'))
      const extraJson = String(raw.extraJson ?? '').trim()
      try { parseExtraParamsClient(extraJson) } catch { throw new Error(t('settings.errorExtra')) }
      return {
        baseUrl,
        model,
        apiKey: String(raw.apiKey ?? '').trim(),
        llamaExtras: Boolean(raw.llamaExtras),
        maxInputChars,
        maxOutputTokens,
        timeoutSec,
        extraJson,
      }
    }

    function saveModelSettings(next, t) {
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(next))
      } catch {
        throw new Error(t('settings.errorStorage'))
      }
      modelSettings = next
    }

    function isRemoteBaseUrl(raw) {
      try {
        const host = new URL(String(raw).trim()).hostname.toLowerCase()
        if (host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]') return false
        if (host.endsWith('.localhost') || host.endsWith('.local')) return false
        if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host)) return false
        if (/^172\.(1[6-9]|2\d|3[01])\./.test(host)) return false
        return true
      } catch {
        return false
      }
    }

    function modelTarget(settings) {
      const model = typeof settings.model === 'string' ? settings.model.trim() : ''
      let endpoint = ''
      try {
        const url = new URL(settings.baseUrl)
        endpoint = url.host + url.pathname.replace(/\/+$/, '')
      } catch (_) {}
      return [model, endpoint].filter(Boolean).join(' · ')
    }

    function hasModelSettings(settings) {
      return Boolean(
        settings &&
          typeof settings.baseUrl === 'string' &&
          settings.baseUrl.trim() &&
          typeof settings.model === 'string' &&
          settings.model.trim(),
      )
    }

    function normalizeServerQuestions(raw) {
      if (!Array.isArray(raw)) return []
      const result = []
      for (const item of raw) {
        if (result.length >= 3) break
        if (!item || typeof item !== 'object') continue
        const question = typeof item.question === 'string' ? item.question.trim() : ''
        if (!question) continue
        const options = []
        if (Array.isArray(item.options)) {
          for (const option of item.options) {
            if (typeof option !== 'string') continue
            const value = option.trim()
            if (!value || options.includes(value)) continue
            options.push(value)
            if (options.length >= 5) break
          }
        }
        result.push({ question, options })
      }
      return result
    }

    function questionOptions(question) {
      const result = []
      for (const value of question.options || []) {
        if (typeof value !== 'string') continue
        const text = value.trim()
        if (text && !result.includes(text)) result.push(text)
      }
      return result
    }

    function mergeClarifications(previous, additions) {
      const result = Array.isArray(previous)
        ? previous.map((item) => ({ ...item }))
        : []
      for (const item of additions) {
        const index = result.findIndex((existing) => existing.question === item.question)
        if (index < 0) {
          result.push({ ...item })
        } else if (item.answer || !result[index].answer) {
          result[index] = { ...item }
        }
      }
      return result
    }

    function runOptimize(sessionId, rawInput, t) {
      const store = getStore(sessionId)
      const current = store.get()
      if (current.phase === 'optimizing' || current.phase === 'finalizing') return
      const raw = typeof rawInput === 'string' ? rawInput : ''
      if (!raw.trim()) {
        store.set({ ...IDLE, phase: 'error', error: t('error.empty') })
        return
      }
      if (!hasModelSettings(modelSettings)) {
        store.set({ ...IDLE, raw, phase: 'error', error: t('settings.setupHint') })
        return
      }
      const target = modelTarget(modelSettings)
      abortRequest(sessionId)
      const controller = new AbortController()
      requests.set(sessionId, controller)
      store.set({ ...IDLE, phase: 'optimizing', raw, target })
      fetch('/idea-refiner/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: raw, settings: modelSettings, mode: 'clarify' }),
        signal: controller.signal,
      })
        .then(async (response) => {
          let data = null
          try { data = await response.json() } catch (_) { data = null }
          if (!response.ok || !data || data.ok !== true) {
            const detail =
              data && typeof data.error === 'string' && data.error
                ? data.error
                : t('error.host') + ' (HTTP ' + response.status + ')'
            throw new Error(detail)
          }
          return data
        })
        .then((data) => {
          if (requests.get(sessionId) !== controller) return
          requests.delete(sessionId)
          if (data.kind === 'questions') {
            const questions = normalizeServerQuestions(data.questions)
            if (questions.length === 0) {
              store.set({
                ...IDLE,
                phase: 'error',
                raw,
                error: t('error.emptyResult'),
                target,
              })
              return
            }
            store.set({
              ...IDLE,
              phase: 'questions',
              raw,
              target,
              questions,
              rounds: 1,
            })
            return
          }
          const text = typeof data.text === 'string' ? data.text.trim() : ''
          if (!text) {
            store.set({
              ...IDLE,
              phase: 'error',
              raw,
              error: t('error.emptyResult'),
              target,
            })
            return
          }
          const pending = normalizeServerQuestions(data.pendingQuestions)
          if (pending.length > 0) {
            store.set({
              ...IDLE,
              phase: 'questions',
              raw,
              target,
              questions: pending,
              rounds: 1,
            })
            return
          }
          store.set({
            ...IDLE,
            phase: 'ready',
            raw,
            optimized: text,
            target,
          })
        })
        .catch((error) => {
          if (requests.get(sessionId) !== controller) return
          requests.delete(sessionId)
          store.set({
            ...IDLE,
            phase: 'error',
            raw,
            error: friendlyError(error, t),
            target,
          })
        })
    }

    function runFinalize(sessionId, clarifications, t, allowFollowUp) {
      const store = getStore(sessionId)
      const current = store.get()
      if (current.phase === 'optimizing' || current.phase === 'finalizing') return
      const raw = typeof current.raw === 'string' ? current.raw : ''
      if (!raw.trim()) {
        store.set({ ...IDLE, phase: 'error', error: t('error.empty') })
        return
      }
      const questions = Array.isArray(current.questions) ? current.questions : []
      const submitted = Array.isArray(clarifications) ? clarifications : []
      const rounds = Number.isInteger(current.rounds) ? current.rounds : 1
      const followUpAllowed = Boolean(allowFollowUp)
      const returnState = current.returnState || null
      const target = modelTarget(modelSettings)
      abortRequest(sessionId)
      const controller = new AbortController()
      requests.set(sessionId, controller)
      store.set({
        ...IDLE,
        phase: 'finalizing',
        raw,
        target,
        questions,
        clarifications: submitted,
        rounds,
        followUpAllowed,
        returnState,
      })
      fetch('/idea-refiner/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: raw,
          settings: modelSettings,
          mode: 'finalize',
          clarifications: submitted,
        }),
        signal: controller.signal,
      })
        .then(async (response) => {
          let data = null
          try { data = await response.json() } catch (_) { data = null }
          if (!response.ok || !data || data.ok !== true) {
            const detail =
              data && typeof data.error === 'string' && data.error
                ? data.error
                : t('error.host') + ' (HTTP ' + response.status + ')'
            throw new Error(detail)
          }
          return data
        })
        .then((data) => {
          if (requests.get(sessionId) !== controller) return
          requests.delete(sessionId)
          const text = typeof data.text === 'string' ? data.text.trim() : ''
          if (!text) {
            store.set({
              ...IDLE,
              phase: 'error',
              raw,
              error: t('error.emptyResult'),
              target,
              questions,
              clarifications: submitted,
              rounds,
              followUpAllowed,
              returnState,
            })
            return
          }
          const pending = normalizeServerQuestions(data.pendingQuestions)
          const canFollowUp =
            followUpAllowed && pending.length > 0 && rounds < MAX_QUESTION_ROUNDS
          if (canFollowUp) {
            store.set({
              ...IDLE,
              phase: 'questions',
              raw,
              target,
              questions: pending,
              clarifications: submitted,
              rounds: rounds + 1,
              returnState,
            })
            return
          }
          store.set({
            ...IDLE,
            phase: 'ready',
            raw,
            optimized: text,
            target,
            rounds,
            openQuestions: pending,
            clarifications: submitted,
          })
        })
        .catch((error) => {
          if (requests.get(sessionId) !== controller) return
          requests.delete(sessionId)
          store.set({
            ...IDLE,
            phase: 'error',
            raw,
            error: friendlyError(error, t),
            target,
            questions,
            clarifications: submitted,
            rounds,
            followUpAllowed,
            returnState,
          })
        })
    }

    function Trigger(props) {
      const { sessionId, useInput, t } = props
      const store = getStore(sessionId)
      const state = useStore(store)
      const settingsUi = getSettingsUiStore(sessionId)
      const settingsState = useStore(settingsUi)
      const settingsOpen = settingsState.open
      const draft = useInput((input) => input.draft)
      const phase = useInput((input) => input.phase)
      const busy = state.phase === 'optimizing' || state.phase === 'finalizing'
      const asking = state.phase === 'questions'
      const open = state.phase !== 'idle'
      const disabled = busy || open || phase !== 'plain'
      const label = busy ? t('button.busy') : asking ? t('button.waiting') : t('button.run')
      const activeTarget = modelTarget(modelSettings)
      const settingsTitle =
        (settingsOpen ? t('settings.close') : t('settings.open')) +
        (activeTarget ? ' — ' + activeTarget : '')
      const title = busy
        ? state.phase === 'finalizing'
          ? t('trigger.title.finalizing')
          : t('trigger.title.optimizing')
        : asking
          ? t('trigger.title.asking')
          : open
            ? t('trigger.title.open')
            : phase !== 'plain'
              ? t('trigger.title.busyComposer')
              : t('trigger.title')
      return h(
        React.Fragment,
        null,
        h('style', { key: 'idea-refiner-style' }, CSS),
        h(
          'button',
          {
            type: 'button',
            className: 'idea-refiner-gear',
            title: settingsTitle,
            'aria-label': settingsTitle,
            'aria-expanded': settingsOpen,
            'aria-haspopup': 'dialog',
            'aria-controls': settingsOpen ? 'idea-refiner-settings-dialog' : undefined,
            onClick: () => {
              const current = settingsUi.get()
              const nextOpen = !current.open
              settingsUi.set({
                open: nextOpen,
                openCount: nextOpen ? current.openCount + 1 : current.openCount,
              })
            },
          },
          '⚙',
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'idea-refiner-trigger',
            disabled,
            'aria-busy': busy,
            'aria-label': label + ' — ' + title,
            title,
            onClick: () => {
              if (disabled) return
              if (!hasModelSettings(modelSettings)) {
                const current = settingsUi.get()
                if (!current.open) {
                  settingsUi.set({
                    open: true,
                    openCount: current.openCount + 1,
                  })
                }
                return
              }
              runOptimize(sessionId, draft, t)
            },
          },
          h('span', { className: 'idea-refiner-spark', 'aria-hidden': true }, busy ? '…' : '✨'),
          h('span', null, label),
        ),
      )
    }

    function QuestionDialog(props) {
      const { questions, raw, t, onSubmit, onCancel } = props
      const [responses, setResponses] = React.useState(() =>
        questions.map(() => ({ choice: '', custom: '' })),
      )
      const dialogRef = React.useRef(null)
      React.useEffect(() => {
        if (typeof document === 'undefined') return undefined
        const root = dialogRef.current
        if (!root) return undefined
        const previous = document.activeElement
        const target =
          root.querySelector('input[type="radio"]') ||
          root.querySelector('input[type="text"]') ||
          root.querySelector('input, button, select, textarea')
        if (target && typeof target.focus === 'function') target.focus()
        return () => {
          if (
            previous &&
            previous.isConnected !== false &&
            typeof previous.focus === 'function'
          ) {
            try {
              previous.focus()
            } catch (_) {}
          }
        }
      }, [])
      React.useEffect(() => {
        if (typeof document === 'undefined') return undefined
        const onKeyDown = (event) => handleKeyDown(event)
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [])

      function answerFor(index) {
        const response = responses[index] || { choice: '', custom: '' }
        return response.custom.trim() || response.choice || ''
      }

      function answers() {
        return questions.map((_, index) => answerFor(index))
      }

      function setChoice(index, value) {
        setResponses((current) =>
          current.map((item, i) => (i === index ? { choice: value, custom: '' } : item)),
        )
      }

      function setCustom(index, value) {
        setResponses((current) =>
          current.map((item, i) => (i === index ? { custom: value, choice: '' } : item)),
        )
      }

      function handleKeyDown(event) {
        if (event.isComposing) return
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          onCancel()
          return
        }
        if (event.key !== 'Tab' || typeof document === 'undefined') return
        const root = dialogRef.current
        if (!root) return
        const focusable = root.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement
        if (event.shiftKey) {
          if (active === first || !root.contains(active)) {
            event.preventDefault()
            last.focus()
          }
        } else if (active === last || !root.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }

      const header = h(
        'div',
        { className: 'idea-refiner-head' },
        h(
          'div',
          { className: 'idea-refiner-heading' },
          h('span', { className: 'idea-refiner-spark', 'aria-hidden': true }, '✨'),
          h('span', { className: 'idea-refiner-title' }, t('question.title')),
          h('span', { className: 'idea-refiner-badge' }, t('question.badge')),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'idea-refiner-close',
            title: t('question.close'),
            'aria-label': t('question.close'),
            onClick: onCancel,
          },
          '✕',
        ),
      )

      return h(
        'div',
        { className: 'idea-refiner-question-backdrop' },
        h(
          'section',
          {
            id: 'idea-refiner-question-dialog',
            ref: dialogRef,
            className: 'idea-refiner-panel idea-refiner-question-dialog',
            role: 'dialog',
            'aria-modal': true,
            'aria-label': t('question.title'),
          },
          header,
          h('p', { className: 'idea-refiner-hint' }, t('question.hint')),
          h(
            'details',
            { className: 'idea-refiner-raw' },
            h('summary', null, t('panel.showRaw')),
            h('div', { 'aria-label': t('panel.rawLabel') }, raw),
          ),
          h(
            'form',
            {
              className: 'idea-refiner-question-form',
              noValidate: true,
              onSubmit: (event) => {
                event.preventDefault()
                onSubmit(answers())
              },
            },
            ...questions.map((question, index) => {
              const options = questionOptions(question)
              const response = responses[index] || { choice: '', custom: '' }
              return h(
                'fieldset',
                { key: index, className: 'idea-refiner-question' },
                h('legend', null, String(index + 1) + '. ' + question.question),
                options.length > 0
                  ? h(
                      'div',
                      { className: 'idea-refiner-question-options' },
                      ...options.map((option) =>
                        h(
                          'label',
                          { key: option, className: 'idea-refiner-question-option' },
                          h('input', {
                            type: 'radio',
                            name: 'idea-refiner-question-' + index,
                            checked: response.choice === option,
                            onChange: () => setChoice(index, option),
                          }),
                          h('span', null, option),
                        ),
                      ),
                    )
                  : null,
                h(
                  'label',
                  { className: 'idea-refiner-field idea-refiner-question-custom' },
                  h('span', null, t(options.length > 0 ? 'question.custom' : 'question.answerLabel')),
                  h('input', {
                    type: 'text',
                    maxLength: MAX_ANSWER_CHARS,
                    value: response.custom,
                    placeholder: t('question.customPlaceholder'),
                    autoComplete: 'off',
                    onChange: (event) => setCustom(index, event.target.value),
                  }),
                ),
              )
            }),
            h(
              'div',
              { className: 'idea-refiner-actions' },
              h(
                'button',
                { type: 'submit', className: 'idea-refiner-button primary' },
                t('question.submit'),
              ),
              h(
                'div',
                { className: 'idea-refiner-actions-end' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'idea-refiner-button',
                    title: t('question.skipHint'),
                    onClick: () => onSubmit(questions.map(() => '')),
                  },
                  t('question.skip'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'idea-refiner-button subtle', onClick: onCancel },
                  t('settings.cancel'),
                ),
              ),
            ),
          ),
        ),
      )
    }

    function Panel(props) {
      const { sessionId, useInput, inputActions, t, useDocumentPortal } = props
      const store = getStore(sessionId)
      const state = useStore(store)
      const draft = useInput((input) => input.draft)
      const phase = useInput((input) => input.phase)
      const Portal = useDocumentPortal()
      if (state.phase === 'idle') return null

      const close = () => reset(sessionId)
      const restoreOrClose = () => {
        const current = store.get()
        if (current.returnState) {
          abortRequest(sessionId)
          store.set(current.returnState)
        } else {
          close()
        }
      }
      if (state.phase === 'questions') {
        const questions = state.questions
        return h(
          Portal,
          { key: 'idea-refiner-questions-portal' },
          h(
            React.Fragment,
            null,
            h('style', { key: 'idea-refiner-questions-style' }, CSS),
            h(QuestionDialog, {
              t,
              raw: state.raw,
              questions,
              onSubmit: (answers) => {
                const previous = Array.isArray(state.clarifications) ? state.clarifications : []
                const currentAnswers = questions.map((_, index) =>
                  typeof answers[index] === 'string' ? answers[index] : '',
                )
                const clarifications = mergeClarifications(
                  previous,
                  questions.map((question, index) => ({
                    question: question.question,
                    answer: currentAnswers[index],
                  })),
                )
                const allAnswered = currentAnswers.every((answer) => answer.trim().length > 0)
                runFinalize(sessionId, clarifications, t, allAnswered)
              },
              onCancel: restoreOrClose,
            }),
          ),
        )
      }
      const editable = phase === 'plain'
      const header = h(
        'div',
        { className: 'idea-refiner-head' },
        h(
          'div',
          { className: 'idea-refiner-heading' },
          h('span', { className: 'idea-refiner-spark', 'aria-hidden': true }, '✨'),
          h('span', { className: 'idea-refiner-title' }, t('panel.title')),
          h(
            'span',
            { className: 'idea-refiner-badge', title: state.target || undefined },
            state.target || t('panel.badge'),
          ),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'idea-refiner-close',
            title: t('panel.close'),
            'aria-label': t('panel.close'),
            onClick: restoreOrClose,
          },
          '✕',
        ),
      )

      let body
      if (state.phase === 'optimizing' || state.phase === 'finalizing') {
        body = h(
          'div',
          { className: 'idea-refiner-progress', role: 'status', 'aria-live': 'polite' },
          h('span', { className: 'idea-refiner-spinner', 'aria-hidden': true }),
          h(
            'span',
            null,
            state.phase === 'finalizing' ? t('panel.finalizing') : t('panel.optimizing'),
          ),
          h(
            'button',
            { type: 'button', className: 'idea-refiner-button', onClick: restoreOrClose },
            t('panel.cancel'),
          ),
        )
      } else if (state.phase === 'error') {
        const hasFinalizeRetry = Array.isArray(state.clarifications)
        body = h(
          React.Fragment,
          null,
          h('p', { className: 'idea-refiner-error', role: 'alert' }, state.error),
          h(
            'div',
            { className: 'idea-refiner-actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'idea-refiner-button primary',
                title: hasFinalizeRetry ? t('panel.retryFinalizeHint') : t('panel.retryHint'),
                onClick: () => {
                  if (hasFinalizeRetry) {
                    runFinalize(
                      sessionId,
                      state.clarifications,
                      t,
                      state.followUpAllowed === true,
                    )
                  }
                  else runOptimize(sessionId, draft, t)
                },
              },
              hasFinalizeRetry ? t('panel.retryFinalize') : t('panel.retry'),
            ),
            state.returnState
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'idea-refiner-button',
                    onClick: restoreOrClose,
                  },
                  t('panel.backToPreview'),
                )
              : null,
            h(
              'button',
              { type: 'button', className: 'idea-refiner-button subtle', onClick: close },
              t('panel.discard'),
            ),
          ),
        )
      } else {
        const optimized = state.optimized
        const inputChanged = editable && draft !== state.raw
        const emptyOptimized = !optimized.trim()
        body = h(
          React.Fragment,
          null,
          h('span', { className: 'idea-refiner-sr', role: 'status' }, t('panel.readyAnnounce')),
          h('p', { className: 'idea-refiner-hint' }, t('panel.readyHint')),
          Array.isArray(state.openQuestions) && state.openQuestions.length > 0
            ? h(
                'div',
                { className: 'idea-refiner-pending' },
                h(
                  'p',
                  { className: 'idea-refiner-warning', role: 'status' },
                  t('panel.pendingRemain'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'idea-refiner-button',
                    onClick: () => {
                      const current = store.get()
                      if (
                        !Array.isArray(current.openQuestions) ||
                        current.openQuestions.length === 0
                      ) {
                        return
                      }
                      store.set({
                        ...current,
                        phase: 'questions',
                        questions: current.openQuestions,
                        openQuestions: [],
                        optimized: '',
                        error: '',
                        followUpAllowed: false,
                        returnState: current,
                      })
                    },
                  },
                  t('panel.continuePending'),
                ),
              )
            : null,
          inputChanged
            ? h('p', { className: 'idea-refiner-warning', role: 'status' }, t('panel.draftChanged'))
            : null,
          h(
            'label',
            { className: 'idea-refiner-field' },
            h('span', null, t('panel.editorLabel')),
            h('textarea', {
              className: 'idea-refiner-editor',
              value: optimized,
              rows: 9,
              spellCheck: false,
              'aria-label': t('panel.editorLabel'),
              onChange: (event) => {
                const next = event.target.value
                store.set({ ...store.get(), optimized: next })
              },
            }),
          ),
          h(
            'div',
            { className: 'idea-refiner-actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'idea-refiner-button primary',
                disabled: emptyOptimized || !editable || inputChanged,
                onClick: () => {
                  const text = store.get().optimized.trim()
                  if (!text || phase !== 'plain' || inputChanged) return
                  inputActions.setDraft(text)
                  reset(sessionId)
                  // setDraft is a discrete editor commit; submit on the next
                  // task so the normal composer submit reads the new draft.
                  setTimeout(() => inputActions.submit(), 0)
                },
              },
              t('panel.send'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'idea-refiner-button',
                disabled: emptyOptimized || !editable || inputChanged,
                onClick: () => {
                  const text = store.get().optimized.trim()
                  if (!text || phase !== 'plain' || inputChanged) return
                  inputActions.setDraft(text)
                  reset(sessionId)
                },
              },
              t('panel.fill'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'idea-refiner-button',
                disabled: !editable,
                title: t('panel.retryHint'),
                onClick: () => runOptimize(sessionId, draft, t),
              },
              t('panel.retry'),
            ),
            h(
              'button',
              { type: 'button', className: 'idea-refiner-button subtle', onClick: close },
              t('panel.discard'),
            ),
          ),
          editable ? null : h('p', { className: 'idea-refiner-note' }, t('panel.busyComposer')),
          editable && emptyOptimized
            ? h('p', { className: 'idea-refiner-note' }, t('panel.emptyEditor'))
            : null,
          h(
            'details',
            { className: 'idea-refiner-raw' },
            h('summary', null, t('panel.showRaw')),
            h('div', { 'aria-label': t('panel.rawLabel') }, state.raw),
          ),
        )
      }

      return h(
        React.Fragment,
        null,
        h('style', { key: 'idea-refiner-style' }, CSS),
        h(
          'section',
          {
            className: 'idea-refiner-panel idea-refiner-dock-panel',
            role: 'region',
            'aria-label': t('panel.title'),
          },
          header,
          body,
        ),
      )
    }

    function SettingsPanel(props) {
      const { sessionId, t, useDocumentPortal } = props
      const settingsUi = getSettingsUiStore(sessionId)
      const state = useStore(settingsUi)
      const Portal = useDocumentPortal()
      if (!state.open) return null
      const close = () => {
        const current = settingsUi.get()
        if (!current.open) return
        settingsUi.set({ open: false, openCount: current.openCount })
      }
      return h(
        Portal,
        { key: 'idea-refiner-settings-portal' },
        h(
          React.Fragment,
          null,
          h('style', { key: 'idea-refiner-settings-style' }, CSS),
          h(
            'div',
            {
              className: 'idea-refiner-settings-backdrop',
              onClick: (event) => {
                if (event.target === event.currentTarget) close()
              },
            },
            h(SettingsForm, {
              key: 'idea-refiner-settings-' + state.openCount,
              t,
              onClose: close,
            }),
          ),
        ),
      )
    }

    function SettingsForm(props) {
      const { t, onClose } = props
      const [draft, setDraft] = React.useState(() => settingsDraftFrom(modelSettings))
      const [probe, setProbe] = React.useState(IDLE_PROBE)
      const [models, setModels] = React.useState([])
      const [dirty, setDirty] = React.useState(false)
      const probeSeq = React.useRef(0)
      const dialogRef = React.useRef(null)
      React.useEffect(() => () => {
        probeSeq.current += 1
      }, [])
      React.useEffect(() => {
        if (typeof document === 'undefined') return undefined
        const root = dialogRef.current
        if (!root) return undefined
        const previous = document.activeElement
        const target =
          root.querySelector('input[name="baseUrl"]') ||
          root.querySelector('button, input, select, textarea')
        if (target && typeof target.focus === 'function') target.focus()
        return () => {
          if (
            previous &&
            previous.isConnected !== false &&
            typeof previous.focus === 'function'
          ) {
            try {
              previous.focus()
            } catch (_) {}
          }
        }
      }, [])
      React.useEffect(() => {
        if (typeof document === 'undefined') return undefined
        const onKeyDown = (event) => handleDialogKeyDown(event)
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [])

      // Any edit that changes the service invalidates an in-flight or completed
      // connection probe. Editing the model name keeps the discovered list so
      // the user can still pick another model without probing again.
      function update(key, value) {
        setDraft((current) => ({ ...current, [key]: value }))
        setDirty(true)
        if (key === 'baseUrl' || key === 'apiKey' || key === 'model') {
          probeSeq.current += 1
          setProbe(IDLE_PROBE)
          if (key !== 'model') setModels([])
        } else {
          setProbe((current) => (current.state === 'error' ? IDLE_PROBE : current))
        }
      }

      function handleProbe() {
        let settings
        try {
          settings = prepareSettings(draft, t, false)
        } catch (error) {
          setProbe({
            state: 'error',
            message: (error && error.message) || t('settings.probeFailed'),
          })
          return
        }
        const seq = probeSeq.current + 1
        probeSeq.current = seq
        setModels([])
        setProbe({ state: 'loading', message: t('settings.probing') })
        fetch('/idea-refiner/models', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ settings }),
        })
          .then(async (response) => {
            let data = null
            try {
              data = await response.json()
            } catch (_) {
              data = null
            }
            if (!response.ok || !data || data.ok !== true) {
              const detail =
                data && typeof data.error === 'string' && data.error
                  ? data.error
                  : t('settings.probeFailed') + ' (HTTP ' + response.status + ')'
              throw new Error(detail)
            }
            return data
          })
          .then((data) => {
            if (probeSeq.current !== seq) return
            const found = []
            const seen = new Set()
            if (Array.isArray(data.models)) {
              for (const item of data.models) {
                if (typeof item !== 'string') continue
                const id = item.trim()
                if (!id || seen.has(id)) continue
                seen.add(id)
                found.push(id)
                if (found.length >= 200) break
              }
            }
            setModels(found)
            if (!settings.model && found.length > 0) {
              setDraft((current) =>
                current.model.trim() ? current : { ...current, model: found[0] },
              )
            }
            if (found.length === 0) {
              setProbe({ state: 'ok', message: t('settings.probeNoList') })
            } else if (
              settings.model &&
              data.modelFound !== true &&
              !found.includes(settings.model)
            ) {
              setProbe({ state: 'warn', message: t('settings.probeNoModel') })
            } else {
              setProbe({ state: 'ok', message: t('settings.probeOk') + String(found.length) })
            }
          })
          .catch((error) => {
            if (probeSeq.current !== seq) return
            setProbe({
              state: 'error',
              message: friendlyError(error, t),
            })
          })
      }

      function handleSave(event) {
        event.preventDefault()
        try {
          const next = prepareSettings(draft, t, true)
          saveModelSettings(next, t)
        } catch (error) {
          setProbe({
            state: 'error',
            message: (error && error.message) || t('settings.probeFailed'),
          })
          return
        }
        probeSeq.current += 1
        setDirty(false)
        onClose()
      }

      function handleReset() {
        probeSeq.current += 1
        setDraft(settingsDraftFrom(DEFAULT_MODEL_SETTINGS))
        setProbe(IDLE_PROBE)
        setModels([])
        setDirty(true)
      }

      function handleDialogKeyDown(event) {
        if (event.isComposing) return
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          onClose()
          return
        }
        if (event.key !== 'Tab' || typeof document === 'undefined') return
        const root = dialogRef.current
        if (!root) return
        const focusable = root.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement
        if (event.shiftKey) {
          if (active === first || !root.contains(active)) {
            event.preventDefault()
            last.focus()
          }
        } else if (active === last || !root.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }

      const loadingProbe = probe.state === 'loading'
      const pickedModel = models.includes(draft.model.trim()) ? draft.model.trim() : ''
      const probeClass =
        'idea-refiner-probe' +
        (probe.state === 'error'
          ? ' error'
          : probe.state === 'warn'
            ? ' warn'
            : probe.state === 'ok'
              ? ' ok'
              : '')

      const header = h(
        'div',
        { className: 'idea-refiner-head' },
        h(
          'div',
          { className: 'idea-refiner-heading' },
          h('span', { className: 'idea-refiner-spark', 'aria-hidden': true }, '⚙'),
          h('span', { className: 'idea-refiner-title' }, t('settings.title')),
          dirty
            ? h(
                'span',
                { className: 'idea-refiner-badge idea-refiner-unsaved-badge' },
                t('settings.unsaved'),
              )
            : null,
          h('span', { className: 'idea-refiner-badge' }, t('panel.badge')),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'idea-refiner-close',
            title: t('settings.close'),
            'aria-label': t('settings.close'),
            onClick: onClose,
          },
          '✕',
        ),
      )

      const lightModelRecommendations = h(
        'details',
        { className: 'idea-refiner-recommend idea-refiner-light-models' },
        h('summary', null, t('settings.lightModelsTitle')),
        h('p', { className: 'idea-refiner-models-note' }, t('settings.lightModelsNote')),
        h(
          'ul',
          { className: 'idea-refiner-recommend-list' },
          h(
            'li',
            null,
            h(
              'a',
              {
                href: 'https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507',
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              'Qwen3-4B-Instruct-2507',
            ),
            ' — ',
            t('settings.lightQwen4b'),
          ),
          h(
            'li',
            null,
            h(
              'a',
              {
                href: 'https://huggingface.co/Qwen/Qwen2.5-3B-Instruct',
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              'Qwen2.5-3B-Instruct',
            ),
            ' — ',
            t('settings.lightQwen25_3b'),
          ),
          h(
            'li',
            null,
            h(
              'a',
              {
                href: 'https://huggingface.co/Qwen/Qwen3-1.7B',
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              'Qwen3-1.7B',
            ),
            ' — ',
            t('settings.lightQwen17b'),
          ),
        ),
      )

      const form = h(
        'form',
        {
          className: 'idea-refiner-settings-form',
          noValidate: true,
          onSubmit: handleSave,
        },
        !String(draft.baseUrl || '').trim() || !String(draft.model || '').trim()
          ? h('p', { className: 'idea-refiner-hint', role: 'status' }, t('settings.setupHint'))
          : null,
        h(
          'label',
          { className: 'idea-refiner-field' },
          h('span', null, t('settings.baseUrl')),
          h('input', {
            name: 'baseUrl',
            type: 'text',
            value: draft.baseUrl,
            autoComplete: 'off',
            autoCapitalize: 'off',
            autoCorrect: 'off',
            spellCheck: false,
            placeholder: 'http://127.0.0.1:11434/v1',
            onChange: (event) => update('baseUrl', event.target.value),
          }),
          h('small', null, t('settings.baseUrlHint')),
        ),
        h(
          'div',
          { className: 'idea-refiner-presets' },
          h('span', null, t('settings.presets')),
          ...BASE_URL_PRESETS.map((preset) =>
            h(
              'button',
              {
                key: preset.url,
                type: 'button',
                className: 'idea-refiner-chip',
                title: preset.url,
                onClick: () => update('baseUrl', preset.url),
              },
              t(preset.labelKey),
            ),
          ),
        ),
        isRemoteBaseUrl(draft.baseUrl)
          ? h('p', { className: 'idea-refiner-warning', role: 'status' }, t('settings.remoteWarning'))
          : null,
        h(
          'div',
          { className: 'idea-refiner-settings-grid' },
          h(
            'div',
            { className: 'idea-refiner-stack' },
            h(
              'label',
              { className: 'idea-refiner-field' },
              h('span', null, t('settings.model')),
              h('input', {
                name: 'model',
                type: 'text',
                value: draft.model,
                autoComplete: 'off',
                spellCheck: false,
                placeholder: '例如 qwen3:4b 或你的模型 ID',
                onChange: (event) => update('model', event.target.value),
              }),
              h('small', null, t('settings.modelHint')),
            ),
            models.length > 0
              ? h(
                  'label',
                  { className: 'idea-refiner-field' },
                  h('span', null, t('settings.modelList')),
                  h(
                    'select',
                    {
                      name: 'modelPick',
                      value: pickedModel,
                      onChange: (event) => {
                        if (event.target.value) update('model', event.target.value)
                      },
                    },
                    h('option', { value: '' }, t('settings.modelPick')),
                    ...models.map((id) => h('option', { key: id, value: id }, id)),
                  ),
                )
              : null,
          ),
          h(
            'label',
            { className: 'idea-refiner-field' },
            h('span', null, t('settings.apiKey')),
            h('input', {
              name: 'apiKey',
              type: 'password',
              value: draft.apiKey,
              autoComplete: 'off',
              placeholder: 'sk-…',
              onChange: (event) => update('apiKey', event.target.value),
            }),
            h('small', null, t('settings.apiKeyHint')),
          ),
        ),
        lightModelRecommendations,
        h(
          'label',
          { className: 'idea-refiner-check' },
          h('input', {
            name: 'llamaExtras',
            type: 'checkbox',
            checked: draft.llamaExtras,
            onChange: (event) => update('llamaExtras', event.target.checked),
          }),
          h(
            'span',
            null,
            t('settings.llamaExtras'),
            h('small', null, t('settings.llamaExtrasHint')),
          ),
        ),
        h(
          'div',
          { className: 'idea-refiner-settings-grid-3' },
          ...NUMERIC_SETTINGS_FIELDS.map((field) =>
            h(
              'label',
              { key: field.key, className: 'idea-refiner-field' },
              h('span', null, t(field.labelKey)),
              h('input', {
                name: field.key,
                type: 'number',
                min: field.min,
                max: field.max,
                step: 1,
                inputMode: 'numeric',
                value: draft[field.key],
                onChange: (event) => update(field.key, event.target.value),
              }),
            ),
          ),
        ),
        h(
          'label',
          { className: 'idea-refiner-field' },
          h('span', null, t('settings.extraJson')),
          h('textarea', {
            name: 'extraJson',
            className: 'idea-refiner-json',
            rows: 2,
            value: draft.extraJson,
            spellCheck: false,
            placeholder: '{"chat_template_kwargs": {"enable_thinking": false}}',
            onChange: (event) => update('extraJson', event.target.value),
          }),
          h('small', null, t('settings.extraJsonHint')),
        ),
        dirty
          ? h(
              'p',
              { className: 'idea-refiner-note idea-refiner-unsaved-note' },
              t('settings.unsavedHint'),
            )
          : null,
        probe.message
          ? h(
              'p',
              {
                className: probeClass,
                role: probe.state === 'error' ? 'alert' : 'status',
              },
              probe.message,
            )
          : null,
        h(
          'div',
          { className: 'idea-refiner-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'idea-refiner-button',
              disabled: loadingProbe,
              'aria-busy': loadingProbe,
              onClick: handleProbe,
            },
            loadingProbe ? t('settings.probing') : t('settings.probe'),
          ),
          h(
            'div',
            { className: 'idea-refiner-actions-end' },
            h(
              'button',
              {
                type: 'button',
                className: 'idea-refiner-button subtle',
                onClick: handleReset,
              },
              t('settings.reset'),
            ),
            h(
              'button',
              { type: 'button', className: 'idea-refiner-button', onClick: onClose },
              t('settings.cancel'),
            ),
            h(
              'button',
              { type: 'submit', className: 'idea-refiner-button primary' },
              t('settings.save'),
            ),
          ),
        ),
      )

      return h(
        'section',
        {
          id: 'idea-refiner-settings-dialog',
          ref: dialogRef,
          className: 'idea-refiner-panel idea-refiner-settings',
          role: 'dialog',
          'aria-modal': true,
          'aria-label': t('settings.title'),
        },
        header,
        form,
      )
    }

    function LocalTtsModelsDialog(props) {
      const { t, models, onCommit, onClose } = props
      const dialogRef = React.useRef(null)
      const emptyDraft = () => ({
        mode: 'add',
        id: '',
        name: '',
        kind: 'openai',
        baseUrl: '',
        model: '',
        voice: '',
        apiKey: '',
        speed: '',
        timeoutSec: '120',
        program: '',
        argsText: '',
        cwd: '',
        stdin: false,
      })
      const [draft, setDraft] = React.useState(emptyDraft)
      const [formError, setFormError] = React.useState('')
      const [listError, setListError] = React.useState('')
      const [deletingId, setDeletingId] = React.useState('')
      const [piper, setPiper] = React.useState({
        state: 'checking',
        installed: false,
        receivedBytes: 0,
        totalBytes: 0,
        error: '',
        model: null,
      })
      const [piperMessage, setPiperMessage] = React.useState('')
      const [piperMessageError, setPiperMessageError] = React.useState(false)
      const [piperMedium, setPiperMedium] = React.useState({
        state: 'checking',
        installed: false,
        receivedBytes: 0,
        totalBytes: 0,
        error: '',
        model: null,
      })
      const [piperMediumMessage, setPiperMediumMessage] = React.useState('')
      const [piperMediumMessageError, setPiperMediumMessageError] = React.useState(false)
      const modelsRef = React.useRef(models)
      modelsRef.current = models
      const onCommitRef = React.useRef(onCommit)
      onCommitRef.current = onCommit
      const piperAppliedRef = React.useRef('')
      const piperMediumAppliedRef = React.useRef('')
      const editing = draft.mode === 'edit'

      function applyPiperStatus(data) {
        setPiper({
          state: typeof data.state === 'string' ? data.state : 'idle',
          installed: data.installed === true,
          receivedBytes: Number(data.receivedBytes) || 0,
          totalBytes: Number(data.totalBytes) || 0,
          error: typeof data.error === 'string' ? data.error : '',
          model: data.model && typeof data.model === 'object' ? data.model : null,
        })
      }

      async function fetchPiperStatus() {
        const response = await fetch(PIPER_STATUS_URL, {
          headers: { Accept: 'application/json' },
          cache: 'no-store',
        })
        let data = null
        try { data = await response.json() } catch (_) { data = null }
        if (!response.ok || !data || data.ok !== true) {
          throw new Error((data && data.error) || 'HTTP ' + response.status)
        }
        return data
      }

      function ensureInstalledModel(model, setMessage, setError) {
        const current = modelsRef.current
        const existing = current.some((item) => item.id === model.id)
        if (!existing && current.length >= MAX_CUSTOM_TTS_MODELS) {
          setMessage(t('voice.errorTooManyModels'))
          setError(true)
          return false
        }
        const next = existing
          ? current.map((item) => (item.id === model.id ? model : item))
          : [...current, model]
        const result = onCommitRef.current(next, CUSTOM_VOICE_PREFIX + model.id)
        if (!result || result.ok !== true) {
          setMessage((result && result.error) || t('voice.errorStorage'))
          setError(true)
          return false
        }
        modelsRef.current = next
        setError(false)
        return true
      }

      function ensurePiperModel(model) {
        return ensureInstalledModel(model, setPiperMessage, setPiperMessageError)
      }

      function ensurePiperMediumModel(model) {
        return ensureInstalledModel(
          model,
          setPiperMediumMessage,
          setPiperMediumMessageError,
        )
      }

      async function handlePiperDownload() {
        if (
          piper.state === 'checking' ||
          piper.state === 'starting' ||
          piper.state === 'downloading' ||
          piper.state === 'extracting'
        ) {
          return
        }
        setPiperMessage('')
        setPiperMessageError(false)
        setPiper((previous) => ({ ...previous, state: 'starting', error: '' }))
        try {
          const response = await fetch(PIPER_INSTALL_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: '{}',
          })
          let data = null
          try { data = await response.json() } catch (_) { data = null }
          if (!response.ok || !data || data.ok !== true) {
            throw new Error((data && data.error) || 'HTTP ' + response.status)
          }
          applyPiperStatus(data)
        } catch (error) {
          setPiper((previous) => ({
            ...previous,
            state: 'error',
            error: (error && error.message) || t('voice.errorNetwork'),
          }))
        }
      }

      React.useEffect(() => {
        let cancelled = false
        ;(async () => {
          try {
            const data = await fetchPiperStatus()
            if (!cancelled) applyPiperStatus(data)
          } catch (error) {
            if (!cancelled) {
              setPiper((previous) => ({
                ...previous,
                state: 'error',
                error: (error && error.message) || t('voice.errorNetwork'),
              }))
            }
          }
        })()
        return () => { cancelled = true }
      }, [])

      React.useEffect(() => {
        if (piper.state !== 'downloading' && piper.state !== 'extracting') return undefined
        let cancelled = false
        const timer = setInterval(async () => {
          try {
            const data = await fetchPiperStatus()
            if (!cancelled) applyPiperStatus(data)
          } catch (error) {
            if (!cancelled) {
              setPiper((previous) => ({
                ...previous,
                state: 'error',
                error: (error && error.message) || t('voice.errorNetwork'),
              }))
            }
          }
        }, 700)
        return () => {
          cancelled = true
          clearInterval(timer)
        }
      }, [piper.state])

      React.useEffect(() => {
        if (piper.state !== 'ready' || !piper.model || piper.model.kind !== 'command') return
        const key = String(piper.model.id || '') + '|' + String(piper.model.program || '')
        if (!key || piperAppliedRef.current === key) return
        piperAppliedRef.current = key
        if (ensurePiperModel(piper.model)) {
          setPiperMessage(t('voice.piperAutoSuccess'))
          setPiperMessageError(false)
        }
      }, [piper.state, piper.model])

      function applyPiperMediumStatus(data) {
        setPiperMedium({
          state: typeof data.state === 'string' ? data.state : 'idle',
          installed: data.installed === true,
          receivedBytes: Number(data.receivedBytes) || 0,
          totalBytes: Number(data.totalBytes) || 0,
          error: typeof data.error === 'string' ? data.error : '',
          model: data.model && typeof data.model === 'object' ? data.model : null,
        })
      }

      async function fetchPiperMediumStatus() {
        const response = await fetch(PIPER_MEDIUM_STATUS_URL, {
          headers: { Accept: 'application/json' },
          cache: 'no-store',
        })
        let data = null
        try { data = await response.json() } catch (_) { data = null }
        if (!response.ok || !data || data.ok !== true) {
          throw new Error((data && data.error) || 'HTTP ' + response.status)
        }
        return data
      }

      async function handlePiperMediumDownload() {
        if (
          piperMedium.state === 'checking' ||
          piperMedium.state === 'starting' ||
          piperMedium.state === 'preparing' ||
          piperMedium.state === 'installing' ||
          piperMedium.state === 'downloading' ||
          piperMedium.state === 'extracting'
        ) {
          return
        }
        setPiperMediumMessage('')
        setPiperMediumMessageError(false)
        setPiperMedium((previous) => ({ ...previous, state: 'starting', error: '' }))
        try {
          const response = await fetch(PIPER_MEDIUM_INSTALL_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: '{}',
          })
          let data = null
          try { data = await response.json() } catch (_) { data = null }
          if (!response.ok || !data || data.ok !== true) {
            throw new Error((data && data.error) || 'HTTP ' + response.status)
          }
          applyPiperMediumStatus(data)
        } catch (error) {
          setPiperMedium((previous) => ({
            ...previous,
            state: 'error',
            error: (error && error.message) || t('voice.errorNetwork'),
          }))
        }
      }

      React.useEffect(() => {
        let cancelled = false
        ;(async () => {
          try {
            const data = await fetchPiperMediumStatus()
            if (!cancelled) applyPiperMediumStatus(data)
          } catch (error) {
            if (!cancelled) {
              setPiperMedium((previous) => ({
                ...previous,
                state: 'error',
                error: (error && error.message) || t('voice.errorNetwork'),
              }))
            }
          }
        })()
        return () => { cancelled = true }
      }, [])

      React.useEffect(() => {
        if (
          piperMedium.state !== 'preparing' &&
          piperMedium.state !== 'installing' &&
          piperMedium.state !== 'downloading' &&
          piperMedium.state !== 'extracting'
        ) {
          return undefined
        }
        let cancelled = false
        const timer = setInterval(async () => {
          try {
            const data = await fetchPiperMediumStatus()
            if (!cancelled) applyPiperMediumStatus(data)
          } catch (error) {
            if (!cancelled) {
              setPiperMedium((previous) => ({
                ...previous,
                state: 'error',
                error: (error && error.message) || t('voice.errorNetwork'),
              }))
            }
          }
        }, 1000)
        return () => {
          cancelled = true
          clearInterval(timer)
        }
      }, [piperMedium.state])

      React.useEffect(() => {
        if (
          piperMedium.state !== 'ready' ||
          !piperMedium.model ||
          piperMedium.model.kind !== 'command'
        ) {
          return
        }
        const key =
          String(piperMedium.model.id || '') + '|' + String(piperMedium.model.program || '')
        if (!key || piperMediumAppliedRef.current === key) return
        piperMediumAppliedRef.current = key
        if (ensurePiperMediumModel(piperMedium.model)) {
          setPiperMediumMessage(t('voice.piperMediumSuccess'))
          setPiperMediumMessageError(false)
        }
      }, [piperMedium.state, piperMedium.model])

      React.useEffect(() => {
        if (typeof document === 'undefined') return undefined
        const root = dialogRef.current
        if (!root) return undefined
        const previous = document.activeElement
        const target =
          root.querySelector('input[name="ttsName"]') ||
          root.querySelector('button, input, select, textarea')
        if (target && typeof target.focus === 'function') target.focus()
        return () => {
          if (
            previous &&
            previous.isConnected !== false &&
            typeof previous.focus === 'function'
          ) {
            try { previous.focus() } catch (_) {}
          }
        }
      }, [])

      React.useEffect(() => {
        if (typeof document === 'undefined') return undefined
        const onKeyDown = (event) => {
          if (event.isComposing) return
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            onClose()
            return
          }
          if (event.key !== 'Tab') return
          const root = dialogRef.current
          if (!root) return
          const focusable = root.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
          )
          if (focusable.length === 0) return
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          const active = document.activeElement
          if (event.shiftKey) {
            if (active === first || !root.contains(active)) {
              event.preventDefault()
              last.focus()
            }
          } else if (active === last || !root.contains(active)) {
            event.preventDefault()
            first.focus()
          }
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [])

      function update(key, value) {
        setDraft((current) => ({ ...current, [key]: value }))
        setFormError('')
      }

      function startAdd() {
        setDraft(emptyDraft())
        setFormError('')
        setDeletingId('')
      }

      function startEdit(model) {
        setDraft({
          mode: 'edit',
          id: model.id,
          name: model.name,
          kind: model.kind,
          baseUrl: model.kind === 'openai' ? model.baseUrl : '',
          model: model.kind === 'openai' ? model.model : '',
          voice: model.voice || '',
          apiKey: model.kind === 'openai' ? model.apiKey : '',
          speed: model.kind === 'openai' ? String(model.speed ?? 1) : '',
          timeoutSec: String(model.timeoutSec ?? 120),
          program: model.kind === 'command' ? model.program : '',
          argsText: model.kind === 'command' ? model.args.join('\n') : '',
          cwd: model.kind === 'command' ? model.cwd || '' : '',
          stdin: model.kind === 'command' ? model.stdin === true : false,
        })
        setFormError('')
        setListError('')
        setDeletingId('')
      }

      function handleSave(event) {
        event.preventDefault()
        let saved
        try {
          saved = prepareCustomTtsModel(draft, t, editing ? draft.id : null)
        } catch (error) {
          setFormError((error && error.message) || t('voice.errorStorage'))
          return
        }
        if (!editing && models.length >= MAX_CUSTOM_TTS_MODELS) {
          setFormError(t('voice.errorTooManyModels'))
          return
        }
        const next = editing
          ? models.map((model) => (model.id === saved.id ? saved : model))
          : [...models, saved]
        const result = onCommit(next, CUSTOM_VOICE_PREFIX + saved.id)
        if (!result || result.ok !== true) {
          setFormError((result && result.error) || t('voice.errorStorage'))
          return
        }
        onClose()
      }

      function handleDelete(id) {
        const next = models.filter((model) => model.id !== id)
        const result = onCommit(next)
        if (!result || result.ok !== true) {
          setListError((result && result.error) || t('voice.errorStorage'))
          return
        }
        setListError('')
        setDeletingId('')
        if (editing && draft.id === id) setDraft(emptyDraft())
      }

      const header = h(
        'div',
        { className: 'idea-refiner-head' },
        h(
          'div',
          { className: 'idea-refiner-heading' },
          h('span', { className: 'idea-refiner-spark', 'aria-hidden': true }, '🔊'),
          h('span', { className: 'idea-refiner-title' }, t('voice.modelsTitle')),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'idea-refiner-close',
            title: t('voice.closeModels'),
            'aria-label': t('voice.closeModels'),
            onClick: onClose,
          },
          '✕',
        ),
      )

      const recommendations = h(
        'details',
        { className: 'idea-refiner-recommend' },
        h('summary', null, t('voice.recommendTitle')),
        h('p', { className: 'idea-refiner-models-note' }, t('voice.recommendNote')),
        h(
          'ul',
          { className: 'idea-refiner-recommend-list' },
          h(
            'li',
            null,
            h('strong', null, 'Kokoro-FastAPI'),
            ' — ',
            t('voice.recommendKokoro'),
          ),
          h(
            'li',
            null,
            h('strong', null, 'Piper'),
            ' — ',
            t('voice.recommendPiper'),
          ),
          h(
            'li',
            null,
            h('strong', null, 'Kitten TTS'),
            ' — ',
            t('voice.recommendKitten'),
          ),
        ),
      )

      const rows = models.map((model) => {
        const meta =
          model.kind === 'openai'
            ? [t('voice.kindOpenai'), model.baseUrl, model.voice].filter(Boolean).join(' · ')
            : [t('voice.kindCommand'), model.program].filter(Boolean).join(' · ')
        const confirming = deletingId === model.id
        return h(
          'div',
          { key: model.id, className: 'idea-refiner-model-row' },
          h(
            'div',
            { className: 'idea-refiner-model-row-info' },
            h('span', { className: 'idea-refiner-model-row-name' }, model.name),
            h('span', { className: 'idea-refiner-model-row-meta' }, meta),
          ),
          h(
            'div',
            { className: 'idea-refiner-model-row-actions' },
            confirming
              ? [
                  h(
                    'button',
                    {
                      key: 'confirm',
                      type: 'button',
                      className: 'idea-refiner-button primary',
                      onClick: () => handleDelete(model.id),
                    },
                    t('voice.confirmDelete'),
                  ),
                  h(
                    'button',
                    {
                      key: 'keep',
                      type: 'button',
                      className: 'idea-refiner-button',
                      onClick: () => setDeletingId(''),
                    },
                    t('voice.cancelDelete'),
                  ),
                ]
              : [
                  h(
                    'button',
                    {
                      key: 'edit',
                      type: 'button',
                      className: 'idea-refiner-button',
                      onClick: () => startEdit(model),
                    },
                    t('voice.editModel'),
                  ),
                  h(
                    'button',
                    {
                      key: 'delete',
                      type: 'button',
                      className: 'idea-refiner-button subtle',
                      onClick: () => setDeletingId(model.id),
                    },
                    t('voice.deleteModel'),
                  ),
                ],
          ),
        )
      })

      const listSection = h(
        'div',
        { className: 'idea-refiner-models-section' },
        h('span', { className: 'idea-refiner-models-section-title' }, t('voice.modelsListTitle')),
        rows.length > 0
          ? h('div', { className: 'idea-refiner-models-list' }, rows)
          : h('p', { className: 'idea-refiner-models-empty' }, t('voice.modelsEmpty')),
        listError
          ? h('p', { className: 'idea-refiner-error', role: 'alert' }, listError)
          : null,
      )

      const piperBusy =
        piper.state === 'checking' ||
        piper.state === 'starting' ||
        piper.state === 'downloading' ||
        piper.state === 'extracting'
      const piperPercent =
        piper.totalBytes > 0
          ? Math.min(100, Math.floor((piper.receivedBytes / piper.totalBytes) * 100))
          : 0
      const piperMB =
        (piper.receivedBytes / 1_000_000).toFixed(1) +
        ' / ' +
        (piper.totalBytes / 1_000_000).toFixed(1) +
        ' MB'
      let piperButtonLabel = t('voice.piperAutoDownload')
      if (piper.state === 'checking') piperButtonLabel = t('voice.piperAutoChecking')
      else if (piper.state === 'starting') piperButtonLabel = t('voice.piperAutoStarting')
      else if (piper.state === 'downloading') piperButtonLabel = t('voice.piperAutoProgress')
      else if (piper.state === 'extracting') piperButtonLabel = t('voice.piperAutoExtracting')
      else if (piper.state === 'ready') piperButtonLabel = t('voice.piperAutoInstalled')
      else if (piper.state === 'error') piperButtonLabel = t('voice.piperAutoRetry')
      let piperStatusText = piperMessage
      if (piper.state === 'downloading') piperStatusText = piperPercent + '% · ' + piperMB
      else if (piper.state === 'extracting') piperStatusText = t('voice.piperAutoExtracting')
      else if (piper.state === 'error') {
        piperStatusText =
          t('voice.piperAutoError') + ' ' + (piper.error || t('voice.errorNetwork'))
      } else if (piper.state === 'ready' && !piperStatusText) {
        piperStatusText = t('voice.piperAutoInstalled')
      }
      const piperStatusIsError = piper.state === 'error' || piperMessageError
      const piperBox = h(
        'div',
        { className: 'idea-refiner-piper-autodl' },
        h('span', { className: 'idea-refiner-piper-autodl-title' }, t('voice.piperAutoTitle')),
        h('p', { className: 'idea-refiner-models-note' }, t('voice.piperAutoNote')),
        piper.state === 'downloading'
          ? h('progress', {
              className: 'idea-refiner-piper-progress',
              max: piper.totalBytes || 1,
              value: piper.receivedBytes,
            })
          : null,
        h(
          'div',
          { className: 'idea-refiner-piper-autodl-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'idea-refiner-button primary',
              disabled: piperBusy || piper.state === 'ready',
              onClick: handlePiperDownload,
            },
            piperButtonLabel,
          ),
          piperStatusText
            ? h(
                'span',
                {
                  className:
                    'idea-refiner-piper-status' +
                    (piperStatusIsError ? ' idea-refiner-warning' : ''),
                  role: 'status',
                },
                piperStatusText,
              )
            : null,
        ),
        h('p', { className: 'idea-refiner-models-note' }, t('voice.piperAutoLicense')),
      )

      const piperMediumBusy =
        piperMedium.state === 'checking' ||
        piperMedium.state === 'starting' ||
        piperMedium.state === 'preparing' ||
        piperMedium.state === 'installing' ||
        piperMedium.state === 'downloading' ||
        piperMedium.state === 'extracting'
      const piperMediumPercent =
        piperMedium.totalBytes > 0
          ? Math.min(100, Math.floor((piperMedium.receivedBytes / piperMedium.totalBytes) * 100))
          : 0
      const piperMediumMB =
        (piperMedium.receivedBytes / 1_000_000).toFixed(1) +
        ' / ' +
        (piperMedium.totalBytes / 1_000_000).toFixed(1) +
        ' MB'
      let piperMediumButtonLabel = t('voice.piperMediumDownload')
      if (piperMedium.state === 'checking') {
        piperMediumButtonLabel = t('voice.piperMediumChecking')
      } else if (piperMedium.state === 'starting') {
        piperMediumButtonLabel = t('voice.piperAutoStarting')
      } else if (piperMedium.state === 'preparing') {
        piperMediumButtonLabel = t('voice.piperMediumPreparing')
      } else if (piperMedium.state === 'installing') {
        piperMediumButtonLabel = t('voice.piperMediumInstalling')
      } else if (piperMedium.state === 'downloading') {
        piperMediumButtonLabel = t('voice.piperMediumProgress')
      } else if (piperMedium.state === 'extracting') {
        piperMediumButtonLabel = t('voice.piperMediumExtracting')
      } else if (piperMedium.state === 'ready') {
        piperMediumButtonLabel = t('voice.piperMediumInstalled')
      } else if (piperMedium.state === 'error') {
        piperMediumButtonLabel = t('voice.piperMediumRetry')
      }
      let piperMediumStatusText = piperMediumMessage
      if (piperMedium.state === 'preparing') {
        piperMediumStatusText = t('voice.piperMediumPreparing')
      } else if (piperMedium.state === 'installing') {
        piperMediumStatusText = t('voice.piperMediumInstalling')
      } else if (piperMedium.state === 'downloading') {
        piperMediumStatusText = piperMediumPercent + '% · ' + piperMediumMB
      } else if (piperMedium.state === 'extracting') {
        piperMediumStatusText = t('voice.piperMediumExtracting')
      } else if (piperMedium.state === 'error') {
        piperMediumStatusText =
          t('voice.piperMediumError') +
          ' ' +
          (piperMedium.error || t('voice.errorNetwork'))
      } else if (piperMedium.state === 'ready' && !piperMediumStatusText) {
        piperMediumStatusText = t('voice.piperMediumInstalled')
      }
      const piperMediumStatusIsError =
        piperMedium.state === 'error' || piperMediumMessageError
      const piperMediumBox = h(
        'div',
        { className: 'idea-refiner-piper-autodl' },
        h(
          'span',
          { className: 'idea-refiner-piper-autodl-title' },
          t('voice.piperMediumTitle'),
        ),
        h('p', { className: 'idea-refiner-models-note' }, t('voice.piperMediumNote')),
        piperMedium.state === 'downloading'
          ? h('progress', {
              className: 'idea-refiner-piper-progress',
              max: piperMedium.totalBytes || 1,
              value: piperMedium.receivedBytes,
            })
          : piperMedium.state === 'preparing' ||
              piperMedium.state === 'installing' ||
              piperMedium.state === 'extracting'
            ? h('progress', { className: 'idea-refiner-piper-progress' })
            : null,
        h(
          'div',
          { className: 'idea-refiner-piper-autodl-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'idea-refiner-button primary',
              disabled: piperMediumBusy || piperMedium.state === 'ready',
              onClick: handlePiperMediumDownload,
            },
            piperMediumButtonLabel,
          ),
          piperMediumStatusText
            ? h(
                'span',
                {
                  className:
                    'idea-refiner-piper-status' +
                    (piperMediumStatusIsError ? ' idea-refiner-warning' : ''),
                  role: 'status',
                },
                piperMediumStatusText,
              )
            : null,
        ),
        h(
          'p',
          { className: 'idea-refiner-models-note' },
          t('voice.piperMediumLicense'),
        ),
      )

      const nameField = h(
        'label',
        { key: 'name', className: 'idea-refiner-field' },
        h('span', null, t('voice.modelName')),
        h('input', {
          name: 'ttsName',
          type: 'text',
          value: draft.name,
          maxLength: 60,
          autoComplete: 'off',
          placeholder: t('voice.modelNameHint'),
          onChange: (event) => update('name', event.target.value),
        }),
      )

      const kindField = h(
        'label',
        { key: 'kind', className: 'idea-refiner-field' },
        h('span', null, t('voice.modelKind')),
        h(
          'select',
          {
            name: 'ttsKind',
            value: draft.kind,
            onChange: (event) => update('kind', event.target.value),
          },
          h('option', { value: 'openai' }, t('voice.kindOpenai')),
          h('option', { value: 'command' }, t('voice.kindCommand')),
        ),
      )

      const openaiFields = h(
        React.Fragment,
        null,
        h('p', { className: 'idea-refiner-models-note' }, t('voice.openaiNote')),
        h(
          'label',
          { className: 'idea-refiner-field' },
          h('span', null, t('voice.baseUrl')),
          h('input', {
            name: 'ttsBaseUrl',
            type: 'text',
            value: draft.baseUrl,
            autoComplete: 'off',
            autoCapitalize: 'off',
            autoCorrect: 'off',
            spellCheck: false,
            placeholder: 'http://127.0.0.1:8880/v1',
            onChange: (event) => update('baseUrl', event.target.value),
          }),
          h('small', null, t('voice.baseUrlHint')),
        ),
        h(
          'div',
          { className: 'idea-refiner-settings-grid' },
          h(
            'label',
            { className: 'idea-refiner-field' },
            h('span', null, t('voice.modelId')),
            h('input', {
              name: 'ttsModel',
              type: 'text',
              value: draft.model,
              autoComplete: 'off',
              spellCheck: false,
              placeholder: 'tts-1',
              onChange: (event) => update('model', event.target.value),
            }),
          ),
          h(
            'label',
            { className: 'idea-refiner-field' },
            h('span', null, t('voice.voiceId')),
            h('input', {
              name: 'ttsVoice',
              type: 'text',
              value: draft.voice,
              autoComplete: 'off',
              spellCheck: false,
              placeholder: 'af_heart',
              onChange: (event) => update('voice', event.target.value),
            }),
          ),
          h(
            'label',
            { className: 'idea-refiner-field' },
            h('span', null, t('voice.apiKey')),
            h('input', {
              name: 'ttsApiKey',
              type: 'password',
              value: draft.apiKey,
              autoComplete: 'new-password',
              spellCheck: false,
              onChange: (event) => update('apiKey', event.target.value),
            }),
          ),
          h(
            'label',
            { className: 'idea-refiner-field' },
            h('span', null, t('voice.speed')),
            h('input', {
              name: 'ttsSpeed',
              type: 'text',
              inputMode: 'decimal',
              value: draft.speed,
              autoComplete: 'off',
              placeholder: '1.0',
              onChange: (event) => update('speed', event.target.value),
            }),
          ),
          h(
            'label',
            { className: 'idea-refiner-field' },
            h('span', null, t('voice.timeoutSec')),
            h('input', {
              name: 'ttsTimeout',
              type: 'number',
              min: 5,
              max: 300,
              step: 1,
              value: draft.timeoutSec,
              onChange: (event) => update('timeoutSec', event.target.value),
            }),
            h('small', null, t('voice.commandTimeoutHint')),
          ),
        ),
      )

      const commandFields = h(
        React.Fragment,
        null,
        h('p', { className: 'idea-refiner-models-note' }, t('voice.commandNote')),
        h(
          'label',
          { className: 'idea-refiner-field' },
          h('span', null, t('voice.program')),
          h('input', {
            name: 'ttsProgram',
            type: 'text',
            value: draft.program,
            autoComplete: 'off',
            spellCheck: false,
            onChange: (event) => update('program', event.target.value),
          }),
          h('small', null, t('voice.programHint')),
        ),
        h(
          'label',
          { className: 'idea-refiner-field' },
          h('span', null, t('voice.args')),
          h('textarea', {
            name: 'ttsArgs',
            rows: 6,
            value: draft.argsText,
            spellCheck: false,
            placeholder: '--text\n{text}\n--voice\n{voice}\n--out\n{output}',
            onChange: (event) => update('argsText', event.target.value),
          }),
          h('small', null, t('voice.argsHint')),
        ),
        h(
          'label',
          { className: 'idea-refiner-check' },
          h('input', {
            type: 'checkbox',
            name: 'ttsStdin',
            checked: draft.stdin === true,
            onChange: (event) => update('stdin', event.target.checked),
          }),
          h('span', null, t('voice.stdinLabel')),
        ),
        h(
          'div',
          { className: 'idea-refiner-settings-grid' },
          h(
            'label',
            { className: 'idea-refiner-field' },
            h('span', null, t('voice.voiceId')),
            h('input', {
              name: 'ttsVoice',
              type: 'text',
              value: draft.voice,
              autoComplete: 'off',
              spellCheck: false,
              onChange: (event) => update('voice', event.target.value),
            }),
          ),
          h(
            'label',
            { className: 'idea-refiner-field' },
            h('span', null, t('voice.timeoutSec')),
            h('input', {
              name: 'ttsTimeout',
              type: 'number',
              min: 5,
              max: 300,
              step: 1,
              value: draft.timeoutSec,
              onChange: (event) => update('timeoutSec', event.target.value),
            }),
          ),
          h(
            'label',
            { className: 'idea-refiner-field idea-refiner-full' },
            h('span', null, t('voice.cwd')),
            h('input', {
              name: 'ttsCwd',
              type: 'text',
              value: draft.cwd,
              autoComplete: 'off',
              spellCheck: false,
              onChange: (event) => update('cwd', event.target.value),
            }),
          ),
        ),
        h('small', null, t('voice.commandTimeoutHint')),
      )

      const form = h(
        'form',
        {
          className: 'idea-refiner-settings-form idea-refiner-models-form',
          noValidate: true,
          onSubmit: handleSave,
        },
        h(
          'p',
          { className: 'idea-refiner-models-form-title' },
          editing ? t('voice.formEditTitle') : t('voice.formAddTitle'),
        ),
        nameField,
        kindField,
        draft.kind === 'openai' ? openaiFields : commandFields,
        formError ? h('p', { className: 'idea-refiner-error', role: 'alert' }, formError) : null,
        h(
          'div',
          { className: 'idea-refiner-actions' },
          editing
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'idea-refiner-button subtle',
                  onClick: startAdd,
                },
                t('voice.cancelEdit'),
              )
            : null,
          h(
            'div',
            { className: 'idea-refiner-actions-end' },
            h(
              'button',
              { type: 'button', className: 'idea-refiner-button', onClick: onClose },
              t('settings.cancel'),
            ),
            h(
              'button',
              { type: 'submit', className: 'idea-refiner-button primary' },
              t('voice.saveModel'),
            ),
          ),
        ),
      )

      return h(
        'section',
        {
          id: 'idea-refiner-tts-models-dialog',
          ref: dialogRef,
          className: 'idea-refiner-panel idea-refiner-settings idea-refiner-models-dialog',
          role: 'dialog',
          'aria-modal': true,
          'aria-label': t('voice.modelsTitle'),
        },
        header,
        h('p', { className: 'idea-refiner-models-note' }, t('voice.modelsHint')),
        piperBox,
        piperMediumBox,
        recommendations,
        listSection,
        form,
      )
    }

    function VoiceTrigger(props) {
      const { sessionId, t } = props
      const store = getVoiceUiStore(sessionId)
      const state = useStore(store)
      const title = state.open ? t('voice.trigger.open') : t('voice.trigger.title')
      return h(
        React.Fragment,
        null,
        h('style', { key: 'idea-refiner-voice-style' }, CSS),
        h(
          'button',
          {
            type: 'button',
            className: 'idea-refiner-trigger idea-refiner-voice-trigger',
            title,
            'aria-label': t('voice.trigger') + ' — ' + title,
            'aria-expanded': state.open,
            'aria-controls': state.open ? 'idea-refiner-voice-panel' : undefined,
            onClick: () => {
              const current = store.get()
              const nextOpen = !current.open
              store.set({
                open: nextOpen,
                openCount: nextOpen ? current.openCount + 1 : current.openCount,
              })
            },
          },
          h('span', { 'aria-hidden': true }, '🎙'),
          h('span', null, t('voice.trigger')),
        ),
      )
    }

    function VoicePanel(props) {
      const { sessionId, t, useDocumentPortal } = props
      const store = getVoiceUiStore(sessionId)
      const ui = useStore(store)
      if (!ui.open) return null
      return h(VoiceSession, {
        key: sessionId + ':' + ui.openCount,
        sessionId,
        t,
        useDocumentPortal,
        onClose: () => {
          const current = store.get()
          store.set({ ...current, open: false })
        },
      })
    }

    function VoiceSession(props) {
      const { sessionId, t, useDocumentPortal, onClose } = props
      const Portal = useDocumentPortal()
      const mountedRef = React.useRef(true)
      const mediaRef = React.useRef(null)
      const recordingTokenRef = React.useRef(0)
      const transcribeControllerRef = React.useRef(null)
      const voiceRef = React.useRef(null)
      const speechControllerRef = React.useRef(null)
      const turnRef = React.useRef(null)
      const speechActiveRef = React.useRef(false)
      const spokenTextRef = React.useRef('')
      const speechEndedAtRef = React.useRef(0)
      const recStateRef = React.useRef('idle')
      const turnStateRef = React.useRef('idle')
      const [recState, setRecState] = React.useState('idle')
      const [turnState, setTurnState] = React.useState('idle')
      const [speechActive, setSpeechActive] = React.useState(false)
      const [transcript, setTranscript] = React.useState('')
      const [assistantCaption, setAssistantCaption] = React.useState('')
      const [error, setError] = React.useState('')
      const [providerInfo, setProviderInfo] = React.useState(null)
      const [voiceName, setVoiceName] = React.useState('')
      const [voicesLoaded, setVoicesLoaded] = React.useState(false)
      const [ttsSupported, setTtsSupported] = React.useState(true)
      const [pendingSend, setPendingSend] = React.useState('')
      const [sessionBusy, setSessionBusy] = React.useState(false)
      const [ttsModels, setTtsModels] = React.useState(() => customTtsModels)
      const [voiceChoice, setVoiceChoice] = React.useState(() =>
        resolveVoiceChoice(loadVoiceChoice(), customTtsModels),
      )
      const [neuralStatus, setNeuralStatus] = React.useState('idle')
      const [neuralStage, setNeuralStage] = React.useState('idle')
      const [modelsOpen, setModelsOpen] = React.useState(false)
      const voiceChoiceRef = React.useRef(voiceChoice)
      const ttsModelsRef = React.useRef(ttsModels)
      const speechSlotActiveRef = React.useRef({ system: false, neural: false })
      const playbackContextRef = React.useRef(null)
      const [wakeStatus, setWakeStatus] = React.useState('off')
      const wakeStatusRef = React.useRef('off')
      const wakeRef = React.useRef(null)
      const wakeStartTokenRef = React.useRef(0)
      const wakeQueueRef = React.useRef([])
      const wakeProcessingRef = React.useRef(false)
      const wakeTranscribeControllerRef = React.useRef(null)
      const wakeResumeAfterModelsRef = React.useRef(false)
      const selectedProvider = voiceProviderForChoice(voiceChoice, ttsModels)
      const providerKey = selectedProvider ? JSON.stringify(selectedProvider) : 'system'

      const ensurePlaybackContext = () => {
        if (typeof window === 'undefined') return null
        if (!playbackContextRef.current) {
          const AudioCtor = window.AudioContext || window.webkitAudioContext
          if (!AudioCtor) return null
          try {
            playbackContextRef.current = new AudioCtor()
          } catch (_) {
            return null
          }
        }
        const ctx = playbackContextRef.current
        if (ctx && ctx.state === 'suspended') {
          try {
            const resumed = ctx.resume()
            if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {})
          } catch (_) {}
        }
        return ctx
      }

      if (!speechControllerRef.current) {
        const notifySpeechActive = (slot, active) => {
          speechSlotActiveRef.current[slot] = active
          const combined = Boolean(
            speechSlotActiveRef.current.system || speechSlotActiveRef.current.neural,
          )
          const wasActive = speechActiveRef.current
          speechActiveRef.current = combined
          if (wasActive && !combined) speechEndedAtRef.current = Date.now()
          if (mountedRef.current) setSpeechActive(combined)
        }
        const systemController = createSpeechController({
          getVoice: () => voiceRef.current,
          onActiveChange: (active) => notifySpeechActive('system', active),
          onError: (code) => {
            if (!mountedRef.current) return
            setError(code === 'novoice' ? t('voice.errorTtsVoice') : t('voice.errorTts'))
          },
        })
        const neuralController = createNeuralSpeechController({
          getProvider: () =>
            voiceProviderForChoice(voiceChoiceRef.current, ttsModelsRef.current),
          getAudioContext: ensurePlaybackContext,
          onActiveChange: (active) => notifySpeechActive('neural', active),
          onStage: (stage) => {
            if (mountedRef.current) setNeuralStage(stage)
          },
          onError: (error) => {
            if (!mountedRef.current) return
            const message = error && error.message ? error.message : ''
            setError(t('voice.errorLocalTts') + (message ? ' ' + message : ''))
            voiceChoiceRef.current = 'system'
            setVoiceChoice('system')
          },
        })
        speechControllerRef.current = {
          system: systemController,
          neural: neuralController,
          enqueue(text) {
            if (voiceChoiceRef.current === 'system') {
              systemController.enqueue(text)
              return
            }
            if (!voiceProviderForChoice(voiceChoiceRef.current, ttsModelsRef.current)) {
              if (mountedRef.current) setError(t('voice.errorModelMissing'))
              systemController.enqueue(text)
              return
            }
            neuralController.enqueue(text)
          },
          stop() {
            systemController.stop()
            neuralController.stop()
          },
          isActive() {
            return systemController.isActive() || neuralController.isActive()
          },
        }
      }

      const enqueueSpeech = (text) => {
        const value = String(text || '').trim()
        if (!value) return
        const normalized = normalizeVoiceWakeText(value)
        if (normalized) {
          spokenTextRef.current = (spokenTextRef.current + normalized).slice(-3200)
        }
        speechControllerRef.current.enqueue(value)
      }

      const updateRecState = (value) => {
        recStateRef.current = value
        if (mountedRef.current) setRecState(value)
      }
      const updateTurnState = (value) => {
        turnStateRef.current = value
        if (mountedRef.current) setTurnState(value)
      }
      const updateWakeStatus = (value) => {
        wakeStatusRef.current = value
        if (mountedRef.current) setWakeStatus(value)
      }

      const cleanupVoiceTurn = (turn) => {
        if (!turn) return
        turn.active = false
        if (turn.finishTimer) {
          clearTimeout(turn.finishTimer)
          turn.finishTimer = null
        }
        if (turn.unsubEvents) {
          try { turn.unsubEvents() } catch (_) {}
          turn.unsubEvents = null
        }
        if (turn.unsubSession) {
          try { turn.unsubSession() } catch (_) {}
          turn.unsubSession = null
        }
      }

      const maybeFinishTurn = () => {
        const turn = turnRef.current
        if (!turn || !turn.active || !turn.finished) return
        const controller = speechControllerRef.current
        if (speechActiveRef.current || (controller && controller.isActive())) return
        cleanupVoiceTurn(turn)
        turnRef.current = null
        updateTurnState('idle')
      }

      const appendAssistantText = (turn, sourceId, text) => {
        if (!turn.active || !text) return false
        if (turn.lastTextSource && turn.lastTextSource !== sourceId) {
          if (turn.raw && !/\n$/.test(turn.raw)) turn.raw += '\n'
        }
        turn.raw += text
        turn.lastTextSource = sourceId
        return true
      }

      const advanceTurnSpeech = (turn) => {
        const sanitized = speechTextFromMarkdown(turn.raw)
        const cursor = Math.min(turn.speechCursor, sanitized.length)
        const ready = takeSpeechReady(sanitized.slice(cursor))
        if (ready.consumed > 0) {
          turn.speechCursor = cursor + ready.consumed
          if (!turn.readingPaused) {
            for (const sentence of ready.sentences) {
              for (const piece of splitSpeechChunk(
                sentence,
                voiceChoiceRef.current === 'system' ? 180 : 90,
              )) {
                enqueueSpeech(piece)
              }
            }
          }
        } else {
          turn.speechCursor = cursor
        }
        turn.sanitized = sanitized
        if (mountedRef.current) {
          setAssistantCaption((previous) => (previous === sanitized ? previous : sanitized))
        }
      }

      const flushTurnSpeech = (turn) => {
        const sanitized = speechTextFromMarkdown(turn.raw)
        const cursor = Math.min(turn.speechCursor, sanitized.length)
        const remainder = sanitized.slice(cursor).trim()
        if (remainder && !turn.readingPaused) {
          for (const piece of splitSpeechChunk(
            remainder,
            voiceChoiceRef.current === 'system' ? 180 : 90,
          )) {
            enqueueSpeech(piece)
          }
        }
        turn.speechCursor = sanitized.length
        turn.sanitized = sanitized
        if (mountedRef.current) {
          setAssistantCaption((previous) => (previous === sanitized ? previous : sanitized))
        }
      }

      const processTurnSnapshot = (turn, source) => {
        if (!turn.active) return
        const snapshot = source.getSnapshot()
        const entries = snapshot && Array.isArray(snapshot.entries) ? snapshot.entries : []
        const fresh = []
        for (let i = entries.length - 1; i >= 0; i--) {
          const entry = entries[i]
          if (!entry || !entry.event || entry.event.seq <= turn.baseline) break
          fresh.push(entry)
        }
        fresh.reverse()
        let added = false
        for (const entry of fresh) {
          if (!turn.active) break
          const event = entry.event
          if (entry.type === 'transient' && event.type === 'assistant/live-chunk') {
            const key = String(event.data && event.data.attemptId) + ':' + event.seq
            if (turn.seenTransient.has(key)) continue
            turn.seenTransient.add(key)
            const chunk = event.data && event.data.chunk
            if (!chunk || typeof chunk !== 'object') continue
            const attemptId = String(event.data.attemptId)
            if (!turn.attemptBlocks.has(attemptId)) turn.attemptBlocks.set(attemptId, new Map())
            const blocks = turn.attemptBlocks.get(attemptId)
            if (chunk.type === 'block-start') {
              blocks.set(chunk.index, chunk.blockType)
            } else if (chunk.type === 'text-delta') {
              if (blocks.get(chunk.index) !== 'text') continue
              if (typeof chunk.text !== 'string' || !chunk.text) continue
              if (appendAssistantText(turn, attemptId + ':' + chunk.index, chunk.text)) added = true
            }
          } else if (entry.type === 'event' && event.type === 'assistant/message') {
            if (turn.seenFinal.has(event.seq)) continue
            turn.seenFinal.add(event.seq)
            const text = extractAssistantText(event.data && event.data.message)
            if (!text || isAssistantTextAlreadySpoken(turn.raw, text)) continue
            if (appendAssistantText(turn, 'final:' + event.seq, text)) added = true
          }
        }
        if (added) {
          if (turnStateRef.current !== 'receiving') updateTurnState('receiving')
          advanceTurnSpeech(turn)
        }
      }

      const sendTranscript = async (text) => {
        if (!mountedRef.current) return
        if (!sessionsService) {
          updateRecState('idle')
          setError(t('voice.errorNoSession'))
          return
        }
        let binding
        try {
          binding = sessionsService.binding(sessionId)
        } catch (_) {
          binding = null
        }
        if (!binding || !binding.session || !binding.eventSource) {
          updateRecState('idle')
          setError(t('voice.errorNoSession'))
          return
        }
        const before = binding.session.getSnapshot()
        if (before && before.running) {
          updateRecState('idle')
          setPendingSend(text)
          return
        }
        const previous = turnRef.current
        if (previous) {
          cleanupVoiceTurn(previous)
          turnRef.current = null
        }
        speechControllerRef.current.stop()
        setPendingSend('')
        setError('')
        const source = binding.eventSource
        const baseline = maxDurableSeq(source.getSnapshot().entries)
        const turn = {
          active: true,
          baseline,
          startedRunning: false,
          finished: false,
          raw: '',
          sanitized: '',
          speechCursor: 0,
          lastTextSource: '',
          readingPaused: false,
          seenTransient: new Set(),
          seenFinal: new Set(),
          attemptBlocks: new Map(),
          unsubEvents: null,
          unsubSession: null,
          finishTimer: null,
        }
        turnRef.current = turn
        updateTurnState('waiting')
        updateRecState('sending')
        turn.unsubEvents = source.subscribe(() => {
          if (!turn.active) return
          try {
            processTurnSnapshot(turn, source)
          } catch (_) {
            if (mountedRef.current) setError(t('voice.errorGeneric'))
          }
        })
        turn.unsubSession = binding.session.subscribe(() => {
          if (!turn.active) return
          const snapshot = binding.session.getSnapshot()
          if (snapshot && snapshot.running) {
            turn.startedRunning = true
            if (turn.finished) {
              turn.finished = false
              if (turn.finishTimer) {
                clearTimeout(turn.finishTimer)
                turn.finishTimer = null
              }
            }
            return
          }
          if (!turn.startedRunning || turn.finished) return
          turn.finished = true
          if (turn.finishTimer) clearTimeout(turn.finishTimer)
          turn.finishTimer = setTimeout(() => {
            turn.finishTimer = null
            if (!turn.active) return
            processTurnSnapshot(turn, source)
            flushTurnSpeech(turn)
            maybeFinishTurn()
          }, 200)
        })
        try {
          const result = await binding.session.prompt([{ type: 'text', text }], 'queue')
          if (!result || result.ok !== true) {
            const detail = result && result.error && (result.error.message || result.error.code)
            throw new Error(detail || '')
          }
          if (!turn.active || !mountedRef.current) return
          updateRecState('idle')
        } catch (error) {
          if (!turn.active) return
          cleanupVoiceTurn(turn)
          turnRef.current = null
          speechControllerRef.current.stop()
          updateRecState('idle')
          updateTurnState('idle')
          if (mountedRef.current) {
            const message = error && error.message ? error.message : ''
            setError(t('voice.errorSend') + (message ? ' ' + message : ''))
          }
        }
      }

      const interruptTurn = () => {
        const turn = turnRef.current
        if (turn) {
          cleanupVoiceTurn(turn)
          turnRef.current = null
        }
        speechControllerRef.current.stop()
        updateTurnState('idle')
        if (mountedRef.current) setError('')
        const binding = sessionsService && sessionsService.binding(sessionId)
        if (!binding || !binding.session) return
        try {
          if (!binding.session.getSnapshot().running) return
          Promise.resolve(binding.session.cancel())
            .then((result) => {
              if (!mountedRef.current || !result || result.ok !== false) return
              const message = result.error && (result.error.message || result.error.code)
              setError(t('voice.errorGeneric') + (message ? ': ' + message : ''))
            })
            .catch((error) => {
              if (!mountedRef.current) return
              setError(t('voice.errorGeneric') + (error && error.message ? ': ' + error.message : ''))
            })
        } catch (_) {
          if (mountedRef.current) setError(t('voice.errorGeneric'))
        }
      }

      const interruptAndSend = async () => {
        const text = pendingSend
        if (!text || !mountedRef.current) return
        if (!sessionsService) {
          setError(t('voice.errorNoSession'))
          return
        }
        let binding
        try {
          binding = sessionsService.binding(sessionId)
        } catch (_) {
          binding = null
        }
        if (!binding || !binding.session) {
          setError(t('voice.errorNoSession'))
          return
        }
        setPendingSend('')
        setError('')
        updateRecState('sending')
        try {
          if (binding.session.getSnapshot().running) {
            const result = await binding.session.cancel()
            if (result && result.ok === false) {
              const detail = result.error && (result.error.message || result.error.code)
              throw new Error(detail || '')
            }
            await waitForSessionIdle(binding.session, 4000)
          }
        } catch (error) {
          if (!mountedRef.current) return
          updateRecState('idle')
          setPendingSend(text)
          const message = error && error.message ? error.message : ''
          setError(
            t('voice.errorGeneric') +
              (message && message !== 'timeout' ? ': ' + message : ''),
          )
          return
        }
        await sendTranscript(text)
      }

      const cancelPending = () => {
        setPendingSend('')
        if (mountedRef.current) setError('')
      }

      const finishRecording = async (cancel) => {
        const rec = mediaRef.current
        if (!rec) return
        mediaRef.current = null
        recordingTokenRef.current += 1
        releaseVoiceRecording(rec)
        if (cancel) {
          updateRecState('idle')
          if (mountedRef.current) setError('')
          return
        }
        let totalSamples = 0
        for (const chunk of rec.chunks) totalSamples += chunk.length
        if (!mountedRef.current) return
        if (totalSamples < Math.round(rec.sampleRate * 0.25)) {
          updateRecState('idle')
          setError(t('voice.errorEmpty'))
          return
        }
        updateRecState('transcribing')
        setError('')
        const controller = new AbortController()
        transcribeControllerRef.current = controller
        try {
          const merged = mergeAudioChunks(rec.chunks)
          const resampled = resampleTo16k(merged, rec.sampleRate)
          const wav = encodeVoiceWav(resampled)
          const response = await fetch('/idea-refiner/voice/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'audio/wav' },
            body: wav,
            signal: controller.signal,
          })
          let data = null
          try { data = await response.json() } catch (_) { data = null }
          if (controller.signal.aborted) return
          if (transcribeControllerRef.current === controller) {
            transcribeControllerRef.current = null
          }
          if (!response.ok || !data || data.ok !== true) {
            const detail =
              data && typeof data.error === 'string' && data.error
                ? data.error
                : t('voice.errorTranscribe') + ' (HTTP ' + response.status + ')'
            throw new Error(detail)
          }
          if (!mountedRef.current) return
          if (data.provider && typeof data.provider === 'object') {
            setProviderInfo({
              id: typeof data.provider.id === 'string' ? data.provider.id : '',
              name: typeof data.provider.name === 'string' ? data.provider.name : '',
              location: typeof data.provider.location === 'string' ? data.provider.location : '',
            })
          }
          const text = typeof data.text === 'string' ? data.text.trim() : ''
          if (!text) {
            updateRecState('idle')
            setError(t('voice.errorEmpty'))
            return
          }
          setTranscript(text)
          updateRecState('sending')
          await sendTranscript(text)
        } catch (err) {
          if (controller.signal.aborted) return
          if (transcribeControllerRef.current === controller) {
            transcribeControllerRef.current = null
          }
          if (!mountedRef.current) return
          updateRecState('idle')
          setError((err && err.message) || t('voice.errorTranscribe'))
        }
      }

      const cancelTranscription = () => {
        const controller = transcribeControllerRef.current
        if (controller) {
          try { controller.abort() } catch (_) {}
          transcribeControllerRef.current = null
        }
        if (recStateRef.current === 'transcribing') updateRecState('idle')
        if (mountedRef.current) setError('')
      }

      const startRecording = async () => {
        if (!mountedRef.current) return
        if (wakeStatusRef.current !== 'off') return
        if (recStateRef.current !== 'idle' || turnStateRef.current !== 'idle') return
        setError('')
        updateRecState('starting')
        const token = ++recordingTokenRef.current
        if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
          updateRecState('idle')
          setError(t('voice.errorMicUnsupported'))
          return
        }
        const AudioCtor = window.AudioContext || window.webkitAudioContext
        if (!AudioCtor) {
          updateRecState('idle')
          setError(t('voice.errorMicUnsupported'))
          return
        }
        let stream
        try {
          try {
            stream = await navigator.mediaDevices.getUserMedia({
              audio: {
                channelCount: { ideal: 1 },
                echoCancellation: { ideal: true },
                noiseSuppression: { ideal: true },
                autoGainControl: { ideal: true },
              },
              video: false,
            })
          } catch (err) {
            if (err && (err.name === 'OverconstrainedError' || err.name === 'TypeError')) {
              stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            } else {
              throw err
            }
          }
        } catch (err) {
          if (mountedRef.current && recordingTokenRef.current === token) {
            updateRecState('idle')
            setError(t(microphoneErrorKey(err)))
          }
          return
        }
        if (!mountedRef.current || recordingTokenRef.current !== token) {
          try { for (const track of stream.getTracks()) track.stop() } catch (_) {}
          return
        }
        let audioCtx
        try {
          audioCtx = new AudioCtor()
        } catch (_) {
          try { for (const track of stream.getTracks()) track.stop() } catch (__) {}
          if (mountedRef.current && recordingTokenRef.current === token) {
            updateRecState('idle')
            setError(t('voice.errorMic'))
          }
          return
        }
        let source
        let processor
        let sink
        try {
          if (audioCtx.state === 'suspended') {
            try { await audioCtx.resume() } catch (_) {}
          }
          source = audioCtx.createMediaStreamSource(stream)
          processor = audioCtx.createScriptProcessor(4096, 1, 1)
          sink = audioCtx.createGain()
          sink.gain.value = 0
          source.connect(processor)
          processor.connect(sink)
          sink.connect(audioCtx.destination)
        } catch (_) {
          try { for (const track of stream.getTracks()) track.stop() } catch (__) {}
          try { audioCtx.close() } catch (__) {}
          if (mountedRef.current && recordingTokenRef.current === token) {
            updateRecState('idle')
            setError(t('voice.errorMic'))
          }
          return
        }
        const rec = {
          stream,
          audioCtx,
          source,
          processor,
          sink,
          chunks: [],
          sampleRate: audioCtx.sampleRate || 48_000,
          closed: false,
          maxTimer: null,
        }
        mediaRef.current = rec
        processor.onaudioprocess = (event) => {
          if (rec.closed || mediaRef.current !== rec) return
          const input = event.inputBuffer.getChannelData(0)
          rec.chunks.push(new Float32Array(input))
        }
        rec.maxTimer = setTimeout(() => {
          if (mediaRef.current === rec) finishRecording(false)
        }, 60_000)
        setTranscript('')
        setAssistantCaption('')
        setError('')
        updateRecState('recording')
      }

      const pauseCurrentReading = () => {
        const turn = turnRef.current
        if (turn) turn.readingPaused = true
        if (speechControllerRef.current) speechControllerRef.current.stop()
      }

      const getCurrentSession = () => {
        if (!sessionsService) return null
        try {
          const binding = sessionsService.binding(sessionId)
          if (!binding || !binding.session) return null
          return binding.session
        } catch (_) {
          return null
        }
      }

      const waitForIdleAfterCancel = async (session) => {
        const snapshot = session.getSnapshot()
        if (!snapshot || !snapshot.running) return
        const result = await session.cancel()
        if (result && result.ok === false) {
          const detail = result.error && (result.error.message || result.error.code)
          throw new Error(detail || '')
        }
        await waitForSessionIdle(session, 4000)
      }

      const cancelForWake = async () => {
        const turn = turnRef.current
        if (turn) {
          cleanupVoiceTurn(turn)
          turnRef.current = null
        }
        if (speechControllerRef.current) speechControllerRef.current.stop()
        updateTurnState('idle')
        if (mountedRef.current) setError('')
        const session = getCurrentSession()
        if (session) await waitForIdleAfterCancel(session)
      }

      // A running turn can accept a mid-turn steer, so a wake command becomes
      // guidance for the work in progress instead of cancelling it. Sessions
      // that cannot steer fall back to cancel-then-send.
      const sendWakeInstruction = async (commandText) => {
        const command = String(commandText || '').trim()
        if (!command || !mountedRef.current) return
        setTranscript(command)
        setError('')
        const session = getCurrentSession()
        if (!session) {
          updateRecState('idle')
          setError(t('voice.errorNoSession'))
          return
        }
        pauseCurrentReading()
        const snapshot = session.getSnapshot()
        if (!snapshot || !snapshot.running) {
          await sendTranscript(command)
          return
        }
        let steerAccepted = false
        try {
          const result = await session.prompt([{ type: 'text', text: command }], 'steer')
          steerAccepted = Boolean(result && result.ok === true)
        } catch (_) {}
        if (steerAccepted) {
          const turn = turnRef.current
          if (turn) turn.readingPaused = false
          return
        }
        try {
          await waitForIdleAfterCancel(session)
        } catch (error) {
          const turn = turnRef.current
          if (turn) turn.readingPaused = false
          if (mountedRef.current) {
            const detail = error && error.message ? error.message : ''
            setError(t('voice.errorGeneric') + (detail ? ': ' + detail : ''))
          }
          return
        }
        if (!mountedRef.current) return
        await sendTranscript(command)
      }

      const handleWakeTranscript = async (text) => {
        if (!mountedRef.current || wakeStatusRef.current === 'off') return
        const raw = String(text || '').trim()
        if (!raw) return
        if (
          isLikelySpeechEcho(raw, spokenTextRef.current, {
            active: speechActiveRef.current,
            endedAgoMs: Date.now() - speechEndedAtRef.current,
          })
        ) {
          return
        }
        const parsed = parseWakeUtterance(raw)
        const command = parsed.woke && parsed.leading ? parsed.command : raw
        if (!command) return
        const stopInfo = parseWakeStopAndRest(command)
        if (stopInfo.stop) {
          pauseCurrentReading()
          try {
            await cancelForWake()
          } catch (error) {
            const detail = error && error.message ? error.message : ''
            if (mountedRef.current) {
              setError(t('voice.errorGeneric') + (detail ? ': ' + detail : ''))
            }
            return
          }
          if (stopInfo.rest) await sendWakeInstruction(stopInfo.rest)
          return
        }
        await sendWakeInstruction(command)
      }

      const processWakeQueue = async () => {
        if (wakeProcessingRef.current) return
        const session = wakeRef.current
        if (!session) return
        const wav = wakeQueueRef.current.shift()
        if (!wav) return
        wakeProcessingRef.current = true
        updateWakeStatus('transcribing')
        const controller = new AbortController()
        wakeTranscribeControllerRef.current = controller
        try {
          const response = await fetch('/idea-refiner/voice/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'audio/wav' },
            body: wav,
            signal: controller.signal,
          })
          let data = null
          try { data = await response.json() } catch (_) { data = null }
          if (controller.signal.aborted || wakeRef.current !== session) return
          if (!response.ok || !data || data.ok !== true) {
            const detail =
              data && typeof data.error === 'string' && data.error
                ? data.error
                : t('voice.errorTranscribe') + ' (HTTP ' + response.status + ')'
            throw new Error(detail)
          }
          if (data.provider && typeof data.provider === 'object' && mountedRef.current) {
            setProviderInfo({
              id: typeof data.provider.id === 'string' ? data.provider.id : '',
              name: typeof data.provider.name === 'string' ? data.provider.name : '',
              location:
                typeof data.provider.location === 'string' ? data.provider.location : '',
            })
          }
          const text = typeof data.text === 'string' ? data.text.trim() : ''
          if (text) {
            if (mountedRef.current) setError('')
            await handleWakeTranscript(text)
          }
        } catch (error) {
          if (controller.signal.aborted || wakeRef.current !== session) return
          if (mountedRef.current) {
            setError((error && error.message) || t('voice.errorTranscribe'))
          }
        } finally {
          if (wakeRef.current === session) {
            if (wakeTranscribeControllerRef.current === controller) {
              wakeTranscribeControllerRef.current = null
            }
            wakeProcessingRef.current = false
            if (wakeStatusRef.current !== 'off') updateWakeStatus('listening')
            if (wakeQueueRef.current.length > 0) void processWakeQueue()
          }
        }
      }

      const enqueueWakeAudio = (wav) => {
        wakeQueueRef.current.push(wav)
        if (wakeQueueRef.current.length > 2) wakeQueueRef.current.shift()
        void processWakeQueue()
      }

      const startWakeMode = async () => {
        if (!mountedRef.current) return
        if (wakeStatusRef.current !== 'off') return
        if (recStateRef.current !== 'idle' || pendingSend) return
        setError('')
        updateWakeStatus('starting')
        const token = ++wakeStartTokenRef.current
        if (
          typeof navigator === 'undefined' ||
          !navigator.mediaDevices ||
          typeof navigator.mediaDevices.getUserMedia !== 'function'
        ) {
          updateWakeStatus('off')
          setError(t('voice.wakeUnsupported'))
          return
        }
        const AudioCtor = window.AudioContext || window.webkitAudioContext
        if (!AudioCtor) {
          updateWakeStatus('off')
          setError(t('voice.wakeUnsupported'))
          return
        }
        let stream
        try {
          try {
            stream = await navigator.mediaDevices.getUserMedia({
              audio: {
                channelCount: { ideal: 1 },
                echoCancellation: { ideal: true },
                noiseSuppression: { ideal: true },
                autoGainControl: { ideal: true },
              },
              video: false,
            })
          } catch (err) {
            if (err && (err.name === 'OverconstrainedError' || err.name === 'TypeError')) {
              stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            } else {
              throw err
            }
          }
        } catch (err) {
          if (mountedRef.current && wakeStartTokenRef.current === token) {
            updateWakeStatus('off')
            setError(t(microphoneErrorKey(err)))
          }
          return
        }
        if (!mountedRef.current || wakeStartTokenRef.current !== token) {
          try { for (const track of stream.getTracks()) track.stop() } catch (_) {}
          return
        }
        let audioCtx
        try {
          audioCtx = new AudioCtor()
        } catch (_) {
          try { for (const track of stream.getTracks()) track.stop() } catch (__) {}
          if (mountedRef.current && wakeStartTokenRef.current === token) {
            updateWakeStatus('off')
            setError(t('voice.errorMic'))
          }
          return
        }
        let source
        let processor
        let sink
        try {
          if (audioCtx.state === 'suspended') {
            try { await audioCtx.resume() } catch (_) {}
          }
          source = audioCtx.createMediaStreamSource(stream)
          processor = audioCtx.createScriptProcessor(4096, 1, 1)
          sink = audioCtx.createGain()
          sink.gain.value = 0
          source.connect(processor)
          processor.connect(sink)
          sink.connect(audioCtx.destination)
        } catch (_) {
          try { for (const track of stream.getTracks()) track.stop() } catch (__) {}
          try { audioCtx.close() } catch (__) {}
          if (mountedRef.current && wakeStartTokenRef.current === token) {
            updateWakeStatus('off')
            setError(t('voice.errorMic'))
          }
          return
        }
        if (!mountedRef.current || wakeStartTokenRef.current !== token) {
          try { for (const track of stream.getTracks()) track.stop() } catch (_) {}
          try { audioCtx.close() } catch (_) {}
          return
        }
        const rec = {
          stream,
          audioCtx,
          source,
          processor,
          sink,
          sampleRate: audioCtx.sampleRate || 48_000,
          closed: false,
          maxTimer: null,
          vad: createWakeVad(),
        }
        wakeRef.current = rec
        wakeQueueRef.current = []
        wakeProcessingRef.current = false
        if (wakeTranscribeControllerRef.current) {
          try { wakeTranscribeControllerRef.current.abort() } catch (_) {}
          wakeTranscribeControllerRef.current = null
        }
        processor.onaudioprocess = (event) => {
          if (rec.closed || wakeRef.current !== rec) return
          if (wakeStatusRef.current === 'off') return
          const input = event.inputBuffer.getChannelData(0)
          const result = rec.vad.push(input, rec.sampleRate)
          if (result.type !== 'end') return
          if (result.speechMs < rec.vad.minSpeechMs()) return
          const merged = mergeAudioChunks(result.chunks)
          const resampled = resampleTo16k(merged, rec.sampleRate)
          enqueueWakeAudio(encodeVoiceWav(resampled))
        }
        updateWakeStatus('listening')
      }

      const stopWakeMode = () => {
        wakeStartTokenRef.current += 1
        const controller = wakeTranscribeControllerRef.current
        wakeTranscribeControllerRef.current = null
        if (controller) {
          try { controller.abort() } catch (_) {}
        }
        const rec = wakeRef.current
        wakeRef.current = null
        if (rec) releaseVoiceRecording(rec)
        wakeQueueRef.current = []
        wakeProcessingRef.current = false
        wakeStatusRef.current = 'off'
        if (mountedRef.current) setWakeStatus('off')
        const turn = turnRef.current
        if (turn) turn.readingPaused = false
      }

      const handleVoiceChoiceChange = (event) => {
        const value = event.target.value
        if (!isVoiceChoiceKey(value)) return
        if (
          value.startsWith(CUSTOM_VOICE_PREFIX) &&
          !customTtsModelForChoice(value, ttsModelsRef.current)
        ) {
          return
        }
        if (
          recStateRef.current !== 'idle' ||
          turnStateRef.current !== 'idle' ||
          speechActiveRef.current
        ) {
          return
        }
        if (speechControllerRef.current) speechControllerRef.current.stop()
        voiceChoiceRef.current = value
        setVoiceChoice(value)
        setError('')
        saveVoiceChoice(value)
        const nextProvider = voiceProviderForChoice(value, ttsModelsRef.current)
        if (value === 'system' || !nextProvider) setNeuralStatus('idle')
        else setNeuralStatus('preparing')
      }

      const commitTtsModels = (next, nextSelection) => {
        try {
          saveTtsModels(next)
        } catch (_) {
          return { ok: false, error: t('voice.errorStorage') }
        }
        const desired =
          nextSelection === undefined ? voiceChoiceRef.current : nextSelection
        const resolved = resolveVoiceChoice(desired, next)
        const nextProvider = voiceProviderForChoice(resolved, next)
        ttsModelsRef.current = next
        setTtsModels(next)
        voiceChoiceRef.current = resolved
        setVoiceChoice(resolved)
        saveVoiceChoice(resolved)
        if (resolved === 'system' || !nextProvider) setNeuralStatus('idle')
        else setNeuralStatus('preparing')
        return { ok: true }
      }

      const stopTestSpeech = () => {
        if (speechControllerRef.current) speechControllerRef.current.stop()
      }

      React.useEffect(() => {
        if (typeof window === 'undefined') return undefined
        const synth = window.speechSynthesis
        if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
          setTtsSupported(false)
          setVoicesLoaded(true)
          return undefined
        }
        let cancelled = false
        const load = () => {
          if (cancelled) return
          try {
            const voices = typeof synth.getVoices === 'function' ? synth.getVoices() || [] : []
            const chosen = pickLocalSpeechVoice(voices)
            voiceRef.current = chosen
            setVoiceName(chosen && chosen.name ? chosen.name : '')
            if (voices.length > 0) setVoicesLoaded(true)
          } catch (_) {
            setVoicesLoaded(true)
          }
        }
        load()
        const retry = setTimeout(load, 700)
        const finish = setTimeout(() => {
          load()
          if (!cancelled) setVoicesLoaded(true)
        }, 1800)
        if (typeof synth.addEventListener === 'function') {
          synth.addEventListener('voiceschanged', load)
        } else if ('onvoiceschanged' in synth) {
          synth.onvoiceschanged = load
        }
        return () => {
          cancelled = true
          clearTimeout(retry)
          clearTimeout(finish)
          try {
            if (typeof synth.removeEventListener === 'function') {
              synth.removeEventListener('voiceschanged', load)
            } else if ('onvoiceschanged' in synth) {
              synth.onvoiceschanged = null
            }
          } catch (_) {}
        }
      }, [])

      React.useEffect(() => {
        voiceChoiceRef.current = voiceChoice
      }, [voiceChoice])

      React.useEffect(() => {
        ttsModelsRef.current = ttsModels
      }, [ttsModels])

      React.useEffect(() => {
        if (voiceChoice === 'system') {
          setNeuralStatus('idle')
          return undefined
        }
        if (!selectedProvider) {
          // The selected custom model disappeared (for example after another
          // tab cleared storage). Fall back to the first remaining model or
          // the system voice; the plugin bundles no TTS model of its own.
          const fallback = defaultVoiceChoice(ttsModelsRef.current)
          voiceChoiceRef.current = fallback
          setVoiceChoice(fallback)
          saveVoiceChoice(fallback)
          setNeuralStatus('idle')
          return undefined
        }
        if (selectedProvider.kind === 'command') {
          // Local commands have no prepare handshake owned by the plugin;
          // their config is already validated. Calling /tts/prepare here only
          // repeated static validation and could leave this label stuck while
          // the command itself worked on the first test.
          setNeuralStatus('ready')
          return undefined
        }
        let cancelled = false
        const controller = new AbortController()
        setNeuralStatus('preparing')
        fetch('/idea-refiner/voice/tts/prepare', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ provider: selectedProvider }),
          signal: controller.signal,
        })
          .then(async (response) => {
            let data = null
            try {
              data = await response.json()
            } catch (_) {}
            if (!response.ok || !data || data.ok !== true) {
              throw new Error((data && data.error) || 'HTTP ' + response.status)
            }
            return data
          })
          .then(() => {
            if (!cancelled && mountedRef.current) setNeuralStatus('ready')
          })
          .catch((error) => {
            if (cancelled || !mountedRef.current) return
            if (error && error.name === 'AbortError') return
            setNeuralStatus('idle')
            voiceChoiceRef.current = 'system'
            setVoiceChoice('system')
            const message = error && error.message ? error.message : ''
            setError(t('voice.errorLocalFallback') + (message ? ' ' + message : ''))
          })
        return () => {
          cancelled = true
          try { controller.abort() } catch (_) {}
        }
      }, [voiceChoice, providerKey])

      React.useEffect(() => {
        mountedRef.current = true
        return () => {
          mountedRef.current = false
          stopWakeMode()
          recordingTokenRef.current += 1
          const rec = mediaRef.current
          mediaRef.current = null
          if (rec) releaseVoiceRecording(rec)
          if (transcribeControllerRef.current) {
            try { transcribeControllerRef.current.abort() } catch (_) {}
            transcribeControllerRef.current = null
          }
          const turn = turnRef.current
          turnRef.current = null
          if (turn) cleanupVoiceTurn(turn)
          if (speechControllerRef.current) speechControllerRef.current.stop()
          const ctx = playbackContextRef.current
          playbackContextRef.current = null
          if (ctx) {
            try {
              const closing = ctx.close()
              if (closing && typeof closing.catch === 'function') closing.catch(() => {})
            } catch (_) {}
          }
        }
      }, [])

      // Opening the voice panel is the only action needed: start the local
      // wake listener immediately so there is no Start/Done/Send click step.
      React.useEffect(() => {
        void startWakeMode()
      }, [])

      React.useEffect(() => {
        if (modelsOpen) return
        const turn = turnRef.current
        if (turn) turn.readingPaused = false
        if (!wakeResumeAfterModelsRef.current) return
        wakeResumeAfterModelsRef.current = false
        if (
          mountedRef.current &&
          wakeStatusRef.current === 'off' &&
          recStateRef.current === 'idle'
        ) {
          void startWakeMode()
        }
      }, [modelsOpen])

      React.useEffect(() => {
        if (!sessionsService) return undefined
        let binding
        try {
          binding = sessionsService.binding(sessionId)
        } catch (_) {
          binding = null
        }
        const session = binding && binding.session
        if (!session) return undefined
        let cancelled = false
        const update = () => {
          if (!cancelled) setSessionBusy(Boolean(session.getSnapshot().running))
        }
        update()
        const unsubscribe = session.subscribe(update)
        return () => {
          cancelled = true
          try { unsubscribe() } catch (_) {}
        }
      }, [sessionId])

      React.useEffect(() => {
        if (!speechActive) maybeFinishTurn()
      }, [speechActive])

      let statusText = t('voice.ready')
      let statusDot = ''
      if (recState === 'starting') {
        statusText = t('voice.starting')
      } else if (recState === 'recording') {
        statusText = t('voice.recording')
        statusDot = 'recording'
      } else if (recState === 'transcribing') {
        statusText = t('voice.transcribing')
      } else if (recState === 'sending') {
        statusText = t('voice.sending')
      } else if (speechActive && voiceChoice !== 'system' && neuralStage === 'generating') {
        statusText = t('voice.customSynthesizing')
      } else if (speechActive) {
        statusText = t('voice.speaking')
        statusDot = 'speaking'
      } else if (turnState === 'waiting') {
        statusText = t('voice.waiting')
      } else if (turnState === 'receiving') {
        statusText = t('voice.working')
      } else if (sessionBusy) {
        statusText = t('voice.assistantBusy')
      }

      const showCaptions =
        Boolean(transcript) ||
        Boolean(assistantCaption) ||
        turnState !== 'idle' ||
        recState !== 'idle'
      const asrLabel =
        t('voice.asrProvider') +
        (providerInfo && providerInfo.name ? providerInfo.name : t('voice.providerUnknown'))
      const isSystemVoice = voiceChoice === 'system'
      const ttsWarning =
        isSystemVoice && (!ttsSupported || (voicesLoaded && !voiceName))
      const ttsStatusText = isSystemVoice
        ? !ttsSupported
          ? t('voice.ttsUnsupported')
          : !voicesLoaded
            ? t('voice.ttsLoading')
            : voiceName
              ? t('voice.ttsVoice') + voiceName
              : t('voice.errorTtsVoice')
        : neuralStatus === 'ready'
          ? t('voice.customReady')
          : t('voice.customPreparing')
      const voicePickLocked =
        recState !== 'idle' || turnState !== 'idle' || speechActive
      const manageModelsLocked = recState !== 'idle' || Boolean(pendingSend)
      const wakeOn = wakeStatus !== 'off'
      const wakeText =
        wakeStatus === 'starting'
          ? t('voice.wakeStarting')
          : wakeStatus === 'transcribing'
            ? t('voice.wakeTranscribing')
            : wakeStatus === 'listening'
              ? speechActive
                ? t('voice.wakeBargeInHint')
                : t('voice.wakeListening')
              : t('voice.wakeHint')
      const wakeButtonDisabled =
        wakeStatus === 'starting' ||
        (!wakeOn && (recState !== 'idle' || Boolean(pendingSend)))
      const wakeToggle = h(
        'div',
        { className: 'idea-refiner-voice-wake' + (wakeOn ? ' on' : '') },
        h(
          'button',
          {
            type: 'button',
            className: 'idea-refiner-button' + (wakeOn ? '' : ' subtle'),
            disabled: wakeButtonDisabled,
            'aria-pressed': wakeOn,
            onClick: () => {
              ensurePlaybackContext()
              if (wakeStatusRef.current !== 'off') stopWakeMode()
              else void startWakeMode()
            },
          },
          wakeOn ? t('voice.wakeStop') : t('voice.wakeStart'),
        ),
        h('span', { className: 'idea-refiner-voice-wake-text' }, wakeText),
      )

      const controls = []
      if (recState === 'idle' && turnState === 'idle') {
        if (speechActive) {
          controls.push(
            h(
              'button',
              {
                key: 'stop-reading',
                type: 'button',
                className: 'idea-refiner-button',
                onClick: stopTestSpeech,
              },
              t('voice.stopReading'),
            ),
          )
        } else if (pendingSend) {
          controls.push(
            h(
              'button',
              {
                key: 'send-pending',
                type: 'button',
                className: 'idea-refiner-button primary idea-refiner-voice-primary',
                onClick: () => {
                  ensurePlaybackContext()
                  interruptAndSend()
                },
              },
              t(sessionBusy ? 'voice.interruptAndSend' : 'voice.sendRecognized'),
            ),
            h(
              'button',
              {
                key: 'cancel-pending',
                type: 'button',
                className: 'idea-refiner-button subtle',
                onClick: cancelPending,
              },
              t('voice.cancelSend'),
            ),
          )
        } else {
          if (wakeStatus === 'off') {
            controls.push(
              h(
                'button',
                {
                  key: 'start',
                  type: 'button',
                  className: 'idea-refiner-button primary idea-refiner-voice-primary',
                  onClick: () => {
                    ensurePlaybackContext()
                    startRecording()
                  },
                },
                h('span', { 'aria-hidden': true }, '🎙'),
                h('span', null, t('voice.start')),
              ),
            )
          }
          if (voiceChoice !== 'system' || (ttsSupported && voiceName)) {
            controls.push(
              h(
                'button',
                {
                  key: 'test-voice',
                  type: 'button',
                  className: 'idea-refiner-button subtle',
                  title: t('voice.testPhrase'),
                  onClick: () => {
                    ensurePlaybackContext()
                    if (mountedRef.current) setError('')
                    enqueueSpeech(t('voice.testPhrase'))
                  },
                },
                t('voice.testVoice'),
              ),
            )
          }
        }
      } else if (recState === 'starting') {
        controls.push(
          h(
            'button',
            {
              key: 'starting',
              type: 'button',
              className: 'idea-refiner-button primary idea-refiner-voice-primary',
              disabled: true,
            },
            h('span', { className: 'idea-refiner-spinner', 'aria-hidden': true }),
            h('span', null, t('voice.starting')),
          ),
        )
      } else if (recState === 'recording') {
        controls.push(
          h(
            'button',
            {
              key: 'stop',
              type: 'button',
              className:
                'idea-refiner-button primary idea-refiner-voice-primary recording',
              onClick: () => {
                ensurePlaybackContext()
                finishRecording(false)
              },
            },
            h('span', { 'aria-hidden': true }, '■'),
            h('span', null, t('voice.stop')),
          ),
          h(
            'button',
            {
              key: 'cancel-recording',
              type: 'button',
              className: 'idea-refiner-button subtle',
              onClick: () => finishRecording(true),
            },
            t('voice.cancelRecording'),
          ),
        )
      } else if (recState === 'transcribing') {
        controls.push(
          h(
            'button',
            {
              key: 'transcribing',
              type: 'button',
              className: 'idea-refiner-button primary idea-refiner-voice-primary',
              disabled: true,
            },
            h('span', { className: 'idea-refiner-spinner', 'aria-hidden': true }),
            h('span', null, t('voice.transcribing')),
          ),
          h(
            'button',
            {
              key: 'cancel-transcribing',
              type: 'button',
              className: 'idea-refiner-button subtle',
              onClick: cancelTranscription,
            },
            t('settings.cancel'),
          ),
        )
      } else if (recState === 'sending') {
        controls.push(
          h(
            'button',
            {
              key: 'sending',
              type: 'button',
              className: 'idea-refiner-button primary idea-refiner-voice-primary',
              disabled: true,
            },
            h('span', { className: 'idea-refiner-spinner', 'aria-hidden': true }),
            h('span', null, t('voice.sending')),
          ),
        )
      } else if (turnState !== 'idle') {
        controls.push(
          h(
            'button',
            {
              key: 'interrupt',
              type: 'button',
              className: 'idea-refiner-button',
              onClick: interruptTurn,
            },
            t('voice.interrupt'),
          ),
        )
      }

      return h(
        React.Fragment,
        null,
        h(
          'section',
          {
            id: 'idea-refiner-voice-panel',
            className:
              'idea-refiner-panel idea-refiner-dock-panel idea-refiner-voice-panel',
            'aria-label': t('voice.panelTitle'),
          },
          h(
            'div',
            { className: 'idea-refiner-head' },
            h(
              'div',
              { className: 'idea-refiner-heading' },
              h('span', { className: 'idea-refiner-spark', 'aria-hidden': true }, '🎙'),
              h('span', { className: 'idea-refiner-title' }, t('voice.panelTitle')),
              h('span', { className: 'idea-refiner-badge' }, t('voice.badge')),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'idea-refiner-close',
                title: t('voice.close'),
                'aria-label': t('voice.close'),
                onClick: onClose,
              },
              '×',
            ),
          ),
        h(
          'div',
          {
            className: 'idea-refiner-voice-status',
            role: 'status',
            'aria-live': 'polite',
          },
          h('span', {
            className: 'idea-refiner-voice-dot' + (statusDot ? ' ' + statusDot : ''),
            'aria-hidden': true,
          }),
          h('span', null, statusText),
        ),
        h(
          'p',
          { className: 'idea-refiner-hint' },
          recState === 'recording'
            ? t('voice.recordingHint') + ' ' + t('voice.recordingLimit')
            : wakeStatus !== 'off'
              ? t('voice.wakeHint')
              : t('voice.hint'),
        ),
        pendingSend && sessionBusy
          ? h(
              'p',
              { className: 'idea-refiner-warning', role: 'status' },
              t('voice.errorBusy'),
            )
          : null,
        error ? h('p', { className: 'idea-refiner-error', role: 'alert' }, error) : null,
        showCaptions
          ? h(
              'div',
              { className: 'idea-refiner-voice-captions' },
              transcript
                ? h(
                    'div',
                    null,
                    h(
                      'span',
                      { className: 'idea-refiner-voice-caption-label' },
                      t('voice.transcriptLabel'),
                    ),
                    h(
                      'span',
                      { className: 'idea-refiner-voice-caption' },
                      transcript,
                    ),
                  )
                : null,
              h(
                'div',
                null,
                h(
                  'span',
                  { className: 'idea-refiner-voice-caption-label' },
                  t('voice.answerLabel'),
                ),
                h(
                  'span',
                  {
                    className:
                      'idea-refiner-voice-caption' +
                      (assistantCaption ? '' : ' muted'),
                  },
                  assistantCaption || t('voice.noAnswer'),
                ),
              ),
            )
          : null,
        h('div', { className: 'idea-refiner-voice-controls' }, ...controls),
        wakeToggle,
        h(
          'div',
          { className: 'idea-refiner-voice-meta' },
          h('span', null, asrLabel),
          h(
            'label',
            { className: 'idea-refiner-voice-picker' },
            h('span', null, t('voice.voiceLabel')),
            h(
              'select',
              {
                value: voiceChoice,
                disabled: voicePickLocked,
                'aria-label': t('voice.voiceLabel'),
                onChange: handleVoiceChoiceChange,
              },
              ttsModels.length > 0
                ? h(
                    'optgroup',
                    { label: t('voice.customGroup') },
                    ...ttsModels.map((model) =>
                      h(
                        'option',
                        {
                          key: CUSTOM_VOICE_PREFIX + model.id,
                          value: CUSTOM_VOICE_PREFIX + model.id,
                        },
                        model.name,
                      ),
                    ),
                  )
                : null,
              h('option', { value: 'system' }, t('voice.optionSystem')),
            ),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'idea-refiner-button subtle idea-refiner-voice-manage',
              disabled: manageModelsLocked,
              'aria-haspopup': 'dialog',
              onClick: () => {
                if (manageModelsLocked) return
                if (wakeStatusRef.current !== 'off') {
                  wakeResumeAfterModelsRef.current = true
                  stopWakeMode()
                }
                const turn = turnRef.current
                if (turn) turn.readingPaused = true
                if (speechControllerRef.current) speechControllerRef.current.stop()
                setError('')
                setModelsOpen(true)
              },
            },
            t('voice.manageModels'),
          ),
          h(
            'span',
            { className: ttsWarning ? 'idea-refiner-warning' : undefined },
            ttsStatusText,
          ),
        ),
        ttsModels.length === 0
          ? h('p', { className: 'idea-refiner-hint' }, t('voice.noModelsHint'))
          : null,
        h(
          'p',
          { className: 'idea-refiner-voice-privacy' },
          t('voice.audioNote'),
        ),
        ),
        modelsOpen && Portal
          ? h(
              Portal,
              { key: 'idea-refiner-tts-models-portal' },
              h(
                React.Fragment,
                null,
                h('style', { key: 'idea-refiner-tts-models-style' }, CSS),
                h(
                  'div',
                  {
                    className: 'idea-refiner-settings-backdrop',
                    onClick: (event) => {
                      if (event.target === event.currentTarget) setModelsOpen(false)
                    },
                  },
                  h(LocalTtsModelsDialog, {
                    key: 'idea-refiner-tts-models-dialog',
                    t,
                    models: ttsModels,
                    onCommit: commitTtsModels,
                    onClose: () => {
                      if (mountedRef.current) setModelsOpen(false)
                    },
                  }),
                ),
              ),
            )
          : null,
      )
    }

    return {
      inject: ['slots', 'locale', 'sessions'],
      apply(ctx) {
        sessionsService = ctx.sessions
        ctx.effect(() => ctx.locale.register(NS, dictionaries))
        ctx.slots.inject('conversation.input.right', () =>
          ctx.slots.register(
            {
              name: 'conversation.input.right',
              id: 'idea-refiner',
              order: 30,
              locale: NS,
            },
            Trigger,
          ),
        )
        ctx.slots.inject('conversation.input.dock', () =>
          ctx.slots.register(
            {
              name: 'conversation.input.dock',
              id: 'idea-refiner',
              order: 25,
              locale: NS,
            },
            Panel,
          ),
        )
        ctx.slots.inject('conversation.input.dock', () =>
          ctx.slots.register(
            {
              name: 'conversation.input.dock',
              id: 'idea-refiner-settings',
              order: 24,
              locale: NS,
            },
            SettingsPanel,
          ),
        )
        ctx.slots.inject('conversation.input.right', () =>
          ctx.slots.register(
            {
              name: 'conversation.input.right',
              id: 'idea-refiner-voice',
              order: 31,
              locale: NS,
            },
            VoiceTrigger,
          ),
        )
        ctx.slots.inject('conversation.input.dock', () =>
          ctx.slots.register(
            {
              name: 'conversation.input.dock',
              id: 'idea-refiner-voice',
              order: 26,
              locale: NS,
            },
            VoicePanel,
          ),
        )
        ctx.effect(() => () => {
          for (const controller of requests.values()) {
            try { controller.abort() } catch (_) {}
          }
          requests.clear()
          stores.clear()
          settingsUiStores.clear()
          voiceUiStores.clear()
          sessionsService = null
        })
      },
    }
  },
})
