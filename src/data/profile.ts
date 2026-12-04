export type Locale = 'en' | 'zh-TW';

export interface LocalizedText {
  en: string;
  'zh-TW': string;
}

export interface PrincipleItem {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
}

export interface DomainItem {
  id: string;
  name: LocalizedText;
  thesis: LocalizedText;
  tags: string[];
}

export interface ProjectProofPoint {
  slug: string;
  name: string;
  kind: 'original' | 'fork';
  focus: LocalizedText;
  oneLiner: LocalizedText;
  spark: LocalizedText;
  underTheHood: LocalizedText;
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
  detail: LocalizedText;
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
    en: 'December 2026',
    'zh-TW': '2026 年 12 月',
  },
} as const;

export const UI_COPY = {
  en: {
    metaTitle: 'Evan Lau — Systems-Oriented Software Developer',
    metaDescription:
      'Personal profile of Evan Lau (@Evanlau1798), a systems-oriented software developer and open-source contributor in Taiwan building developer tools, AI agent infrastructure, and cross-platform software.',
    eyebrow: 'TAIWAN · SYSTEMS & DEVELOPER TOOLING',
    tagline:
      'Systems-oriented software developer and open-source contributor. I like looking beneath abstractions to understand how software actually behaves, then turning curiosity and friction into fast, usable tools.',
    nav: {
      about: 'About',
      approach: 'Approach',
      domains: 'Domains',
      work: 'Work',
      now: 'Now',
    },
    sections: {
      about: { num: '01', label: 'About' },
      approach: { num: '02', label: 'How I Build' },
      domains: { num: '03', label: 'Domains' },
      work: { num: '04', label: 'In Practice' },
      now: { num: '05', label: 'Now & Connect' },
    },
    aboutParagraphs: [
      'Most of what I build starts from a direct itch or an unanswered technical question. When a workflow feels clumsy, a runtime hides its state, or a piece of software hits a performance or compatibility wall, I want to open the hood and see what is actually happening underneath.',
      'Rather than locking myself to a single stack or long-term product identity, I follow the problem to whichever layer it lives on — whether that means a C# runtime bridge, a TypeScript local MCP host, a GPU compute shader, a Swift or Avalonia native UI, or a C++ and Rust fix submitted upstream.',
      'Because new ideas tend to move quickly once a hypothesis clicks, the projects listed below are snapshots of that curiosity in practice rather than a fixed boundary of what I work on. What stays constant is how I approach systems: understand the constraints first, build something verifiable, and keep the result practical.',
    ],
    workIntro:
      'Projects evolve rapidly as new questions appear. These selected works and merged upstream patches illustrate the kinds of engineering problems I gravitate toward.',
    filters: {
      all: 'All',
      original: 'Original',
      fork: 'Maintained Fork',
    },
    kindLabels: {
      original: 'Original',
      fork: 'Maintained Fork',
    },
    labels: {
      spark: 'Why it started',
      underTheHood: 'Under the hood',
      upstream: 'Upstream',
      repo: 'Repository',
      website: 'Documentation',
      releases: 'Releases',
      contributionsHeading: 'Merged Upstream Contributions',
      contributionsNote: 'Verified patches merged into external open-source repositories.',
      merged: 'Merged',
      nowHeading: 'Current Focus',
      connectHeading: 'Elsewhere',
      copyUrl: 'Copy URL',
      copied: 'Copied',
      switchLang: '繁體中文',
      switchLangHref: '/zh-TW/',
      themeDark: 'Dark',
      themeLight: 'Light',
      cmdHint: 'Quick jump',
      palettePlaceholder: 'Jump to a section, project, or action...',
      paletteEmpty: 'No matching items.',
      footerNote: 'Static, lightweight, and readable by humans and agents alike.',
    },
  },
  'zh-TW': {
    metaTitle: 'Evan Lau — 系統導向軟體開發者',
    metaDescription:
      'Evan Lau（@Evanlau1798）的個人檔案：來自台灣的系統導向軟體開發者與開源貢獻者，專注開發者工具、AI Agent 基礎設施、底層效能與跨平台軟體。',
    eyebrow: 'TAIWAN · 系統工程與開發者工具',
    tagline:
      '來自台灣的系統導向軟體開發者與開源貢獻者。習慣深入抽象層之下理解軟體在真實限制裡的行為，並將好奇心與日常摩擦快速轉化為順手、可驗證的工具。',
    nav: {
      about: '關於',
      approach: '思維',
      domains: '領域',
      work: '實作',
      now: '近況',
    },
    sections: {
      about: { num: '01', label: '關於我' },
      approach: { num: '02', label: '思考與實作' },
      domains: { num: '03', label: '探索領域' },
      work: { num: '04', label: '實踐佐證' },
      now: { num: '05', label: '近況與聯絡' },
    },
    aboutParagraphs: [
      '我多數作品都起於一個很直接的念頭，或某個想弄明白的技術問題。當工作流卡頓、執行期狀態像黑盒，或是軟體撞上效能與相容性瓶頸時，我習慣直接打開底層看清楚真正的限制在哪裡。',
      '我不會把自己綁死在單一框架或固定產品標籤上，而是順著問題所在的層級挑選合適的技術——有時是 C# 執行期診斷工具、有時是 TypeScript 本機 MCP Host、有時是跨平台 GPU 計算核心與原生桌面介面，有時則是回到上游專案提交 C++ 或 Rust 的根因修正。',
      '因為只要想法對了，我常會快速推進並做出可運作的系統，下面列出的專案比較像是這份探索軌跡的幾個切片，而不是我的邊界。真正不變的是面對系統的方式：先釐清原理與邊界，讓行為可被實證，最後交付成真的能用的軟體。',
    ],
    workIntro:
      '專案會隨著新想法快速演進；以下精選作品與已合併的上游修正，作為我平常處理這類系統與工具問題的具體佐證。',
    filters: {
      all: '全部',
      original: '自有專案',
      fork: '維護 Fork',
    },
    kindLabels: {
      original: '自有專案',
      fork: '維護 Fork',
    },
    labels: {
      spark: '起點與動機',
      underTheHood: '工程細節',
      upstream: '上游來源',
      repo: '原始碼',
      website: '文件網站',
      releases: '發行版本',
      contributionsHeading: '已合併的上游開源貢獻',
      contributionsNote: '已實際合併至外部開源專案的修正紀錄。',
      merged: '已合併',
      nowHeading: '此刻關注',
      connectHeading: '聯絡與入口',
      copyUrl: '複製網址',
      copied: '已複製',
      switchLang: 'English',
      switchLangHref: '/',
      themeDark: '深色',
      themeLight: '淺色',
      cmdHint: '快速跳轉',
      palettePlaceholder: '搜尋章節、專案或快捷操作...',
      paletteEmpty: '找不到相符項目。',
      footerNote: '純靜態、低負擔，同時對人類訪客與 AI Agent 友善。',
    },
  },
} as const;

export const PRINCIPLES: PrincipleItem[] = [
  {
    id: 'beneath-abstractions',
    title: {
      en: 'Look beneath the abstraction',
      'zh-TW': '深入抽象層之下',
    },
    body: {
      en: 'Before patching a symptom, trace the actual lifecycle, memory boundary, protocol, or OS constraint causing it.',
      'zh-TW': '在修補表面症狀前，先追查真正造成限制的生命週期、記憶體界線、協定或作業系統行為。',
    },
  },
  {
    id: 'idea-to-working',
    title: {
      en: 'Move fast from idea to software',
      'zh-TW': '從靈感快速落地成工具',
    },
    body: {
      en: 'When an idea or workflow annoyance sparks curiosity, prototype rapidly in whichever language and runtime fit the problem best.',
      'zh-TW': '遇到有趣的想法或真實痛點時，不拘泥固定技術棧，直接以最適合問題層級的語言與執行環境快速做出可用版本。',
    },
  },
  {
    id: 'verify-empirically',
    title: {
      en: 'Verify against real behavior',
      'zh-TW': '以真實行為作為驗收依據',
    },
    body: {
      en: 'Keep trust boundaries deterministic, distinguish verified outcomes from unknowns, and let measured behavior settle design debates.',
      'zh-TW': '把關鍵信任邊界交給確定性邏輯，明確區分已證實結果與未知狀態，用實測數據取代臆測。',
    },
  },
  {
    id: 'ship-and-contribute',
    title: {
      en: 'Ship usable tools & give back',
      'zh-TW': '兼顧可用度並回饋上游',
    },
    body: {
      en: 'Care about installation, native UX, and documentation — and when a root-cause fix belongs upstream, submit it cleanly.',
      'zh-TW': '不只停留在概念原型，同樣在意安裝體驗、原生介面與文件品質；發現既有開源軟體的根因問題時，優先回饋上游。',
    },
  },
];

export const DOMAINS: DomainItem[] = [
  {
    id: 'agent-infra',
    name: {
      en: 'AI Agent Infrastructure',
      'zh-TW': 'AI Agent 基礎設施',
    },
    thesis: {
      en: 'Connecting language models to real local machines with explicit contracts, durable execution receipts, and deterministic session lifecycles rather than fragile wrappers.',
      'zh-TW': '讓 AI 模型透過明確的操作契約、持久化執行回執與確定性工作階段生命週期，可靠地接入真實本機環境，而不是依賴脆弱的外掛層。',
    },
    tags: ['MCP', 'TypeScript', 'Node.js', 'SQLite', 'Session Lifecycle'],
  },
  {
    id: 'dev-tooling',
    name: {
      en: 'Developer Tooling & Runtime Diagnostics',
      'zh-TW': '開發者工具與執行期診斷',
    },
    thesis: {
      en: 'Turning opaque application internals, binary formats, and editor runtimes into structured, inspectable interfaces for both humans and automated agents.',
      'zh-TW': '將不透明的應用程式內部狀態、二進位格式與編輯器執行期，轉化為人類與自動化工具都能精準診斷與操作的結構化介面。',
    },
    tags: ['C# / .NET', 'WPF', 'Unity', 'CLI', 'Structured JSON'],
  },
  {
    id: 'systems-perf',
    name: {
      en: 'Performance, GPU & Systems Engineering',
      'zh-TW': '底層效能、GPU 與系統工程',
    },
    thesis: {
      en: 'Locating bottlenecks across data flow, resource reuse, algorithms, and GPU backends while preserving strict resource bounds and correctness.',
      'zh-TW': '從資料流、資源重用、演算法特化到異質 GPU backend 找出真正的瓶頸，在壓低開銷的同時守住資源上限與正確性。',
    },
    tags: ['Vulkan', 'Metal', 'OpenCL', 'DirectCompute', 'C++', 'Rust'],
  },
  {
    id: 'cross-platform',
    name: {
      en: 'Cross-Platform & Native Compatibility',
      'zh-TW': '跨平台原生與相容性工程',
    },
    thesis: {
      en: 'Treating platform differences as first-class engineering work: native desktop interfaces, clean packaging, and careful handling of hardware and OS constraints.',
      'zh-TW': '把平台差異當作核心工程議題處理，涵蓋各系統原生桌面介面、乾淨打包流程，以及硬體與作業系統版本限制的實測相容。',
    },
    tags: ['WinUI 3', 'SwiftUI', 'Avalonia', 'Windows', 'macOS', 'Linux'],
  },
];

export const PROJECTS: ProjectProofPoint[] = [
  {
    slug: 'pgpmint',
    name: 'PGPMint',
    kind: 'original',
    focus: {
      en: 'GPU / Cross-Platform',
      'zh-TW': 'GPU / 跨平台原生',
    },
    oneLiner: {
      en: 'Cross-platform GPU generator for OpenPGP v4 (Ed25519) vanity Key IDs with native Windows, macOS, and Linux apps plus CLI.',
      'zh-TW': '跨平台 GPU OpenPGP v4（Ed25519）自訂 Key ID 產生工具，具備三平台原生桌面介面與 CLI。',
    },
    spark: {
      en: 'Started from exploring how far heterogeneous GPU backends and algorithm specialization could push vanity OpenPGP key search without sacrificing native desktop polish.',
      'zh-TW': '起於探索異質 GPU 計算與演算法特化能將 OpenPGP Vanity Key 搜尋推到什麼程度，同時維持各平台原生軟體的使用體驗。',
    },
    underTheHood: {
      en: 'Supports Vulkan, OpenCL, Metal, and DirectCompute backends alongside WinUI 3 (Windows), SwiftUI/AppKit (macOS), and Avalonia (Linux) native frontends.',
      'zh-TW': '整合 Vulkan、OpenCL、Metal 與 DirectCompute 運算後端，並針對 Windows（WinUI 3）、macOS（SwiftUI）與 Linux（Avalonia）分別實作原生介面。',
    },
    stack: ['C# / .NET', 'SwiftUI', 'WinUI 3', 'Avalonia', 'Vulkan / Metal / OpenCL'],
    repoUrl: 'https://github.com/Evanlau1798/PGPMint',
    releasesUrl: 'https://github.com/Evanlau1798/PGPMint/releases/latest',
  },
  {
    slug: 'union-mcp',
    name: 'union-mcp',
    kind: 'original',
    focus: {
      en: 'Agent Infrastructure',
      'zh-TW': 'Agent 基礎設施',
    },
    oneLiner: {
      en: 'Native local Windows MCP host with document-first reading gates, durable SQLite receipts, and direct tool execution.',
      'zh-TW': 'Windows 原生本機 MCP Host，內建前置規範閱讀閘門、SQLite 持久化回執與直接工具執行。',
    },
    spark: {
      en: 'Built directly from day-to-day friction with AI agents skipping project rules, guessing execution state, or replaying uncertain side effects across restarts.',
      'zh-TW': '源自實際使用 AI Agent 時的真實摩擦——模型容易略過專案規範、臆測執行結果，或在重啟後誤重送狀態不明的寫入操作。',
    },
    underTheHood: {
      en: 'Exposes 22 fixed tools over stdio or loopback Streamable HTTP, enforces SHA-256 verified document reading before mutations, and persists receipts via node:sqlite.',
      'zh-TW': '透過 stdio 或本機 Streamable HTTP 提供 22 項固定工具介面，寫入前強制驗證必要文件已完整讀取，並以 node:sqlite 保存跨重啟操作回執。',
    },
    stack: ['TypeScript', 'Node.js', 'MCP', 'SQLite', 'Windows'],
    repoUrl: 'https://github.com/Evanlau1798/union-mcp',
  },
  {
    slug: 'codex-chatgpt-web',
    name: 'codex-chatgpt-web',
    kind: 'fork',
    focus: {
      en: 'Agent Bridge',
      'zh-TW': 'Agent 橋接',
    },
    oneLiner: {
      en: 'Enhanced fork focused on retained sessions, native tool bridging, deterministic lifecycle, and cross-platform packaging.',
      'zh-TW': '長期維護的 Enhanced Fork，強化工作階段保留、原生工具橋接、確定性生命週期與跨平台打包發行。',
    },
    spark: {
      en: 'Maintained to track upstream releases while preserving stricter lifecycle boundaries, retained history handling, and cross-platform builds.',
      'zh-TW': '在既有上游架構上持續同步版本，同時維持更嚴謹的生命週期控管、工作階段保留與三平台發行體驗。',
    },
    underTheHood: {
      en: 'Integrates upstream milestones cleanly, separates startup and cancellation deadlines, and ships Windows, macOS (Apple Silicon / Intel), and Linux releases.',
      'zh-TW': '持續整合上游版本更新，補強啟動與取消逾時隔離、retained history 對應與多平台自動化建置。',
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
    focus: {
      en: 'Runtime Diagnostics',
      'zh-TW': '執行期診斷',
    },
    oneLiner: {
      en: 'Windows MCP server exposing 80 WPF-native tools for trees, bindings, dependency properties, layout, MVVM, and controlled mutations.',
      'zh-TW': '專為 Windows WPF 打造的 MCP Server，提供 80 項原生診斷工具涵蓋樹狀結構、繫結、排版與 MVVM 狀態。',
    },
    spark: {
      en: 'Screenshots alone cannot tell why a WPF binding silently failed or why layout collapsed; exposing framework semantics directly solves the observability gap.',
      'zh-TW': '單靠截圖無法找出 WPF Binding 靜默失敗或排版錯位的原因；直接把框架內部語意暴露為結構化工具，才能真正解決可觀察性缺口。',
    },
    underTheHood: {
      en: 'Fail-closed security defaults with in-memory session elicitation, causal E2E transcripts, versioned PowerShell installer, and DocFX tool reference.',
      'zh-TW': '預設採 fail-closed 安全策略與記憶體內授權，結合可追溯的 E2E 證據紀錄、版本化安裝腳本與 DocFX 完整工具文件。',
    },
    stack: ['C# / .NET', 'WPF', 'MCP', 'PowerShell', 'DocFX'],
    repoUrl: 'https://github.com/Evanlau1798/wpf-devtools-mcp',
    siteUrl: 'https://wpf-mcptools.evanlau1798.com/',
    releasesUrl: 'https://github.com/Evanlau1798/wpf-devtools-mcp/releases',
  },
  {
    slug: 'nbtexplorercli',
    name: 'NBTExplorerCLI',
    kind: 'original',
    focus: {
      en: 'CLI / Data Formats',
      'zh-TW': 'CLI / 資料格式',
    },
    oneLiner: {
      en: 'Offline Minecraft Java Edition world analyzer, map localization pipeline, and safe transactional editor with structured JSON output.',
      'zh-TW': 'Minecraft Java Edition 離線世界分析、冒險地圖翻譯管線與事務型安全修改 CLI 工具。',
    },
    spark: {
      en: 'Translating complex adventure maps without breaking command blocks or NBT data requires semantic awareness, reviewable edit plans, and automatic backups.',
      'zh-TW': '翻譯複雜的 Minecraft 冒險地圖若直接替換文字極易破壞指令方塊與 NBT 結構，因此需要語意分析、可審查的修改計畫與自動備份機制。',
    },
    underTheHood: {
      en: 'Handles region files, datapacks, and resource packs across Java Edition DataVersions with read-only inspection, transactional rollbacks, and an agent-ready llms.txt manual.',
      'zh-TW': '跨多個 Java Edition DataVersion 解析 region、datapack 與資源包，支援唯讀檢視、事務回滾與結構化 JSON 輸出，並附帶 llms.txt 供 Agent 閱讀。',
    },
    stack: ['C# / .NET', 'Binary NBT', 'CLI', 'Localization'],
    repoUrl: 'https://github.com/Evanlau1798/NBTExplorerCLI',
    siteUrl: 'https://nbtcli.evanlau1798.com/',
  },
  {
    slug: 'unity-mcp',
    name: 'unity-mcp',
    kind: 'fork',
    focus: {
      en: 'Dev Tooling',
      'zh-TW': '開發者工具',
    },
    oneLiner: {
      en: 'Maintained fork adding multi-editor HTTP target isolation, shared server lifetime, bounded deadlines, and test lifecycle hardening.',
      'zh-TW': '深度維護 Fork，補強多編輯器 HTTP 目標隔離、共享伺服器生命週期、有界逾時與測試流程穩定度。',
    },
    spark: {
      en: 'Running AI tooling against real multi-project Unity Editor sessions exposed cross-instance routing leaks, orphaned command futures, and refresh timing races.',
      'zh-TW': '在真實多專案 Unity 編輯器環境使用 MCP 時，暴露出跨實例路由衝突、殘留 WebSocket future 與資產重新整理時序競爭等底層問題。',
    },
    underTheHood: {
      en: 'Isolates HTTP ownership by project and port, retains shared server lifetime until the final editor exits, pages large test diagnostics, and recovers across transient disconnects.',
      'zh-TW': '依專案與連接埠隔離 HTTP 所有權、維持共享伺服器至最後一個編輯器關閉、為大量測試診斷加入分頁，並處理暫時性斷線回復。',
    },
    stack: ['C#', 'Python', 'Unity', 'MCP', 'HTTP / WebSocket'],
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
    status: 'Merged',
    summary: {
      en: 'Keep large in-place IOSurfaces within dedicated metadata bounds',
      'zh-TW': '拆分大尺寸 IOSurface 原地映射 metadata 界線與複製緩衝上限',
    },
    detail: {
      en: 'Fixed macOS guest kext validation so in-place IOSurface mappings are no longer misrejected by the 256 MiB copy-plane limit, with alignment and overflow unit tests.',
      'zh-TW': '修正 macOS guest kext 驗證邏輯，避免大型原地映射 IOSurface 被 256 MiB 複製平面上限誤擋，並補齊對齊與溢位單元測試。',
    },
  },
  {
    repo: 'steelbrain/reims-vgpu',
    prNumber: 212,
    url: 'https://github.com/steelbrain/reims-vgpu/pull/212',
    language: 'Rust',
    status: 'Merged',
    summary: {
      en: 'Retain bounded VA-API decoder contexts across short Windows sessions',
      'zh-TW': '為 Windows 短解碼工作階段引入有界 VA-API 解碼器上下文重用',
    },
    detail: {
      en: 'Eliminated repeated VA-API decoder initialization churn across short decode sessions while enforcing bounded idle-epoch teardown and resource caps.',
      'zh-TW': '降低短工作階段重複初始化 VA-API 解碼器的成本，同時透過 idle-epoch 上限確保資源邊界與乾淨釋放。',
    },
  },
  {
    repo: 'nixi-agent/vrchat-livetranslate',
    prNumber: 84,
    url: 'https://github.com/nixi-agent/vrchat-livetranslate/pull/84',
    language: 'Python',
    status: 'Merged',
    summary: {
      en: 'Separate room and credential security boundaries with cross-platform GUI fixes',
      'zh-TW': '拆分房間與憑證安全邊界並修復跨平台 GUI 問題',
    },
    detail: {
      en: 'Hardened credential isolation across room state transitions and resolved cross-platform desktop UI inconsistencies.',
      'zh-TW': '隔離房間狀態切換時的憑證安全邊界，並修正多處跨平台桌面介面問題。',
    },
  },
  {
    repo: 'ycwei23/DyWallpaper',
    prNumber: 1,
    url: 'https://github.com/ycwei23/DyWallpaper/pull/1',
    language: 'Swift',
    status: 'Merged',
    summary: {
      en: 'Comprehensive production-readiness improvements for macOS dynamic wallpaper app',
      'zh-TW': '補齊 macOS 動態桌布應用之正式環境穩定度與生命週期修正',
    },
    detail: {
      en: 'Improved error handling, lifecycle cleanup, and runtime resilience across the Swift application.',
      'zh-TW': '改善 Swift 應用程式的錯誤處理、資源釋放與執行期穩定性。',
    },
  },
];

export const NOW_ITEMS = {
  en: [
    'Refining native local AI agent infrastructure — explicit reading gates, durable operation receipts, and reliable multi-session tool execution.',
    'Exploring heterogeneous GPU computing, algorithm specialization, and cross-platform native desktop performance.',
    'Looking for sharp, root-cause problems in open-source systems where focused patches make a measurable difference.',
  ],
  'zh-TW': [
    '打磨原生本機 AI Agent 執行基礎設施：明確的前置規則閘門、持久化操作回執與可靠的多工作階段工具整合。',
    '持續探索異質 GPU 運算、演算法特化，以及跨平台原生桌面軟體的效能與體驗邊界。',
    '在日常使用的開源系統中發掘根因問題，透過聚焦且可驗證的修正回饋上游。',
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
