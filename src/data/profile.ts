export type Locale = 'en' | 'zh-TW';

export interface LocalizedText {
  en: string;
  'zh-TW': string;
}

export interface PipelineStep {
  num: string;
  title: LocalizedText;
  caption: LocalizedText;
}

export interface ProjectProofPoint {
  slug: string;
  name: string;
  kind: 'original' | 'fork';
  focus: LocalizedText;
  oneLiner: LocalizedText;
  highlights: { en: string[]; 'zh-TW': string[] };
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
    metaTitle: 'Evan Lau — Systems, Tooling & Performance',
    metaDescription:
      'Evan Lau (@Evanlau1798) — Systems-oriented software developer and open-source contributor in Taiwan building developer tools, AI agent infrastructure, and cross-platform software.',
    heroBadge: 'TAIWAN · INDEPENDENT SYSTEMS BUILDER',
    heroTitleLine1: 'Dig beneath',
    heroTitleLine2: 'the abstraction.',
    heroLead:
      'I am Evan Lau. Ideas start from real friction or curiosity — I follow them down to the right layer and ship fast, verifiable software.',
    heroCtaPrimary: 'Explore work',
    heroCanvasTitle: 'EXPLORATION TOPOLOGY',
    heroCanvasHint: 'Click any layer to jump',
    nav: {
      mindset: 'Mindset',
      gpu: 'GPU & Native',
      agents: 'Agent Infra',
      tooling: 'Tooling',
      upstream: 'Upstream',
      now: 'Now',
    },
    mindset: {
      eyebrow: '01 / PERSONAL IDENTITY',
      heading: 'Driven by curiosity, not locked to a single stack.',
      summary:
        'Projects come and go quickly as new questions appear. What stays constant is tracing how software actually behaves underneath and turning that understanding into usable tools.',
    },
    chapters: {
      gpu: {
        eyebrow: '02 / HARDWARE & NATIVE PERFORMANCE',
        heading: 'Pushing compute to the metal, natively on every OS.',
        subtitle:
          'Exploring heterogeneous GPU backends and algorithm specialization while keeping native desktop polish.',
        demoLabel: 'VANITY KEY SEARCH · ILLUSTRATIVE VISUALIZER',
        targetPrefixLabel: 'TARGET PREFIX',
        backendLabel: 'BACKEND',
        uiLabel: 'NATIVE UI',
      },
      agents: {
        eyebrow: '03 / AI AGENT INFRASTRUCTURE',
        heading: 'Deterministic boundaries for local AI agents.',
        subtitle:
          'Bridging models to real Windows environments with reading gates, durable receipts, and clean session lifecycles.',
        gateLabel: 'EXECUTION CONTRACT · LIVE FLOW',
      },
      tooling: {
        eyebrow: '04 / DIAGNOSTICS & DEVELOPER TOOLING',
        heading: 'Making opaque runtimes inspectable and safe to edit.',
        subtitle:
          'Framework-native diagnostics, isolated multi-instance bridges, and transactional offline data tools.',
      },
      upstream: {
        eyebrow: '05 / UPSTREAM OPEN SOURCE',
        heading: 'Root-cause fixes merged back into the ecosystem.',
        subtitle: 'Verified patches merged directly into external C++, Rust, Python, and Swift repositories.',
      },
      now: {
        eyebrow: '06 / NOW & CONNECT',
        heading: 'What pulls my attention right now.',
      },
    },
    labels: {
      original: 'Original',
      fork: 'Maintained Fork',
      repo: 'GitHub',
      docs: 'Docs',
      releases: 'Releases',
      merged: 'Merged',
      copyUrl: 'Copy URL',
      copied: 'Copied',
      switchLang: '繁體中文',
      switchLangHref: '/zh-TW/',
      themeDark: 'Dark',
      themeLight: 'Light',
      cmdHint: 'Quick jump',
      palettePlaceholder: 'Jump to chapter, project, or action...',
      paletteEmpty: 'No matching items.',
      footerNote: 'Pure static Astro build · human & agent readable',
    },
  },
  'zh-TW': {
    metaTitle: 'Evan Lau — 系統工程、開發者工具與效能探索',
    metaDescription:
      'Evan Lau（@Evanlau1798）的個人網站：來自台灣的系統導向軟體開發者與開源貢獻者，專注開發者工具、AI Agent 基礎設施、底層效能與跨平台軟體。',
    heroBadge: 'TAIWAN · 系統導向軟體開發者',
    heroTitleLine1: '深入抽象層之下，',
    heroTitleLine2: '把想法做成系統。',
    heroLead:
      '我是 Evan Lau。作品往往始於一個直接的好奇或工作流痛點——我順著問題下潛到合適的系統層級，快速驗證並做出真的好用的工具。',
    heroCtaPrimary: '瀏覽探索章節',
    heroCanvasTitle: '探索維度拓撲',
    heroCanvasHint: '點擊節點直達對應章節',
    nav: {
      mindset: '特質',
      gpu: 'GPU 與原生',
      agents: 'Agent 設施',
      tooling: '開發工具',
      upstream: '上游貢獻',
      now: '近況',
    },
    mindset: {
      eyebrow: '01 / 個人特質',
      heading: '由好奇心驅動，不把自己綁死在單一技術棧。',
      summary:
        '專案會隨著新靈感快速演進；真正代表我的不是某個固定產品，而是先看懂底層原理、用實測驗證假設，再快速落地成可用工具的習慣。',
    },
    chapters: {
      gpu: {
        eyebrow: '02 / 底層效能與跨平台原生',
        heading: '把算力推向硬體邊界，同時守住三平台原生體驗。',
        subtitle: '結合異質 GPU 運算與演算法特化，並為 Windows、macOS、Linux 打造各自原生桌面介面。',
        demoLabel: 'VANITY KEY 搜尋視覺化示意',
        targetPrefixLabel: '目標前綴',
        backendLabel: '運算後端',
        uiLabel: '原生介面',
      },
      agents: {
        eyebrow: '03 / AI AGENT 基礎設施',
        heading: '為本機 AI Agent 建立確定性的執行邊界。',
        subtitle: '透過前置閱讀閘門、持久化操作回執與清晰的工作階段生命週期，讓模型可靠接入真實環境。',
        gateLabel: '執行契約動態流程',
      },
      tooling: {
        eyebrow: '04 / 執行期診斷與開發者工具',
        heading: '讓黑盒執行期變得可觀察、可隔離、可安全修改。',
        subtitle: '從 WPF 樹狀診斷、多實例 Unity 路由隔離到事務型離線資料修改工具。',
      },
      upstream: {
        eyebrow: '05 / 上游開源貢獻',
        heading: '找出根因，將修正直接回饋上游專案。',
        subtitle: '已實際合併至外部 C++、Rust、Python 與 Swift 開源專案的修正紀錄。',
      },
      now: {
        eyebrow: '06 / 此刻關注與聯絡',
        heading: '目前正投入的探索方向。',
      },
    },
    labels: {
      original: '自有專案',
      fork: '維護 Fork',
      repo: 'GitHub',
      docs: '文件',
      releases: '發行版',
      merged: '已合併',
      copyUrl: '複製網址',
      copied: '已複製',
      switchLang: 'English',
      switchLangHref: '/',
      themeDark: '深色',
      themeLight: '淺色',
      cmdHint: '快速跳轉',
      palettePlaceholder: '搜尋章節、專案或快捷操作...',
      paletteEmpty: '找不到相符項目。',
      footerNote: '純靜態 Astro 建置 · 同時支援人類與 AI Agent 讀取',
    },
  },
} as const;

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    num: '01',
    title: { en: 'Friction or Spark', 'zh-TW': '痛點或靈感' },
    caption: {
      en: 'Notice an opaque runtime, clumsy workflow, or performance wall.',
      'zh-TW': '察覺黑盒狀態、卡頓工作流或效能天花板。',
    },
  },
  {
    num: '02',
    title: { en: 'Dig Underneath', 'zh-TW': '拆解底層' },
    caption: {
      en: 'Inspect memory bounds, protocols, and OS limits before coding.',
      'zh-TW': '動手前先釐清記憶體界線、協定與系統限制。',
    },
  },
  {
    num: '03',
    title: { en: 'Build Fast', 'zh-TW': '快速落地' },
    caption: {
      en: 'Pick C#, TypeScript, Python, Swift, C++, or Rust — whatever fits.',
      'zh-TW': '依問題層級選最適合的語言與執行環境快速實作。',
    },
  },
  {
    num: '04',
    title: { en: 'Verify & Ship', 'zh-TW': '實證交付' },
    caption: {
      en: 'Keep trust boundaries deterministic and deliver usable software.',
      'zh-TW': '以真實行為驗收，打包成順手工具或回饋上游。',
    },
  },
];

export const PROJECTS: ProjectProofPoint[] = [
  {
    slug: 'pgpmint',
    name: 'PGPMint',
    kind: 'original',
    focus: { en: 'GPU / Cross-Platform', 'zh-TW': 'GPU / 跨平台原生' },
    oneLiner: {
      en: 'Cross-platform GPU OpenPGP v4 (Ed25519) vanity Key ID generator with native desktop apps and CLI.',
      'zh-TW': '跨平台 GPU OpenPGP v4（Ed25519）自訂 Key ID 產生工具，附三平台原生介面與 CLI。',
    },
    highlights: {
      en: [
        '4 GPU compute backends: Vulkan, OpenCL, Metal, DirectCompute',
        'Native UI per OS: WinUI 3, SwiftUI/AppKit, Avalonia',
        'Cross-platform CLI with calibrated power tiers & Git signing flow',
      ],
      'zh-TW': [
        '支援 Vulkan、OpenCL、Metal、DirectCompute 四種 GPU 後端',
        'Windows（WinUI 3）、macOS（SwiftUI）、Linux（Avalonia）原生介面',
        '附跨平台 CLI、功耗檔位校正與 Git 簽章匯出流程',
      ],
    },
    stack: ['C# / .NET', 'SwiftUI', 'WinUI 3', 'Avalonia', 'Vulkan / Metal'],
    repoUrl: 'https://github.com/Evanlau1798/PGPMint',
    releasesUrl: 'https://github.com/Evanlau1798/PGPMint/releases/latest',
  },
  {
    slug: 'union-mcp',
    name: 'union-mcp',
    kind: 'original',
    focus: { en: 'Agent Infrastructure', 'zh-TW': 'Agent 基礎設施' },
    oneLiner: {
      en: 'Native local Windows MCP host with document-first reading gates and durable SQLite receipts.',
      'zh-TW': 'Windows 原生本機 MCP Host，內建前置閱讀閘門與 SQLite 持久化回執。',
    },
    highlights: {
      en: [
        'SHA-256 verified reading gate before protected file or process mutations',
        'Durable node:sqlite receipts prevent silent replays across restarts',
        '22 fixed tools over stdio or authenticated loopback Streamable HTTP',
      ],
      'zh-TW': [
        '寫入前強制驗證必要規範文件已完整讀取至檔尾（SHA-256 校驗）',
        '透過 node:sqlite 持久化操作回執，跨重啟避免狀態不明的重複寫入',
        '提供 22 項固定工具，支援 stdio 與受保護的本機 Streamable HTTP',
      ],
    },
    stack: ['TypeScript', 'Node.js', 'MCP', 'SQLite', 'Windows'],
    repoUrl: 'https://github.com/Evanlau1798/union-mcp',
  },
  {
    slug: 'codex-chatgpt-web',
    name: 'codex-chatgpt-web',
    kind: 'fork',
    focus: { en: 'Agent Bridge', 'zh-TW': 'Agent 橋接' },
    oneLiner: {
      en: 'Enhanced fork of miuuyy/codex-chatgpt-web for retained sessions, native tools, and deterministic lifecycles.',
      'zh-TW': '基於 miuuyy/codex-chatgpt-web 的長期維護 Enhanced Fork，強化工作階段保留與確定性生命週期。',
    },
    highlights: {
      en: [
        'Tracks upstream releases while preserving Enhanced session & Native2 tooling',
        'Deterministic process ownership, startup/cancellation deadline isolation',
        'Automated Windows, macOS (Apple Silicon / Intel), and Linux releases',
      ],
      'zh-TW': [
        '持續整合上游版本，同時保留 Enhanced 工作階段與原生工具鏈',
        '強化子程序所有權控管、啟動與取消逾時隔離',
        '支援 Windows、macOS（Apple Silicon / Intel）與 Linux 跨平台發行',
      ],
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
    focus: { en: 'Runtime Diagnostics', 'zh-TW': '執行期診斷' },
    oneLiner: {
      en: '80 WPF-native MCP tools inspecting visual/logical trees, bindings, layout, MVVM, and controlled mutations.',
      'zh-TW': '80 項 WPF 原生 MCP 診斷工具，涵蓋樹狀結構、Binding、排版、MVVM 與受控執行期操作。',
    },
    highlights: {
      en: [
        'Fail-closed defaults with exact in-memory session elicitation',
        'Causal E2E transcripts tied directly to registered runtime tools',
        'Versioned HTTPS PowerShell installer and full DocFX tool catalog',
      ],
      'zh-TW': [
        '預設 fail-closed 安全邊界，支援記憶體內精確授權',
        '可追溯的 E2E 因果紀錄與自動同步的實際工具目錄',
        '附版本化 PowerShell 安裝入口與完整 DocFX 參考文件',
      ],
    },
    stack: ['C# / .NET', 'WPF', 'MCP', 'DocFX'],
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
      en: 'Maintained fork of CoplayDev/unity-mcp hardening multi-editor HTTP isolation, shared lifetime, and test flows.',
      'zh-TW': '基於 CoplayDev/unity-mcp 的深度維護 Fork，補強多編輯器隔離、共享生命週期與測試穩定性。',
    },
    highlights: {
      en: [
        'Per-project HTTP target binding & per-request instance state isolation',
        'Shared HTTP server lifetime retained cleanly until the last editor exits',
        'Bounded command deadlines, dispatch uncertainty reporting & paged test logs',
      ],
      'zh-TW': [
        '依專案與埠號隔離 HTTP 路由與單次請求實例狀態',
        '共享伺服器生命週期穩定保留至最後一個編輯器結束',
        '有界指令逾時、派發不確定性回報與大型測試診斷分頁',
      ],
    },
    stack: ['C#', 'Python', 'Unity', 'MCP'],
    repoUrl: 'https://github.com/Evanlau1798/unity-mcp',
    upstream: 'CoplayDev/unity-mcp',
  },
  {
    slug: 'nbtexplorercli',
    name: 'NBTExplorerCLI',
    kind: 'original',
    focus: { en: 'CLI / Data Formats', 'zh-TW': 'CLI / 資料格式' },
    oneLiner: {
      en: 'Offline Minecraft Java Edition world analyzer, map localization pipeline, and transactional safe editor.',
      'zh-TW': 'Minecraft Java Edition 離線世界分析、冒險地圖翻譯管線與安全事務型修改 CLI。',
    },
    highlights: {
      en: [
        'Read-only inspection across DataVersion 100 through 4774+ regions & datapacks',
        'Reviewable edit plans, external auto-backups, and clean rollback on failure',
        'Structured JSON CLI output paired with an agent-ready llms.txt manual',
      ],
      'zh-TW': [
        '跨版本唯讀解析 region、datapack 與資源包結構',
        '寫入前必先產出可審查計畫並自動於世界外建立備份',
        '全指令輸出結構化 JSON，並提供專為 AI Agent 設計的 llms.txt',
      ],
    },
    stack: ['C# / .NET', 'Binary NBT', 'CLI', 'JSON'],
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
      en: 'Separate in-place IOSurface metadata bounds from the 256 MiB copy-plane limit in the macOS guest kext.',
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
      en: 'Retain bounded VA-API decoder contexts across short Windows decode sessions with idle-epoch teardown.',
      'zh-TW': '為 Windows 短解碼工作階段引入有界 VA-API 解碼器上下文重用與資源回收界線。',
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
      en: 'Production-readiness fixes across lifecycle cleanup and runtime error handling.',
      'zh-TW': '補齊 macOS 動態桌布應用之生命週期資源釋放與執行期錯誤處理。',
    },
  },
];

export const NOW_ITEMS = {
  en: [
    'Refining local-first AI agent hosts with verifiable reading gates and durable execution receipts.',
    'Exploring heterogeneous GPU compute kernels and cross-platform native desktop performance.',
    'Contributing focused root-cause fixes back into open-source systems software.',
  ],
  'zh-TW': [
    '打磨原生本機 AI Agent 基礎設施：可驗證的前置閱讀閘門與持久化操作回執。',
    '探索異質 GPU 運算核心與跨平台原生桌面軟體的效能邊界。',
    '在日常使用的開源底層專案中發掘根因並提交聚焦修正。',
  ],
} as const;

export const CORE_STACK = [
  'C# / .NET',
  'TypeScript',
  'Python',
  'C++',
  'Rust',
  'Swift',
  'MCP',
  'Vulkan / Metal / OpenCL',
  'WinUI 3 / SwiftUI / Avalonia',
];
