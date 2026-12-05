export type Locale = 'en' | 'zh-TW';

export interface LocalizedText {
  en: string;
  'zh-TW': string;
}

export interface AboutNote {
  icon: 'spark' | 'layers' | 'check';
  kicker: LocalizedText;
  label: LocalizedText;
  body: LocalizedText;
}

export interface StackLayerGroup {
  scope: 'primary' | 'upstream';
  layer: LocalizedText;
  languages: string[];
}

export interface FocusArea {
  label: LocalizedText;
  href: string;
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
  area: LocalizedText;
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
} as const;

export const UI_COPY = {
  en: {
    metaTitle: 'Evan Lau',
    metaDescription:
      'Evan Lau (@Evanlau1798), a systems-oriented software developer in Taiwan building developer tools, local AI agent hosts, and cross-platform software.',
    a11y: {
      skipToContent: 'Skip to main content',
      primaryNav: 'Primary navigation',
      introRegion: 'Introduction',
      focusAreas: 'Focus areas',
      projectTabs: 'Recent projects',
      backToTop: 'Back to top',
    },
    nav: {
      about: 'About',
      work: 'Work',
      upstream: 'Upstream',
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Evan Lau.',
      bio: 'A systems-oriented software developer in Taiwan. Most things I build begin with a direct question or a snag in my own workflow. I like digging into how software behaves underneath and turning what I find into practical tools.',
      exploreWork: 'Selected work',
    },
    about: {
      eyebrow: 'ABOUT',
      pullQuoteLead: 'I rarely stay in one stack.',
      pullQuoteDim: 'I follow the problem.',
      stackPrefix: 'Main languages',
      upstreamStackPrefix: 'Upstream contributions',
    },
    work: {
      eyebrow: "THINGS I'VE BUILT",
      heading: 'Recent projects',
      sub: 'Ideas tend to move fast once a question clicks. Select any project to see why it started.',
    },
    upstream: {
      eyebrow: 'UPSTREAM',
      heading: 'Patches sent back',
      sub: 'When open-source software I use hits a bug underneath, I like tracing the cause and sending the fix upstream.',
    },
    closing: {
      note: 'If you want to talk systems, developer tools, or an idea worth exploring, you can find me on GitHub or X.',
    },
    labels: {
      original: 'Personal project',
      fork: 'Fork',
      upstreamOf: 'Fork of',
      repo: 'GitHub',
      docs: 'Docs',
      releases: 'Releases',
      merged: 'Merged',
      backToTop: 'Top',
      switchLang: '繁中',
      switchLangHref: '/zh-TW/',
      themeToDark: 'Dark mode',
      themeToLight: 'Light mode',
    },
  },
  'zh-TW': {
    metaTitle: 'Evan Lau',
    metaDescription:
      'Evan Lau（@Evanlau1798），來自台灣的系統導向軟體開發者，喜歡深入系統底層並把靈感與真實痛點做成順手的工具。',
    a11y: {
      skipToContent: '跳至主要內容',
      primaryNav: '主要導覽',
      introRegion: '個人簡介',
      focusAreas: '關注方向',
      projectTabs: '近期作品清單',
      backToTop: '回到頂部',
    },
    nav: {
      about: '關於',
      work: '作品',
      upstream: '上游',
    },
    hero: {
      greeting: '你好，我是',
      name: 'Evan Lau。',
      bio: '來自台灣的系統導向軟體開發者。多數作品都起於一時冒出來的念頭，或日常裡卡手的小問題——我喜歡順著它一路挖進底層，最後做出真的順手的工具。',
      exploreWork: '瀏覽近期作品',
    },
    about: {
      eyebrow: '關於我',
      pullQuoteLead: '比起把自己固定在某個領域，',
      pullQuoteDim: '我更常跟著問題本身走。',
      stackPrefix: '主要語言',
      upstreamStackPrefix: '上游貢獻',
    },
    work: {
      eyebrow: '做過的一些東西',
      heading: '近期做過的作品',
      sub: '很多想法一旦成形就會快速動手做。點選任一項目可查看起點與專案連結。',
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
      original: '個人專案',
      fork: '維護 Fork',
      upstreamOf: '基於',
      repo: 'GitHub',
      docs: '文件',
      releases: '發行版',
      merged: '已合併',
      backToTop: '回到頂部',
      switchLang: 'EN',
      switchLangHref: '/',
      themeToDark: '切換深色',
      themeToLight: '切換淺色',
    },
  },
} as const;

export const FOCUS_AREAS: FocusArea[] = [
  {
    label: { en: 'Cross-platform & GPU', 'zh-TW': '跨平台原生與 GPU' },
    href: '#work',
  },
  {
    label: { en: 'Local AI & MCP Hosts', 'zh-TW': '本機 AI 與 MCP 工具' },
    href: '#work',
  },
  {
    label: { en: 'Systems & Upstream Fixes', 'zh-TW': '底層除錯與上游修正' },
    href: '#upstream',
  },
];

export const ABOUT_NOTES: AboutNote[] = [
  {
    icon: 'spark',
    kicker: { en: 'Origin', 'zh-TW': '起點' },
    label: { en: 'How things start', 'zh-TW': '關於靈感' },
    body: {
      en: 'Many projects start as quick experiments to scratch an immediate itch. Some turn into desktop apps for Windows, macOS, and Linux; others simply answer a question that was nagging me.',
      'zh-TW': '很多專案都是一時起念、迅速動手做出來的；有些最後長成了跨平台桌面軟體，有些單純是為了解開當下卡住我的某個底層疑惑。',
    },
  },
  {
    icon: 'layers',
    kicker: { en: 'Approach', 'zh-TW': '做法' },
    label: { en: 'Picking the right layer', 'zh-TW': '不拘泥工具' },
    body: {
      en: 'I do not stay inside one language or framework. Depending on where the problem lives, I work in C#, TypeScript, Python, or Swift, and dive into C++ or Rust when fixing upstream code.',
      'zh-TW': '我不太把自己綁在特定語言或框架裡。視問題所在層級選用 C#、TypeScript、Python 或 Swift，修上游底層時也會直接進到 C++ 或 Rust。',
    },
  },
  {
    icon: 'check',
    kicker: { en: 'Standard', 'zh-TW': '標準' },
    label: { en: 'Checking real behavior', 'zh-TW': '在意真實結果' },
    body: {
      en: 'I prefer testing against real behavior over guessing. Keeping boundaries clear, noting what is not yet verified, and packaging tools cleanly so others can actually run them matters to me.',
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
      en: 'I wanted to see how fast GPU backends could search custom 16-hex OpenPGP v4 (Ed25519) Key IDs. It grew into native Windows, macOS, and Linux apps plus a CLI across Vulkan, Metal, OpenCL, and DirectCompute.',
      'zh-TW': '一開始只是好奇用 GPU 跑 16 位 hex 的 OpenPGP v4（Ed25519）自訂 Key ID 能衝多快，最後做成了橫跨 Vulkan、Metal、OpenCL、DirectCompute 與三平台原生介面的工具。',
    },
    stack: ['C#', '.NET', 'SwiftUI', 'WinUI 3', 'Avalonia', 'Vulkan', 'Metal', 'OpenCL'],
    repoUrl: 'https://github.com/Evanlau1798/PGPMint',
    releasesUrl: 'https://github.com/Evanlau1798/PGPMint/releases/latest',
  },
  {
    slug: 'union-mcp',
    name: 'union-mcp',
    kind: 'original',
    tag: { en: 'MCP Host', 'zh-TW': '本機 MCP Host' },
    story: {
      en: 'Built after running into AI agents that skipped project instructions or retried uncertain edits after restarts. It runs natively on Windows with SHA-256 verified reading gates and SQLite receipts.',
      'zh-TW': '因為常遇到 AI Agent 略過規範或在重啟後誤重送不明操作而寫的 Windows 原生本機 MCP Host，加入 SHA-256 前置閱讀閘門與 SQLite 持久化操作回執。',
    },
    stack: ['TypeScript', 'Node.js', 'SQLite', 'MCP'],
    repoUrl: 'https://github.com/Evanlau1798/union-mcp',
  },
  {
    slug: 'codex-chatgpt-web',
    name: 'codex-chatgpt-web',
    kind: 'fork',
    tag: { en: 'Maintained Fork', 'zh-TW': '持續維護 Fork' },
    story: {
      en: 'A maintained fork of miuuyy/codex-chatgpt-web that tracks upstream releases while keeping retained sessions, native tool bridging, stricter process lifecycles, and multi-OS builds.',
      'zh-TW': '基於 miuuyy/codex-chatgpt-web 持續維護的分枝，跟進上游版本並保留工作階段、原生工具橋接、確定性生命週期與跨平台發行。',
    },
    stack: ['TypeScript', 'Electron', 'Playwright', 'MCP'],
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
      en: 'Screenshots cannot tell you why a WPF binding failed silently. I built an MCP server that exposes visual and logical trees, bindings, layout, and MVVM state directly under fail-closed defaults.',
      'zh-TW': '單靠截圖看不出 WPF Binding 為何靜默失效，於是寫了一套直接暴露視覺／邏輯樹、Binding、排版與 MVVM 狀態的原生 MCP 診斷工具。',
    },
    stack: ['C#', '.NET', 'WPF', 'MCP', 'PowerShell'],
    repoUrl: 'https://github.com/Evanlau1798/wpf-devtools-mcp',
    siteUrl: 'https://wpf-mcptools.evanlau1798.com/',
    releasesUrl: 'https://github.com/Evanlau1798/wpf-devtools-mcp/releases',
  },
  {
    slug: 'nbtexplorercli',
    name: 'NBTExplorerCLI',
    kind: 'original',
    tag: { en: 'CLI · NBT', 'zh-TW': 'CLI · 資料格式' },
    story: {
      en: 'Translating Minecraft Java Edition adventure maps by hand breaks command blocks easily. This CLI inspects saves read-only, drafts a reviewable edit plan, backs up outside the world folder, and prints structured JSON.',
      'zh-TW': '手動翻譯 Minecraft Java Edition 冒險地圖常誤傷指令方塊；這個 CLI 先唯讀解析與產出修改計畫，寫入前自動在世界目錄外備份，並輸出結構化 JSON。',
    },
    stack: ['C#', '.NET', 'NBT', 'JSON'],
    repoUrl: 'https://github.com/Evanlau1798/NBTExplorerCLI',
    siteUrl: 'https://nbtcli.evanlau1798.com/',
  },
  {
    slug: 'unity-mcp',
    name: 'unity-mcp',
    kind: 'fork',
    tag: { en: 'Maintained Fork', 'zh-TW': '個人維護 Fork' },
    story: {
      en: 'A maintained fork of CoplayDev/unity-mcp built after hitting state leaks across multiple Unity editors sharing one HTTP host. It hardens per-request instance isolation, shared server lifetime, deadlines, and paged test diagnostics.',
      'zh-TW': '基於 CoplayDev/unity-mcp，在多個 Unity 編輯器共用同一 HTTP 伺服器時踩到狀態互相干擾而維護的分枝，強化既有多實例路由的 per-request 實例隔離、共享生命週期、有界逾時與大型測試診斷分頁。',
    },
    stack: ['C#', 'Python', 'Unity', 'MCP'],
    repoUrl: 'https://github.com/Evanlau1798/unity-mcp',
    upstream: 'CoplayDev/unity-mcp',
  },
];

export const CONTRIBUTIONS: UpstreamContribution[] = [
  {
    repo: 'steelbrain/reims-vgpu',
    prNumber: 211,
    url: 'https://github.com/steelbrain/reims-vgpu/pull/211',
    language: 'C++',
    area: { en: 'macOS kext', 'zh-TW': 'macOS 驅動' },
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
    area: { en: 'VA-API decode', 'zh-TW': 'VA-API 解碼' },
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
    area: { en: 'Auth, TLS & GUI', 'zh-TW': '安全、GUI 與音訊' },
    status: 'Merged',
    summary: {
      en: 'Hardened room auth headers, remote TLS enforcement, log redaction, atomic credential writes, and frame/rate limits alongside Windows/Linux GUI and audio fixes.',
      'zh-TW': '強化房間驗證標頭、遠端 TLS 檢查、日誌脫敏、憑據原子寫入與封包速率限制，並修復 Windows／Linux GUI 與音訊問題。',
    },
  },
  {
    repo: 'ycwei23/DyWallpaper',
    prNumber: 1,
    url: 'https://github.com/ycwei23/DyWallpaper/pull/1',
    language: 'Swift',
    area: { en: 'Codesign & tests', 'zh-TW': '簽章與測試' },
    status: 'Merged',
    summary: {
      en: 'Surfaced codesign failures and added entitlements, localization, async thread-safety fixes, bookmark persistence, and test scaffolding.',
      'zh-TW': '修正 codesign 失敗靜默略過，補齊 entitlements、在地化、非同步執行緒安全、bookmark 持久化與測試基礎架構。',
    },
  },
];

export const STACK_LAYERS: StackLayerGroup[] = [
  {
    scope: 'primary',
    layer: { en: 'Apps & CLI', 'zh-TW': '桌面與 CLI' },
    languages: ['C# / .NET', 'Swift'],
  },
  {
    scope: 'primary',
    layer: { en: 'MCP & Automation', 'zh-TW': 'MCP 與自動化' },
    languages: ['TypeScript', 'Python'],
  },
  {
    scope: 'upstream',
    layer: { en: 'Kernel & Video', 'zh-TW': '底層與驅動' },
    languages: ['C++', 'Rust'],
  },
];

export const PRIMARY_STACK = ['C# / .NET', 'TypeScript', 'Python', 'Swift'];
export const UPSTREAM_STACK = ['C++', 'Rust'];
