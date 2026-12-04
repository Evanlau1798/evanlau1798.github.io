export type Locale = 'en' | 'zh-TW';

export interface LocalizedText {
  en: string;
  'zh-TW': string;
}

export interface MindsetStep {
  num: string;
  title: LocalizedText;
  body: LocalizedText;
  metric: string;
}

export interface ProjectProofPoint {
  slug: string;
  name: string;
  kind: 'original' | 'fork';
  focus: LocalizedText;
  oneLiner: LocalizedText;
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
    metaTitle: 'Evan Lau — Systems & Developer Tooling',
    metaDescription:
      'Evan Lau (@Evanlau1798) — Systems-oriented software developer and open-source contributor in Taiwan.',
    heroPill: 'Evan Lau · Taiwan',
    heroLine1: 'Dig underneath.',
    heroLine2: 'Build real tools.',
    heroSub: 'Systems-oriented developer & open-source contributor turning curiosity and friction into fast software.',
    heroPrimary: 'About me',
    heroSecondary: 'GitHub',
    heroSpec: 'C# / .NET · TypeScript · Python · C++ · Rust · Swift',
    dossierTitle: 'evanlau1798.com / dossier',
    dossierRows: [
      { k: 'IDENTITY', v: 'Independent systems & tooling developer' },
      { k: 'APPROACH', v: 'Research constraints first, verify behavior empirically' },
      { k: 'FOCUS', v: 'AI agent hosts, runtime diagnostics, GPU & native apps' },
      { k: 'OPEN SOURCE', v: 'Original tools, maintained forks, merged upstream fixes' },
    ],
    nav: {
      mindset: 'Approach',
      work: 'Work',
      upstream: 'Upstream',
      contact: 'Connect',
    },
    mindset: {
      eyebrow: '01 — APPROACH',
      line1: 'Driven by curiosity,',
      line2: 'never locked to one stack.',
    },
    work: {
      eyebrow: '02 — IN PRACTICE',
      line1: 'Snapshots of ideas,',
      line2: 'not fixed boundaries.',
      sub: 'Ideas evolve fast. Here are six recent tools built from real friction.',
    },
    upstream: {
      eyebrow: '03 — UPSTREAM',
      line1: 'Fix the root cause.',
      line2: 'Send it upstream.',
      sub: 'Verified patches merged directly into external open-source projects.',
    },
    now: {
      label: 'NOW · DEC 2026',
      text: 'Focusing on local-first AI agent hosts, heterogeneous GPU & native desktop performance, and root-cause upstream contributions.',
    },
    labels: {
      original: 'Original',
      fork: 'Maintained Fork',
      repo: 'Repository',
      docs: 'Docs',
      releases: 'Releases',
      merged: 'Merged',
      switchLang: '繁中',
      switchLangHref: '/zh-TW/',
      themeDark: 'Dark',
      themeLight: 'Light',
      palettePlaceholder: 'Jump to section, project, or action...',
      paletteEmpty: 'No matching items.',
      footerRight: 'Static Astro · Human & Agent Ready',
    },
  },
  'zh-TW': {
    metaTitle: 'Evan Lau — 系統工程與開發者工具',
    metaDescription: 'Evan Lau（@Evanlau1798）— 來自台灣的系統導向軟體開發者與開源貢獻者。',
    heroPill: 'Evan Lau · Taiwan',
    heroLine1: '深入底層，',
    heroLine2: '把想法做成工具。',
    heroSub: '來自台灣的系統導向開發者與開源貢獻者，順著好奇心與真實痛點跨語言打造務實軟體。',
    heroPrimary: '認識我',
    heroSecondary: 'GitHub',
    heroSpec: 'C# / .NET · TypeScript · Python · C++ · Rust · Swift',
    dossierTitle: 'evanlau1798.com / 個人側寫',
    dossierRows: [
      { k: '定位', v: '系統導向軟體開發者與開源貢獻者' },
      { k: '方法', v: '先拆解底層限制，再以真實行為驗證假設' },
      { k: '重心', v: '本機 AI Agent 設施、執行期診斷、GPU 與跨平台原生' },
      { k: '開源', v: '自有工具、深度維護 Fork 與已合併上游修正' },
    ],
    nav: {
      mindset: '思維',
      work: '切片',
      upstream: '上游',
      contact: '聯絡',
    },
    mindset: {
      eyebrow: '01 — 思考與實作',
      line1: '由好奇心驅動，',
      line2: '不鎖死在單一技術棧。',
    },
    work: {
      eyebrow: '02 — 實踐切片',
      line1: '想法落地的切片，',
      line2: '而不是我的邊界。',
      sub: '靈感會快速演進；這裡挑出六個由真實問題催生的近期工具。',
    },
    upstream: {
      eyebrow: '03 — 上游貢獻',
      line1: '找到根因，',
      line2: '直接回饋上游。',
      sub: '已實際合併至外部開源專案的系統與穩定度修正。',
    },
    now: {
      label: 'NOW · 2026.12',
      text: '目前聚焦於原生本機 AI Agent 執行基礎設施、異質 GPU 與跨平台桌面效能，以及聚焦的上游系統貢獻。',
    },
    labels: {
      original: '自有專案',
      fork: '維護 Fork',
      repo: '原始碼',
      docs: '文件',
      releases: '發行版',
      merged: '已合併',
      switchLang: 'EN',
      switchLangHref: '/',
      themeDark: '深色',
      themeLight: '淺色',
      palettePlaceholder: '搜尋章節、專案或快捷操作...',
      paletteEmpty: '找不到相符項目。',
      footerRight: '純靜態建置 · 支援人類與 AI Agent',
    },
  },
} as const;

export const MINDSET_STEPS: MindsetStep[] = [
  {
    num: '01 / 03',
    title: {
      en: 'Open the hood before patching',
      'zh-TW': '先打開底層，不急著修表面',
    },
    body: {
      en: 'When a runtime hides its state or hits a performance wall, I trace memory bounds, protocols, and OS behavior first.',
      'zh-TW': '遇到黑盒執行期、相容性障礙或效能瓶頸時，先看清記憶體界線、協定與作業系統的真實限制。',
    },
    metric: 'LAYER 0 · ROOT CAUSE',
  },
  {
    num: '02 / 03',
    title: {
      en: 'Follow the problem across stacks',
      'zh-TW': '想法對了，就跨語言快速落地',
    },
    body: {
      en: 'Projects move quickly once a hypothesis clicks — C#, TypeScript, Python, Swift, C++, or Rust, whichever layer fits best.',
      'zh-TW': '只要假設成立便迅速實作；不拘泥固定框架，哪個語言與原生平台最適合問題層級就用哪個。',
    },
    metric: '6 LANGUAGES · MULTI-OS',
  },
  {
    num: '03 / 03',
    title: {
      en: 'Prove behavior, ship usable software',
      'zh-TW': '用真實行為驗收，交付可用工具',
    },
    body: {
      en: 'Keep trust boundaries deterministic, stay honest about unknowns, and package work cleanly so others can actually run it.',
      'zh-TW': '把信任邊界交給確定性邏輯，坦承未驗證處，同時顧好安裝、原生介面與上游回饋。',
    },
    metric: 'EMPIRICAL · DETERMINISTIC',
  },
];

export const PROJECTS: ProjectProofPoint[] = [
  {
    slug: 'pgpmint',
    name: 'PGPMint',
    kind: 'original',
    focus: { en: 'GPU / Cross-Platform', 'zh-TW': 'GPU / 跨平台原生' },
    oneLiner: {
      en: 'GPU-accelerated OpenPGP v4 (Ed25519) vanity Key ID generator with native WinUI 3, SwiftUI, and Avalonia apps plus CLI.',
      'zh-TW': '跨平台 GPU OpenPGP v4（Ed25519）自訂 Key ID 產生工具，提供 WinUI 3、SwiftUI、Avalonia 原生介面與 CLI。',
    },
    stack: ['C# / .NET', 'Vulkan · Metal · OpenCL · DX12', 'Native Desktop'],
    repoUrl: 'https://github.com/Evanlau1798/PGPMint',
    releasesUrl: 'https://github.com/Evanlau1798/PGPMint/releases/latest',
  },
  {
    slug: 'union-mcp',
    name: 'union-mcp',
    kind: 'original',
    focus: { en: 'Agent Infrastructure', 'zh-TW': 'Agent 基礎設施' },
    oneLiner: {
      en: 'Native Windows MCP host enforcing SHA-256 document reading gates and durable SQLite receipts across restarts.',
      'zh-TW': 'Windows 原生本機 MCP Host，寫入前強制驗證規範讀取並透過 SQLite 保存跨重啟操作回執。',
    },
    stack: ['TypeScript', 'Node.js · node:sqlite', '22 Fixed MCP Tools'],
    repoUrl: 'https://github.com/Evanlau1798/union-mcp',
  },
  {
    slug: 'codex-chatgpt-web',
    name: 'codex-chatgpt-web',
    kind: 'fork',
    focus: { en: 'Agent Bridge', 'zh-TW': 'Agent 橋接' },
    oneLiner: {
      en: 'Maintained Enhanced fork adding retained sessions, native tool bridging, deterministic lifecycles, and multi-OS builds.',
      'zh-TW': '長期維護的 Enhanced Fork，強化工作階段保留、原生工具橋接、確定性生命週期與三平台發行。',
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
    focus: { en: 'Runtime Diagnostics', 'zh-TW': '執行期診斷' },
    oneLiner: {
      en: 'Windows MCP server exposing 80 WPF-native tools for visual trees, bindings, layout, MVVM, and fail-closed mutations.',
      'zh-TW': '提供 80 項 WPF 原生診斷工具的 MCP Server，涵蓋視覺樹、Binding、排版、MVVM 與安全執行期操作。',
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
    focus: { en: 'Dev Tooling', 'zh-TW': '開發者工具' },
    oneLiner: {
      en: 'Maintained fork isolating multi-editor HTTP targets, shared server lifetime, bounded deadlines, and paged test logs.',
      'zh-TW': '深度維護 Fork，補強多 Unity 編輯器 HTTP 目標隔離、共享生命週期、有界逾時與大型測試診斷分頁。',
    },
    stack: ['C# · Python', 'Multi-Editor Isolation', 'MCP'],
    repoUrl: 'https://github.com/Evanlau1798/unity-mcp',
    upstream: 'CoplayDev/unity-mcp',
  },
  {
    slug: 'nbtexplorercli',
    name: 'NBTExplorerCLI',
    kind: 'original',
    focus: { en: 'CLI / Data Formats', 'zh-TW': 'CLI / 資料格式' },
    oneLiner: {
      en: 'Offline Minecraft Java Edition world analyzer, localization pipeline, and transactional safe editor with JSON output.',
      'zh-TW': 'Minecraft Java Edition 離線世界分析、地圖翻譯管線與自動備份事務型修改 CLI，支援結構化 JSON 輸出。',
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
      'zh-TW': '於 macOS guest kext 中拆分大尺寸 IOSurface 原地映射 metadata 界線與 256 MiB 複製上限。',
    },
  },
  {
    repo: 'steelbrain/reims-vgpu',
    prNumber: 212,
    url: 'https://github.com/steelbrain/reims-vgpu/pull/212',
    language: 'Rust',
    status: 'Merged',
    summary: {
      en: 'Introduced bounded VA-API decoder context reuse across short Windows decode sessions.',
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
