import {
  ESTIMATOR_URL,
  GITHUB_PROFILE,
  INTERVIEW_DEMO_URL,
  OPENAPI_DOC_URL,
  RONGEN_PREVIEW_URL,
  SITE_URL,
} from '../config/site'

const landingBase = SITE_URL.endsWith('/') ? SITE_URL : `${SITE_URL}/`
const calcBase = ESTIMATOR_URL.replace(/\/?$/, '/')
const rongenBase = RONGEN_PREVIEW_URL.replace(/\/?$/, '/')

/**
 * Representative engagements illustrated by live open-source demos.
 * Structure: problem → constraint → delivery → metrics, plus recruiter-oriented
 * detail fields rendered on `?case=<id>` pages (OPT / portfolio evidence).
 */
export const caseStudiesEn = [
  {
    id: 'launch-landing',
    period: 'Apr – Dec 2026',
    role: 'Solo frontend engineer (design, build, CI/a11y)',
    stack: [
      'React 19',
      'Vite 8',
      'Plain CSS',
      'Vitest 5',
      'Playwright',
      'axe-core',
      'ESLint 10',
      'GitHub Pages',
    ],
    title: 'Product launch landing + quote funnel',
    client: 'SaaS / indie product pre-launch',
    summary:
      'Bilingual marketing storefront that routes prospects from pricing tiers straight into an interactive estimate, preserving quote state into a mailto-first contact form with zero paid SaaS required.',
    problem:
      'Needed a bilingual marketing site that converts interest into a scoped estimate without a sales team on call.',
    constraint:
      'Ship on GitHub Pages only, stay fast with zero UI framework bloat, and require no paid form vendor for the first release.',
    delivery:
      'Landing with pricing deep-links into the calculator, session handoff into contact, mailto-first fallback, deep-linkable case studies, and a public changelog for trust.',
    metrics: [
      'Live demo on Pages',
      'EN + 中文',
      '99%+ line coverage',
      'WCAG 2.1 AA axe-checked',
    ],
    architecture: [
      'Config-driven pricing preview and site URLs (src/config/site.js) so local builds, forks, and Pages share one source of truth.',
      'Query-string routing (?section=, ?case=, ?lang=) instead of history path rewrites, avoiding 404s on static GitHub Pages subpaths while keeping URLs sitemap-crawlable.',
      'Cross-app quote handoff passes quote UUID, tier, and language via URL params + localStorage into the contact form, hydrating without an API server.',
      'Build-time Vite HTML plugin injects canonical, hreflang, OpenGraph, Twitter Card, and Organization JSON-LD tags whenever VITE_SITE_URL is configured.',
    ],
    tradeoffs: [
      'Chose plain CSS with custom properties over Tailwind/MUI to keep the bundle small, readable in interviews, and trivial to print as a résumé-style dump.',
      'Kept mailto: + one-click copy email as the default submit path rather than gating contact behind Formspree or a backend, ensuring inquiries never fail when secrets are unset.',
      'Used query params instead of React Router because the app is primarily a single scrolling landing page with a focused case-study reader view.',
    ],
    verification: [
      'Vitest v8 coverage gates enforced in CI (99% lines / 98% statements / 93% branches / 100% functions).',
      'Playwright e2e tests on the production build verifying ?section=walkthrough scroll, clipboard copy, language persistence, and pricing deep links.',
      'Automated axe-core WCAG 2.1 AA scans for both EN and 中文 (caught and fixed button contrast from 2.8:1 to 6.5:1).',
      'ESLint 10 flat config (React Hooks + @eslint-react) and Prettier format checks block merges on CI.',
    ],
    links: [
      { label: 'Open live landing', href: landingBase, external: true },
      { label: 'Open quote calculator', href: calcBase, external: true },
      {
        label: 'Interview one-pager',
        href: INTERVIEW_DEMO_URL,
        external: true,
      },
      {
        label: 'Source on GitHub',
        href: `${GITHUB_PROFILE}/1`,
        external: true,
      },
    ],
    link: landingBase,
    linkLabel: 'Open live landing',
  },
  {
    id: 'agency-site',
    period: 'May – Dec 2026',
    role: 'Solo frontend & product engineer',
    stack: [
      'React 19',
      'Vite 8',
      'Vitest 5',
      'Playwright',
      'Print CSS',
      'localStorage',
      'REST fetch',
    ],
    title: 'Studio site with written commercial flow',
    client: 'Small studio / freelancer positioning',
    summary:
      'End-to-end commercial handoff inside the calculator: one quote state powers a shareable SOW proposal, deposit invoice, one-click PDF-ready evidence pack, and a live-API client status portal.',
    problem:
      'Prospects asked for price ranges and payment terms before booking a call; ad-hoc email replies did not scale.',
    constraint:
      'Keep estimates indicative (not binding) while still producing SOW-ready artifacts clients can accept, download, or print as PDF without Stripe or a login wall.',
    delivery:
      'Transparent tier cards, shareable ?proposal=sow with typed acceptance, one-click PDF-ready HTML evidence downloads (v2.8), and ?portal=quote backed by live API hydration with URL fallback (v2.9).',
    metrics: [
      '3 pricing tiers',
      'PDF-ready evidence pack',
      'Live-API client portal',
      'JSON / MD audit record',
    ],
    architecture: [
      'Single quote payload generator (portalFromQuote.js, sowGenerator.js, invoiceGenerator.js) keeps range, 50% deposit, schedule dates, and client name consistent across calculator, proposal, invoice, and portal.',
      'One-click evidence export (proposalPdfEvidence.js) packages print-ready standalone HTML files without relying on popup windows that browsers block.',
      'Live portal loader (portalLive.js) fetches GET /api/v1/quotes/:id when VITE_QUOTE_API_URL and a UUID ref/load are set, honoring stored min/max, mapping quote status onto milestones, and falling back cleanly to URL/local params on failure.',
      'Typed acceptance, deposit-sent marker, and kickoff checklist persist in localStorage and export as a timestamped JSON/Markdown engagement record.',
    ],
    tradeoffs: [
      'Exported print-ready HTML rather than bundling a heavy client-side PDF library (e.g. jsPDF/html2canvas) to preserve crisp vector text, Chinese glyph rendering, and zero extra bundle weight.',
      'Left acceptance and deposit state in the browser for the public portal instead of adding client authentication or Stripe webhooks, keeping the demo safe and zero-config.',
      'Added an explicit “Live quote (API)” badge and fallback banner so users immediately know whether numbers came from the database or URL parameters.',
    ],
    verification: [
      '346 unit/integration tests in project-estimator with CI gates (99% lines / 98% statements / 93% branches / 100% functions).',
      'Playwright e2e tests covering the full quote → proposal → typed acceptance → CRM path plus axe-core scans on calculator, proposal, portal, and CRM.',
      'Dedicated abort, fallback, stored-range override, and bilingual copy tests for portalLive.js and proposalPdfEvidence.js.',
    ],
    links: [
      {
        label: 'Open shareable proposal',
        href: `${calcBase}?proposal=sow`,
        external: true,
      },
      {
        label: 'Open client portal demo',
        href: `${calcBase}?portal=demo`,
        external: true,
      },
      { label: 'Open quote calculator', href: calcBase, external: true },
      {
        label: 'Source on GitHub',
        href: `${GITHUB_PROFILE}/project-estimator`,
        external: true,
      },
    ],
    link: `${calcBase}?proposal=sow`,
    linkLabel: 'Open shareable proposal',
  },
  {
    id: 'dashboard-ui',
    period: 'Apr – Dec 2026',
    role: 'Solo full-stack engineer (React CRM + Fastify API)',
    stack: [
      'React 19',
      'Fastify',
      'Node 22',
      'node:sqlite',
      'PostgreSQL',
      'OpenAPI 3',
      'Docker',
      'Playwright',
    ],
    title: 'Ops dashboard + optional quote CRM',
    client: 'Data / ops web product',
    summary:
      'Lightweight quote and lead CRM backed by a schema-validated Fastify REST API (dual SQLite/Postgres storage, RBAC, audit log, CSV/JSON export, stats charts, and optional change notifications).',
    problem:
      'Needed a shareable quote snapshot and a lightweight CRM view to track lead/quote status without adopting a full SaaS CRM.',
    constraint:
      'API must stay optional for public demos; the admin screen must remain walkthrough-ready when secrets are unset, while supporting real multi-role auth in production.',
    delivery:
      'Fastify REST API (v2.10) paired with the calculator CRM (?admin=1) featuring demo seed mode, search/filter/pagination, projectType + date-range filters, inline notes, stats series charts, audit tab, readonly UI, and Formspree/Resend notify.',
    metrics: [
      'Zero-secret CRM demo',
      'SQLite + Postgres drivers',
      'RBAC + audit log',
      '100% API line coverage',
    ],
    architecture: [
      'Dual-driver persistence: zero-config built-in node:sqlite by default, switching to PostgreSQL when DATABASE_URL is set, behind a shared store contract with automatic notes migration.',
      'Multi-token Bearer RBAC (admin, crm, readonly) surfaced via GET /api/v1/me so the React CRM switches status/notes inputs to read-only automatically.',
      'Operational endpoints: paginated/filtered/searchable lists (status, q, projectType, from/to), PATCH status/notes, GET /api/v1/audit, rate-limited Bearer CSV/JSON export, UTC day/week /stats/series, and Bearer-gated SQLite backup.',
      'Optional non-blocking notification dispatcher (notify.js) sends webhook JSON (Formspree) or Resend email on lead.created / quote.patch / lead.patch; /health reports notifyConfigured.',
    ],
    tradeoffs: [
      'Used Node 22 built-in node:sqlite as the default driver so interviewers and local contributors can start the API without Docker or Postgres, while still proving Postgres parity via DATABASE_URL.',
      'Fired CRM notifications asynchronously without failing the HTTP response so a slow or down third-party email provider never blocks saving a lead.',
      'Committed a generated static docs/openapi.json alongside /api/v1/openapi.json so reviewers can inspect schemas directly on GitHub without booting the server.',
    ],
    verification: [
      'estimator-api CI enforces 100% line / 100% function / 82%+ branch coverage, plus Playwright API e2e tests for the live HTTP CRM flow.',
      'CORS preflight tests pin allowed methods (including PATCH) after upgrading @fastify/cors to v11.',
      'CRM frontend tests cover readonly permissions, audit pagination, stats charts, empty/error/Retry copy, and stale-response cancellation.',
    ],
    links: [
      {
        label: 'Open CRM admin demo',
        href: `${calcBase}?admin=1`,
        external: true,
      },
      { label: 'Inspect OpenAPI spec', href: OPENAPI_DOC_URL, external: true },
      {
        label: 'API repo on GitHub',
        href: `${GITHUB_PROFILE}/estimator-api`,
        external: true,
      },
      {
        label: 'CRM UI repo on GitHub',
        href: `${GITHUB_PROFILE}/project-estimator`,
        external: true,
      },
    ],
    link: `${calcBase}?admin=1`,
    linkLabel: 'Open CRM admin demo',
  },
  {
    id: 'rongen-church',
    period: 'Jul – Oct 2026',
    role: 'Solo web engineer (WordPress theme + preview tooling)',
    stack: [
      'WordPress',
      'PHP',
      'HTML / CSS',
      'Node 22',
      'Print CSS',
      'GitHub Pages',
    ],
    title: 'Parish website — WordPress theme + offline preview',
    client: 'Lutheran church (Rongen / 榮恩堂, Tainan)',
    summary:
      'Custom liturgical WordPress theme paired with a zero-PHP Node preview/export toolchain so pastors and volunteers can review bilingual layouts online, offline via zip, or printed on paper.',
    problem:
      'Needed a liturgical church site (sermons, bulletins, events) that non-technical staff can maintain — without a commercial “church SaaS” look.',
    constraint:
      'Deliver theme packaging for real WordPress hosting, plus a zero-PHP local preview so pastors can review layout before go-live.',
    delivery:
      'Custom WordPress theme (CPT + Customizer church fields + shortcodes), Node preview/export tools with zh/en switcher, print stylesheet, social og:image, and a shareable static zip for offline review.',
    metrics: [
      'Live Pages preview (zh/en)',
      'WordPress theme zip',
      'Local preview (no PHP)',
      'Print review stylesheet',
    ],
    architecture: [
      'WordPress theme registers custom post types for sermons, bulletins, and events, plus Customizer fields for service times, address, and contact info so staff never edit PHP.',
      'Shared theme CSS powers both the live WordPress build and the static Node-exported preview, preventing visual drift between review and production.',
      'Dedicated print stylesheet strips navigation, embedded maps, and video players while keeping brand identity, schedule, and contact details crisp for paper review.',
    ],
    tradeoffs: [
      'Built a lightweight Node static exporter instead of asking pastors to install LocalWP/Docker, drastically lowering the friction of early review rounds.',
      'Chose restrained typographic and liturgical styling over a multipurpose page builder (Elementor/Divi) so pages stay fast and staff cannot accidentally break layout hierarchy.',
    ],
    verification: [
      'Automated GitHub Actions CI checks theme packaging and static export on Node 22.',
      'Both Traditional Chinese default (/) and English (/en/) views publish to GitHub Pages with shared og-image.png metadata.',
    ],
    links: [
      { label: 'Open live preview (中文)', href: rongenBase, external: true },
      { label: 'Open EN preview', href: `${rongenBase}en/`, external: true },
      {
        label: 'Source on GitHub',
        href: `${GITHUB_PROFILE}/rongen-church`,
        external: true,
      },
    ],
    link: rongenBase,
    linkLabel: 'Open live preview',
  },
]

export const caseStudiesZh = [
  {
    id: 'launch-landing',
    period: '2026 年 4 – 12 月',
    role: '独立前端工程师（设计、开发、CI / 无障碍）',
    stack: [
      'React 19',
      'Vite 8',
      '原生 CSS',
      'Vitest 5',
      'Playwright',
      'axe-core',
      'ESLint 10',
      'GitHub Pages',
    ],
    title: '产品发布落地页 + 报价漏斗',
    client: 'SaaS / 独立产品上线前',
    summary:
      '双语营销主站，将访客从透明定价档位直接引导至交互式报价计算器，并把报价编号无损交接回 mailto 优先的联系表单，无需任何付费 SaaS。',
    problem:
      '需要双语营销站，把兴趣转化为有范围的估算，且不必随时电话销售跟进。',
    constraint:
      '仅部署在 GitHub Pages，不引入臃肿 UI 框架，首发不依赖付费表单服务。',
    delivery:
      '落地页定价深链计算器、会话交接联系表单、mailto 优先兜底、可深链案例详情页，以及公开更新日志建立信任。',
    metrics: [
      'Pages 在线演示',
      '中英双语',
      '99%+ 行覆盖率',
      'WCAG 2.1 AA 扫描',
    ],
    architecture: [
      '定价预览与站点 URL 由配置驱动（src/config/site.js），本地构建、Fork 与 Pages 共享同一数据源。',
      '采用查询参数路由（?section=、?case=、?lang=）而非路径重写，避免 GitHub Pages 子路径刷新 404，同时兼容 sitemap 抓取。',
      '跨应用报价交接通过 URL 参数与 localStorage 传递 UUID、档位与语言到联系表单，无需后端即可回填。',
      'Vite 构建期插件在配置 VITE_SITE_URL 后自动注入 canonical、hreflang、OpenGraph、Twitter Card 与 Organization JSON-LD。',
    ],
    tradeoffs: [
      '选择原生 CSS + CSS 变量而非 Tailwind/MUI，保持产物体积小、面试读码直观，并方便输出简历式打印视图。',
      '默认以 mailto: + 一键复制邮箱兜底，而不是强绑定 Formspree 或后端，确保未配置密钥时线索入口永不失效。',
      '使用查询参数替代 React Router，因为站点主体是单页滚动落地页加一个聚焦的案例阅读视图。',
    ],
    verification: [
      'CI 强制执行 Vitest v8 覆盖率门槛（行 99% / 语句 98% / 分支 93% / 函数 100%）。',
      '对生产构建运行 Playwright e2e：验证 ?section=walkthrough 滚动、剪贴板复制、语言持久化与定价深链。',
      '中英双语自动执行 axe-core WCAG 2.1 AA 扫描（曾发现并修复按钮对比度 2.8:1 → 6.5:1）。',
      'ESLint 10 扁平配置（React Hooks + @eslint-react）与 Prettier 校验在 CI 阻断错误。',
    ],
    links: [
      { label: '打开在线主站', href: landingBase, external: true },
      { label: '打开报价计算器', href: calcBase, external: true },
      { label: '面试一页纸', href: INTERVIEW_DEMO_URL, external: true },
      {
        label: '查看 GitHub 源码',
        href: `${GITHUB_PROFILE}/1`,
        external: true,
      },
    ],
    link: landingBase,
    linkLabel: '打开在线主站',
  },
  {
    id: 'agency-site',
    period: '2026 年 5 – 12 月',
    role: '独立前端与产品工程师',
    stack: [
      'React 19',
      'Vite 8',
      'Vitest 5',
      'Playwright',
      'Print CSS',
      'localStorage',
      'REST fetch',
    ],
    title: '工作室官网 + 书面商单流程',
    client: '小型工作室 / 自由职业定位',
    summary:
      '在计算器内打通端到端商单交接：同一份报价状态同时驱动可分享 SOW 提案、定金发票、一键 PDF 就绪证据包，以及支持线上 API 回填的客户状态门户。',
    problem: '潜在客户在约通话前就要价与付款条款，零散邮件回复难以规模化。',
    constraint:
      '估算保持「仅供参考」，同时仍能产出客户可接受、下载或打印 PDF 的 SOW 材料，无需 Stripe 或登录墙。',
    delivery:
      '透明档位卡、支持键入姓名接受的 ?proposal=sow、一键下载 PDF 就绪 HTML 证据包（v2.8），以及对接线上 API 并带链接回退的 ?portal=quote（v2.9）。',
    metrics: [
      '三档定价',
      'PDF 就绪证据包',
      '线上 API 客户门户',
      'JSON / MD 留痕记录',
    ],
    architecture: [
      '统一报价生成器（portalFromQuote.js、sowGenerator.js、invoiceGenerator.js）保证区间、50% 定金、排期与客户名在计算器、提案、发票与门户完全一致。',
      '一键证据导出（proposalPdfEvidence.js）直接下载独立可打印 HTML 文件，避免浏览器拦截弹窗。',
      '线上门户加载器（portalLive.js）在配置 VITE_QUOTE_API_URL 且 URL 含 UUID ref/load 时调用 GET /api/v1/quotes/:id，优先显示存档 min/max，并把报价状态映射到里程碑，失败自动回退到 URL/本地参数。',
      '键入签署、定金已汇标记与开工清单保存在 localStorage，并可导出带时间戳的 JSON / Markdown 合作记录。',
    ],
    tradeoffs: [
      '导出可打印 HTML 而非打包重型前端 PDF 库（如 jsPDF/html2canvas），保留清晰矢量文字、完整中文字体渲染与零额外包体积。',
      '公开门户的签署与定金状态暂存浏览器，避免引入客户登录与 Stripe Webhook，保持演示零配置且安全。',
      '明确区分「线上报价（API）」徽章与回退提示条，让使用者一眼知道数据来自数据库还是链接参数。',
    ],
    verification: [
      'project-estimator 共 346 项单元/集成测试，CI 覆盖率门槛为行 99% / 语句 98% / 分支 93% / 函数 100%。',
      'Playwright e2e 跑通报价 → 提案 → 键入签署 → CRM 完整链路，并对四个视图执行 axe-core 扫描。',
      '为 portalLive.js 与 proposalPdfEvidence.js 补齐中止请求、失败回退、存档区间覆盖与双语文案测试。',
    ],
    links: [
      {
        label: '打开可分享提案',
        href: `${calcBase}?proposal=sow`,
        external: true,
      },
      {
        label: '打开客户门户演示',
        href: `${calcBase}?portal=demo`,
        external: true,
      },
      { label: '打开报价计算器', href: calcBase, external: true },
      {
        label: '查看 GitHub 源码',
        href: `${GITHUB_PROFILE}/project-estimator`,
        external: true,
      },
    ],
    link: `${calcBase}?proposal=sow`,
    linkLabel: '打开可分享提案',
  },
  {
    id: 'dashboard-ui',
    period: '2026 年 4 – 12 月',
    role: '独立全栈工程师（React CRM + Fastify API）',
    stack: [
      'React 19',
      'Fastify',
      'Node 22',
      'node:sqlite',
      'PostgreSQL',
      'OpenAPI 3',
      'Docker',
      'Playwright',
    ],
    title: '运营看板 + 可选报价 CRM',
    client: '数据 / 运营类 Web 产品',
    summary:
      '轻量报价与线索 CRM，后端由 Schema 校验的 Fastify REST API 驱动（SQLite/Postgres 双驱动、RBAC 角色权限、审计日志、CSV/JSON 导出、趋势图表与可选变更通知）。',
    problem:
      '需要可分享的报价快照，以及轻量 CRM 查看线索/报价状态，不想上完整 SaaS CRM。',
    constraint:
      '公开演示可不部署 API；未配置密钥时管理端仍要能完整走查，生产环境则需支持多角色鉴权。',
    delivery:
      'Fastify REST API（v2.10）配合计算器 CRM（?admin=1），含演示种子模式、搜索/筛选/分页、项目类型与日期区间筛选、行内备注、趋势图、审计页、只读角色 UI 与 Formspree/Resend 通知。',
    metrics: [
      '零密钥 CRM 演示',
      'SQLite + Postgres 双驱动',
      'RBAC + 审计日志',
      'API 100% 行覆盖率',
    ],
    architecture: [
      '双驱动持久化：默认零配置 Node 22 内置 node:sqlite，配置 DATABASE_URL 时切换 PostgreSQL，共享统一 Store 契约并自动迁移 notes 字段。',
      '多令牌 Bearer RBAC（admin、crm、readonly），通过 GET /api/v1/me 下发权限，React CRM 自动将状态与备注切为只读。',
      '运营接口涵盖分页/筛选/搜索（status、q、projectType、from/to）、PATCH 状态与备注、GET /api/v1/audit、限流 Bearer CSV/JSON 导出、按日/周 /stats/series 与 Bearer 保护的 SQLite 备份。',
      '可选非阻塞通知分发器（notify.js）在 lead.created / quote.patch / lead.patch 时推送 Formspree Webhook 或 Resend 邮件，/health 暴露 notifyConfigured。',
    ],
    tradeoffs: [
      '默认采用 Node 22 内置 node:sqlite，让面试官与本地协作者无需 Docker 或 Postgres 即可启动 API，同时通过 DATABASE_URL 验证 Postgres 生产路径。',
      'CRM 通知异步触发且不阻断 HTTP 响应，避免第三方邮件服务抖动导致线索保存失败。',
      '除 /api/v1/openapi.json 外另提交静态 docs/openapi.json，评审者无需起服务即可在 GitHub 直接浏览 Schema。',
    ],
    verification: [
      'estimator-api CI 强制 100% 行 / 100% 函数 / 82%+ 分支覆盖率，并含 Playwright API e2e 验证真实 HTTP CRM 流程。',
      '升级 @fastify/cors v11 后新增 CORS 预检测试，锁定包含 PATCH 的允许方法。',
      'CRM 前端测试覆盖只读权限、审计分页、趋势图、空态/错误/重试文案与过期响应丢弃。',
    ],
    links: [
      {
        label: '打开 CRM 管理演示',
        href: `${calcBase}?admin=1`,
        external: true,
      },
      { label: '查看 OpenAPI 规格', href: OPENAPI_DOC_URL, external: true },
      {
        label: '查看 API 仓库',
        href: `${GITHUB_PROFILE}/estimator-api`,
        external: true,
      },
      {
        label: '查看 CRM 前端仓库',
        href: `${GITHUB_PROFILE}/project-estimator`,
        external: true,
      },
    ],
    link: `${calcBase}?admin=1`,
    linkLabel: '打开 CRM 管理演示',
  },
  {
    id: 'rongen-church',
    period: '2026 年 7 – 10 月',
    role: '独立 Web 工程师（WordPress 主题 + 预览工具链）',
    stack: [
      'WordPress',
      'PHP',
      'HTML / CSS',
      'Node 22',
      'Print CSS',
      'GitHub Pages',
    ],
    title: '堂会官网 — WordPress 主题 + 离线预览',
    client: '路德会堂会（台南白河 · 荣恩堂）',
    summary:
      '定制礼仪教会 WordPress 主题，配套零 PHP 的 Node 预览/导出工具链，让牧师与同工可在线、通过离线 zip 或直接打印纸本审阅双语版面。',
    problem:
      '需要礼仪教会风格网站（讲道、周报、活动），非技术同工可维护，且避免商业教会 SaaS 观感。',
    constraint:
      '交付可上传正式 WordPress 主机的主题包，同时提供零 PHP 本机预览，方便牧师上线前审阅版面。',
    delivery:
      '自订 WordPress 主题（自定义内容类型 + Customizer 教会资料 + 简码）、Node 预览/导出工具（中/英切换）、打印样式、社交 og:image，以及可分享的静态 zip 供离线审阅。',
    metrics: [
      'Pages 在线预览（中/英）',
      'WordPress 主题 zip',
      '本机预览（无需 PHP）',
      '打印审阅样式',
    ],
    architecture: [
      'WordPress 主题注册讲道、周报、活动等自定义内容类型，并通过 Customizer 管理聚会时间、地址与联系方式，同工无需触碰 PHP。',
      '线上 WordPress 与静态 Node 导出预览共用同一份主题 CSS，防止审阅稿与正式站产生视觉偏差。',
      '专用打印样式隐藏导航栏、嵌入地图与视频播放器，保留品牌标识、聚会排期与联系信息，便于纸本审阅。',
    ],
    tradeoffs: [
      '自建轻量 Node 静态导出器而非要求牧师安装 LocalWP/Docker，大幅降低早期审阅沟通门槛。',
      '选用克制的排版与礼仪视觉风格，而非 Elementor/Divi 等重型页面构建器，确保加载迅速且同工不会误破版式层级。',
    ],
    verification: [
      'GitHub Actions CI 在 Node 22 上自动校验主题打包与静态导出流程。',
      '繁体中文默认版（/）与英文版（/en/）同步发布至 GitHub Pages，并共用 og-image.png 社交元数据。',
    ],
    links: [
      { label: '打开在线预览（中文）', href: rongenBase, external: true },
      { label: '打开英文预览', href: `${rongenBase}en/`, external: true },
      {
        label: '查看 GitHub 源码',
        href: `${GITHUB_PROFILE}/rongen-church`,
        external: true,
      },
    ],
    link: rongenBase,
    linkLabel: '打开在线预览',
  },
]

/**
 * Look up a localized case study by slug.
 * @param {string | null | undefined} id
 * @param {'en' | 'zh'} [lang]
 */
export function getCaseStudyById(id, lang = 'en') {
  const list = lang === 'en' ? caseStudiesEn : caseStudiesZh
  return list.find((item) => item.id === id) || null
}

/**
 * Return previous and next case studies in order (no wrap-around).
 * @param {string} id
 * @param {'en' | 'zh'} [lang]
 */
export function getAdjacentCaseStudies(id, lang = 'en') {
  const list = lang === 'en' ? caseStudiesEn : caseStudiesZh
  const index = list.findIndex((item) => item.id === id)
  if (index === -1) return { prev: null, next: null }
  return {
    prev: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
  }
}
