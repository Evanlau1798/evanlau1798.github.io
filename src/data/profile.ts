export type Locale = 'en' | 'zh-TW';

export interface LocalizedText {
  en: string;
  'zh-TW': string;
}

export interface AboutNote {
  label: LocalizedText;
  body: LocalizedText;
}

export interface ProjectEntry {
  slug: string;
  name: string;
  kind: 'original' | 'fork';
  tag: LocalizedText;
  story: LocalizedText;
  stack: string[];
  repoUrl: string;
  siteUrl?: string;
  releasesUrl?: string;
  upstream?: string;
}

export interface UpstreamContribution {
  repo: string;
  prNumber: number;
  url: string;
  language: string;
  status: 'Merged';
  summary: LocalizedText;
}

export const SITE = {
  url: 'https://evanlau1798.com',
  name: 'Evan Lau',
  handle: '@Evanlau1798',
  location: {
    en: 'Taiwan',
    'zh-TW': '台灣',
  },
  githubUrl: 'https://github.com/Evanlau1798',
  xUrl: 'https://x.com/EvanLau1798',
  xHandle: '@EvanLau1798',
  updatedMonth: {
    en: 'Dec 2026',
    'zh-TW': '2026.12',
  },
} as const;

export const UI_COPY = {
  en: {
    metaTitle: 'Evan Lau',
    metaDescription:
      'Evan Lau (@Evanlau1798) — Independent software developer in Taiwan exploring systems, developer tools, AI agent hosts, and open source.',
    nav: {
      about: 'About',
      work: 'Work',
      upstream: 'Upstream',
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Evan Lau.',
      bio: 'An independent developer in Taiwan. Most of what I build starts from a sudden curiosity or an annoying snag — I like digging down to see how things actually work and turning that into practical tools.',
      scrollHint: 'Scroll',
    },
    now: {
      eyebrow: 'ON MY DESK · DEC 2026',
      text: 'Lately I have been spending time on native local AI agent hosts, heterogeneous GPU & cross-platform desktop performance, and sending root-cause fixes upstream when something breaks beneath me.',
    },
    about: {
      eyebrow: 'ABOUT',
      pullQuoteLead: 'I rarely stay inside one stack —',
      pullQuoteDim: 'I just follow the problem.',
      stackPrefix: 'Tools & languages I reach for:',
    },
    work: {
      eyebrow: "THINGS I'VE BUILT",
      heading: 'Recent snapshots',
      sub: 'Ideas come together quickly once a question clicks. Hover or click any item to look closer.',
    },
    upstream: {
      eyebrow: 'UPSTREAM',
      heading: 'Patches sent back',
      sub: 'When an open-source tool hits a snag underneath, I like tracing the root cause and contributing the fix back.',
    },
    closing: {
      note: 'If you want to talk systems, developer tools, or an interesting idea, feel free to reach out on GitHub or X.',
    },
    labels: {
      original: 'Original',
      fork: 'Fork',
      repo: 'GitHub',
      docs: 'Docs',
      releases: 'Releases',
      merged: 'Merged',
      switchLang: '繁中',
      switchLangHref: '/zh-TW/',
      themeDark: 'Dark',
      themeLight: 'Light',
      palettePlaceholder: 'Jump to section, project, or action...',
      paletteEmpty: 'No matching items.',
    },
  },
  'zh-TW': {
    metaTitle: 'Evan Lau',
    metaDescription:
      'Evan Lau（@Evanlau1798）— 在台灣寫程式的獨立開發者，喜歡深入系統底層並把靈感與真實痛點做成順手的工具。',
    nav: {
      about: '關於',
      work: '作品',
      upstream: '上游',
    },
    hero: {
      greeting: '你好，我是',
      name: 'Evan Lau。',
      bio: '在台灣寫程式的獨立開發者。多數作品都起於一時冒出來的念頭，或日常裡卡手的小問題——我喜歡順著它一路挖進底層，最後做出真的順手的工具。',
      scrollHint: '往下閱讀',
    },
    now: {
      eyebrow: '最近在忙的事 · 2026.12',
      text: '這陣子主要在打磨本機原生 AI Agent 工具層、研究跨平台 GPU 與桌面軟體效能，也在使用開源工具遇到底層問題時順手把修正送回上游。',
    },
    about: {
      eyebrow: '關於我',
      pullQuoteLead: '比起把自己固定在某個領域，',
      pullQuoteDim: '我更常跟著問題本身走。',
      stackPrefix: '平常順手會用到的技術：',
    },
    work: {
      eyebrow: '做過的一些東西',
      heading: '近期的幾個切片',
      sub: '很多想法一旦對了就會迅速成形。滑過或點擊左邊任何一項，可以看看當初為什麼做它。',
    },
    upstream: {
      eyebrow: '上游修正',
      heading: '順手修過的外部專案',
      sub: '平常使用別人的開源軟體時若撞到底層限制，能修的話就盡量整理乾淨送回上游。',
    },
    closing: {
      note: '如果你想聊聊系統底層、開發工具，或任何有趣的點子，歡迎在 GitHub 或 X 找到我。',
    },
    labels: {
      original: '自有',
      fork: '維護 Fork',
      repo: 'GitHub',
      docs: '文件',
      releases: '發行版',
      merged: '已合併',
      switchLang: 'EN',
      switchLangHref: '/',
      themeDark: '深色',
      themeLight: '淺色',
      palettePlaceholder: '搜尋章節、專案或快捷操作...',
      paletteEmpty: '找不到相符項目。',
    },
  },
} as const;

export const ABOUT_NOTES: AboutNote[] = [
  {
    label: { en: 'How things start', 'zh-TW': '關於靈感' },
    body: {
      en: 'Many of my projects begin as quick experiments sparked by an immediate itch — some grow into cross-platform desktop apps, while others exist simply to answer a sharp technical question.',
      'zh-TW': '很多專案都是一時起念、迅速動手做出來的；有些最後長成了跨平台桌面軟體，有些單純是為了解開當下卡住我的某個底層疑惑。',
    },
  },
  {
    label: { en: 'No framework dogma', 'zh-TW': '不拘泥工具' },
    body: {
      en: 'I do not tie myself to one language or ecosystem. Whether the problem lives in C#, TypeScript, Python, Swift, C++, or Rust, I prefer dropping straight to whichever layer fits cleanly.',
      'zh-TW': '我不太把自己綁在特定語言或框架裡。不管是 C#、TypeScript、Python、Swift、C++ 或 Rust，哪一層離問題最近就往哪一層寫。',
    },
  },
  {
    label: { en: 'Verifiable & usable', 'zh-TW': '在意真實結果' },
    body: {
      en: 'I care about knowing whether something actually works rather than assuming it does — keeping trust boundaries explicit, documenting unknowns honestly, and packaging tools others can actually install.',
      'zh-TW': '比起聽起來很厲害，我更在意東西是不是真的跑得對、邊界清不清楚，也喜歡把好用的工具整理到別人下載就能直接用。',
    },
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'pgpmint',
    name: 'PGPMint',
    kind: 'original',
    tag: { en: 'GPU · Native', 'zh-TW': 'GPU · 原生桌面' },
    story: {
      en: 'Started from wondering how fast GPU backends could search custom OpenPGP v4 (Ed25519) Key IDs — ended up shipping native WinUI 3, SwiftUI, and Avalonia apps plus a CLI across Vulkan, Metal, OpenCL, and DirectCompute.',
      'zh-TW': '一開始只是好奇用 GPU 跑 OpenPGP v4（Ed25519）自訂 Key ID 能衝多快，最後做成了橫跨 Vulkan、Metal、OpenCL、DirectCompute 與三平台原生介面的完整工具。',
    },
    stack: ['C# / .NET', 'SwiftUI · WinUI 3 · Avalonia', 'Vulkan / Metal / OpenCL'],
    repoUrl: 'https://github.com/Evanlau1798/PGPMint',
    releasesUrl: 'https://github.com/Evanlau1798/PGPMint/releases/latest',
  },
  {
    slug: 'union-mcp',
    name: 'union-mcp',
    kind: 'original',
    tag: { en: 'Agent Host', 'zh-TW': '本機 MCP Host' },
    story: {
      en: 'Grew out of frustration with AI agents skipping project rules or replaying uncertain side effects. A lightweight native Windows MCP host with SHA-256 reading gates and durable SQLite receipts.',
      'zh-TW': '因為受夠 AI Agent 常常略過規範或重送不明操作而寫的 Windows 原生本機 MCP Host，加入 SHA-256 前置閱讀閘門與 SQLite 持久化操作回執。',
    },
    stack: ['TypeScript', 'Node.js · node:sqlite', '22 Fixed MCP Tools'],
    repoUrl: 'https://github.com/Evanlau1798/union-mcp',
  },
  {
    slug: 'codex-chatgpt-web',
    name: 'codex-chatgpt-web',
    kind: 'fork',
    tag: { en: 'Enhanced Fork', 'zh-TW': '長期維護 Fork' },
    story: {
      en: 'A maintained fork of miuuyy/codex-chatgpt-web where I keep upstream releases synced while adding retained sessions, native tool bridging, deterministic lifecycles, and multi-OS packaging.',
      'zh-TW': '基於 miuuyy/codex-chatgpt-web 的長期維護分枝，持續同步上游版本並強化工作階段保留、原生工具橋接、確定性生命週期與跨平台發行。',
    },
    stack: ['TypeScript', 'Electron · Playwright', 'Upstream Sync'],
    repoUrl: 'https://github.com/Evanlau1798/codex-chatgpt-web',
    releasesUrl: 'https://github.com/Evanlau1798/codex-chatgpt-web/releases/latest',
    upstream: 'miuuyy/codex-chatgpt-web',
  },
  {
    slug: 'wpf-devtools-mcp',
    name: 'wpf-devtools-mcp',
    kind: 'original',
    tag: { en: 'Diagnostics', 'zh-TW': 'WPF 執行期診斷' },
    story: {
      en: 'Screenshots alone cannot explain a silent WPF binding error. Built an 80-tool MCP server exposing visual/logical trees, bindings, layout, and MVVM state behind fail-closed defaults.',
      'zh-TW': '單靠截圖看不出 WPF Binding 為何靜默失效，於是寫了一套 80 項原生工具的 MCP Server，直接把樹狀結構、繫結與 MVVM 狀態變成可診斷介面。',
    },
    stack: ['C# / .NET', 'WPF Internals', 'DocFX · Fail-Closed'],
    repoUrl: 'https://github.com/Evanlau1798/wpf-devtools-mcp',
    siteUrl: 'https://wpf-mcptools.evanlau1798.com/',
    releasesUrl: 'https://github.com/Evanlau1798/wpf-devtools-mcp/releases',
  },
  {
    slug: 'unity-mcp',
    name: 'unity-mcp',
    kind: 'fork',
    tag: { en: 'Maintained Fork', 'zh-TW': '深度維護 Fork' },
    story: {
      en: 'Maintained fork of CoplayDev/unity-mcp built to solve real multi-editor friction: isolated per-project HTTP targets, shared server lifetime, bounded command deadlines, and paged test diagnostics.',
      'zh-TW': '在多專案 Unity 編輯器環境裡踩出許多路由與逾時坑後維護的分枝，補強多實例 HTTP 隔離、共享生命週期、有界逾時與大型測試診斷分頁。',
    },
    stack: ['C# · Python', 'Multi-Editor Isolation', 'MCP'],
    repoUrl: 'https://github.com/Evanlau1798/unity-mcp',
    upstream: 'CoplayDev/unity-mcp',
  },
  {
    slug: 'nbtexplorercli',
    name: 'NBTExplorerCLI',
    kind: 'original',
    tag: { en: 'CLI · Formats', 'zh-TW': 'CLI · 資料格式' },
    story: {
      en: 'An offline Minecraft Java Edition world analyzer and map translation pipeline that previews edit plans, saves external backups before writing, and outputs structured JSON plus an llms.txt manual.',
      'zh-TW': 'Minecraft Java Edition 離線世界分析與冒險地圖翻譯 CLI：寫入前先產出審查計畫與外部備份，全指令輸出結構化 JSON 並附帶 llms.txt。',
    },
    stack: ['C# / .NET', 'Binary NBT · JSON', 'llms.txt'],
    repoUrl: 'https://github.com/Evanlau1798/NBTExplorerCLI',
    siteUrl: 'https://nbtcli.evanlau1798.com/',
  },
];

export const CONTRIBUTIONS: UpstreamContribution[] = [
  {
    repo: 'steelbrain/reims-vgpu',
    prNumber: 211,
    url: 'https://github.com/steelbrain/reims-vgpu/pull/211',
    language: 'C++',
    status: 'Merged',
    summary: {
      en: 'Separated in-place IOSurface metadata bounds from the 256 MiB copy-plane limit in the macOS guest kext.',
      'zh-TW': '在 macOS guest kext 中拆分大尺寸 IOSurface 原地映射 metadata 界線與 256 MiB 複製上限。',
    },
  },
  {
    repo: 'steelbrain/reims-vgpu',
    prNumber: 212,
    url: 'https://github.com/steelbrain/reims-vgpu/pull/212',
    language: 'Rust',
    status: 'Merged',
    summary: {
      en: 'Added bounded VA-API decoder context reuse across short Windows decode sessions.',
      'zh-TW': '為 Windows 短解碼工作階段引入有界 VA-API 解碼器上下文重用與回收上限。',
    },
  },
  {
    repo: 'nixi-agent/vrchat-livetranslate',
    prNumber: 84,
    url: 'https://github.com/nixi-agent/vrchat-livetranslate/pull/84',
    language: 'Python',
    status: 'Merged',
    summary: {
      en: 'Split room and credential security boundaries alongside cross-platform GUI fixes.',
      'zh-TW': '拆分房間與憑證安全邊界並修復多處跨平台桌面介面問題。',
    },
  },
  {
    repo: 'ycwei23/DyWallpaper',
    prNumber: 1,
    url: 'https://github.com/ycwei23/DyWallpaper/pull/1',
    language: 'Swift',
    status: 'Merged',
    summary: {
      en: 'Production-readiness fixes across macOS app lifecycle cleanup and error handling.',
      'zh-TW': '補齊 macOS 動態桌布應用之生命週期資源釋放與錯誤處理。',
    },
  },
];

export const CORE_STACK = ['C# / .NET', 'TypeScript', 'Python', 'C++', 'Rust', 'Swift'];
