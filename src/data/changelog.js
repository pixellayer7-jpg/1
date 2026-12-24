/**
 * Curated product changelog for the marketing site.
 * Keep entries milestone-focused (not every commit).
 */
export const changelogEntries = [
  {
    version: '2.3.4',
    date: '2026-12-23',
    product: 'landing',
    titleEn: 'Stack pin: CRM quote detail drawer',
    titleZh: '版本钉选：CRM 报价详情抽屉',
    highlightsEn: [
      'Calculator v2.13.0 opens a CRM quote drawer with linked leads, notes, and resource-scoped audit events',
      'Quote API v2.12.0 filters `GET /api/v1/audit` by optional `resourceId`',
    ],
    highlightsZh: [
      '计算器 v2.13.0 打开 CRM 报价抽屉，展示关联线索、备注与该资源的审计事件',
      '报价 API v2.12.0 支持用可选 `resourceId` 筛选 `GET /api/v1/audit`',
    ],
  },
  {
    version: '2.13.0',
    date: '2026-12-23',
    product: 'calculator',
    titleEn: 'CRM quote detail drawer',
    titleZh: 'CRM 报价详情抽屉',
    highlightsEn: [
      'Quotes tab Details shows notes, linked leads, and audit events for that quote without leaving the list',
      'Zero-config `?admin=1` demo stays interview-safe; live audit uses the new resourceId filter',
    ],
    highlightsZh: [
      '报价页详情展示备注、关联线索与该报价审计事件，无需离开列表',
      '零配置 `?admin=1` 演示仍可面试使用；线上审计走新的 resourceId 筛选',
    ],
  },
  {
    version: '2.12.0',
    date: '2026-12-23',
    product: 'api',
    titleEn: 'Audit log filter by resource id',
    titleZh: '审计日志按资源编号筛选',
    highlightsEn: [
      'GET /api/v1/audit accepts optional resourceId for a quote, lead, or backup snapshot',
    ],
    highlightsZh: [
      'GET /api/v1/audit 支持按报价、线索或备份快照的 resourceId 筛选',
    ],
  },
  {
    version: '2.3.3',
    date: '2026-12-20',
    product: 'landing',
    titleEn: 'Stack pin: calculator v2.12.2 portal status',
    titleZh: '版本钉选：计算器 v2.12.2 门户状态',
    highlightsEn: [
      'Calculator v2.12.2 drives live portal milestones from estimator-api quote status (sent / accepted / declined)',
    ],
    highlightsZh: [
      '计算器 v2.12.2 让线上门户里程碑跟随 estimator-api 报价状态（已发送 / 已接受 / 已拒绝）',
    ],
  },
  {
    version: '2.3.2',
    date: '2026-12-19',
    product: 'landing',
    titleEn: 'Stack pin: calculator v2.12.1 coverage',
    titleZh: '版本钉选：计算器 v2.12.1 覆盖率',
    highlightsEn: [
      'Calculator v2.12.1 keeps proposal UUID hydrate and restores CI coverage gates',
    ],
    highlightsZh: ['计算器 v2.12.1 保持提案 UUID 回填，并恢复 CI 覆盖率门槛'],
  },
  {
    version: '2.3.1',
    date: '2026-12-19',
    product: 'landing',
    titleEn: 'Stack pin: proposal live-API hydrate',
    titleZh: '版本钉选：提案页线上 API 回填',
    highlightsEn: [
      'Calculator v2.12.0 loads `?proposal=sow&ref=<uuid>` from estimator-api when VITE_QUOTE_API_URL is set',
    ],
    highlightsZh: [
      '计算器 v2.12.0 在配置 VITE_QUOTE_API_URL 后，可用 `?proposal=sow&ref=<uuid>` 从 estimator-api 回填提案',
    ],
  },
  {
    version: '2.12.0',
    date: '2026-12-19',
    product: 'calculator',
    titleEn: 'Proposal hydrate by quote UUID',
    titleZh: '提案页按报价 UUID 回填',
    highlightsEn: [
      'With VITE_QUOTE_API_URL, ?proposal=sow&ref=<uuid> GETs the saved quote; share links can carry only the API id',
      'Live quote badge; falls back to URL/local params if the fetch fails',
    ],
    highlightsZh: [
      '配置 VITE_QUOTE_API_URL 后，?proposal=sow&ref=<uuid> 拉取已保存报价；分享链接可以只带编号',
      '显示线上报价徽章；请求失败时回退到链接/本地参数',
    ],
  },
  {
    version: '2.3.0',
    date: '2026-12-19',
    product: 'landing',
    titleEn: 'Pages can POST leads when the quote API is live',
    titleZh: '报价 API 上线后主站可提交线索',
    highlightsEn: [
      'GitHub Pages builds read VITE_LEAD_API_URL (or VITE_QUOTE_API_URL) from Actions variables or secrets',
      'The contact form keeps the zero-config mailto / Formspree path until that URL is set at build time',
    ],
    highlightsZh: [
      'GitHub Pages 构建从 Actions 变量或密钥读取 VITE_LEAD_API_URL（或回退到 VITE_QUOTE_API_URL）',
      '构建时未设置该地址前，联系表单继续走零配置的 mailto / Formspree 路径',
    ],
  },
  {
    version: '2.11.0',
    date: '2026-12-19',
    product: 'calculator',
    titleEn: 'CRM stays interview-safe when the live API is wired',
    titleZh: '接入线上 API 后 CRM 仍可面试演示',
    highlightsEn: [
      'Wired API without a saved token still opens the demo CRM; live mode is opt-in via token or ?live=1',
      'Pages workflow accepts quote/lead API URLs as Actions variables or secrets',
      'Calculator action aria-labels include the visible button text for WCAG name matching',
    ],
    highlightsZh: [
      '已接入 API 但未保存令牌时，CRM 仍打开演示数据；线上模式需令牌或 ?live=1',
      'Pages 工作流可用 Actions 变量或密钥配置报价/线索 API 地址',
      '计算器操作按钮的无障碍名称包含可见文案',
    ],
  },
  {
    version: '2.11.0',
    date: '2026-12-19',
    product: 'api',
    titleEn: 'Production-safe defaults for a public API deploy',
    titleZh: '面向公开部署的生产安全默认值',
    highlightsEn: [
      'Production refuses to start without LIST_QUOTES_TOKEN or API_TOKENS; CORS defaults to the GitHub Pages origin',
      'Render blueprint generates an admin token and documents ephemeral free-plan SQLite',
    ],
    highlightsZh: [
      '生产环境缺少 LIST_QUOTES_TOKEN 或 API_TOKENS 时拒绝启动；CORS 默认限制为 GitHub Pages 源',
      'Render 蓝图会生成管理员令牌，并说明免费档 SQLite 为临时存储',
    ],
  },
  {
    version: '2.2.0',
    date: '2026-12-16',
    product: 'landing',
    titleEn: 'Deep-linkable case study pages & milestones narrative',
    titleZh: '可深链案例详情页与最近里程碑叙事',
    highlightsEn: [
      'Dedicated ?case=<id> reader view with architecture, trade-offs, verification evidence, print/PDF, and copyable share link (plus browser Back/Forward)',
      'New #milestones narrative summarizing the Oct – Dec 2026 evolution across landing, calculator, and API with one-click copy summary',
    ],
    highlightsZh: [
      '新增 ?case=<id> 独立案例阅读页，涵盖架构、技术权衡、验证证据、打印/PDF 与一键复制链接（支持浏览器前进/后退）',
      '新增 #milestones 里程碑叙事区，梳理 2026 年 10–12 月主站、计算器与 API 演进，支持一键复制面试摘要',
    ],
  },
  {
    version: '2.10.0',
    date: '2026-12-18',
    product: 'calculator',
    titleEn: 'CRM project type + date-range filters',
    titleZh: 'CRM 项目类型与日期区间筛选',
    highlightsEn: [
      'Quotes/leads: filter by project type and inclusive UTC from/to dates in demo and live API modes',
      'Export passes the same filters; pairs with estimator-api v2.10 list/export query params',
    ],
    highlightsZh: [
      '报价/线索：演示与线上模式均可按项目类型与含首尾的 UTC 起止日期筛选',
      '导出沿用同一套筛选；对接 estimator-api v2.10 列表/导出查询参数',
    ],
  },
  {
    version: '2.10.0',
    date: '2026-12-18',
    product: 'api',
    titleEn: 'List/export projectType + date-range filters',
    titleZh: '列表/导出支持项目类型与日期区间',
    highlightsEn: [
      'GET quotes/leads and export endpoints accept projectType and inclusive UTC from/to (YYYY-MM-DD on createdAt)',
      'Invalid type/range → 400; responses echo the active filters',
    ],
    highlightsZh: [
      '报价/线索列表与导出支持 projectType 与含首尾的 UTC from/to（createdAt 的 YYYY-MM-DD）',
      '非法类型或区间返回 400；响应回显当前筛选条件',
    ],
  },
  {
    version: '2.9.0',
    date: '2026-12-15',
    product: 'calculator',
    titleEn: 'Live-API client portal & PDF-ready proposal evidence',
    titleZh: '客户门户线上 API 回填与 PDF 就绪提案证据',
    highlightsEn: [
      'v2.9.0: ?portal=quote&ref=<uuid> (or load=) hydrates saved quotes from estimator-api when VITE_QUOTE_API_URL is set, with URL/local fallback',
      'v2.8.0: one-click Download PDF evidence saves print-ready proposal + deposit invoice HTML files without popups',
    ],
    highlightsZh: [
      'v2.9.0：配置 VITE_QUOTE_API_URL 后，?portal=quote&ref=<uuid>（或 load=）从 estimator-api 拉取已保存报价，失败自动回退链接/本地参数',
      'v2.8.0：一键下载 PDF 就绪证据包，直接导出提案 + 定金发票可打印 HTML，无需弹窗',
    ],
  },
  {
    version: '2.9.0',
    date: '2026-12-14',
    product: 'api',
    titleEn: 'Optional CRM change notifications',
    titleZh: '可选 CRM 变更通知',
    highlightsEn: [
      'Non-blocking Formspree webhook or Resend email on lead.created, quote.patch, and lead.patch; /health exposes notifyConfigured',
    ],
    highlightsZh: [
      '线索创建及报价/线索更新时异步发送 Formspree Webhook 或 Resend 邮件；/health 返回 notifyConfigured',
    ],
  },
  {
    version: '2.8.0',
    date: '2026-12-05',
    product: 'stack',
    titleEn: 'Postgres dual-driver, RBAC, audit log & full CRM',
    titleZh: 'Postgres 双驱动、RBAC、审计日志与完整 CRM',
    highlightsEn: [
      'API v2.0–v2.8: optional DATABASE_URL PostgreSQL, multi-token roles (admin/crm/readonly via /me), audit log, notes, filter/search/pagination, Bearer CSV/JSON export, and stats series',
      'Calculator v2.7.19–v2.7.27: matching CRM filters, search, inline notes, live export, Audit tab, day/week charts, readonly role UI, and empty/error/Retry states',
    ],
    highlightsZh: [
      'API v2.0–v2.8：可选 DATABASE_URL PostgreSQL、多令牌角色（admin/crm/readonly，经 /me）、审计日志、备注、筛选/搜索/分页、Bearer CSV/JSON 导出与趋势统计',
      '计算器 v2.7.19–v2.7.27：配套 CRM 筛选、搜索、行内备注、线上导出、审计页、按日/周图表、只读角色界面与空态/错误/重试',
    ],
  },
  {
    version: '2.1.27',
    date: '2026-10-25',
    product: 'landing',
    titleEn: 'Live stats figures covered',
    titleZh: '数据一览补齐测试',
    highlightsEn: [
      'Stats: English and Chinese figures, a live saved-quote count, a failed request, and a response that arrives after unmount',
      'Line coverage 98% → 99%; gates raised to match. Calculator v2.7.15 covers the form and contact handoff',
    ],
    highlightsZh: [
      '数据一览：中英文数字、线上已保存估算、请求失败，以及卸载后才返回的响应',
      '行覆盖率 98% → 99%，门槛同步提高。计算器 v2.7.15 补齐表单与联系交接',
    ],
  },
  {
    version: '2.1.26',
    date: '2026-10-18',
    product: 'landing',
    titleEn: 'ESLint 10 on the landing site',
    titleZh: '主站接入 ESLint 10',
    highlightsEn: [
      'Same flat config as the calculator: React Hooks, @eslint-react, Prettier. CI fails on a lint error',
      'Removed an unused import the new check caught in the pricing sync script',
    ],
    highlightsZh: [
      '与计算器同一套扁平配置：React Hooks、@eslint-react、Prettier。出现 lint 错误即 CI 失败',
      '新检查发现并删掉了价格同步脚本里一处未使用的导入',
    ],
  },
  {
    version: '2.1.25',
    date: '2026-10-17',
    product: 'landing',
    titleEn: 'Contact, hero, and walkthrough covered',
    titleZh: '联系表单、首屏与走查补齐测试',
    highlightsEn: [
      'Tests for the contact form (handoff, mailto, Formspree, lead API), mobile nav, and copy-path reset',
      'Line coverage 87% → 98%; gates raised to match. Calculator v2.7.12 covers CRM and the client portal',
    ],
    highlightsZh: [
      '补上联系表单（交接、mailto、Formspree、询盘 API）、移动端导航和复制路径复位的测试',
      '行覆盖率 87% → 98%，门槛同步提高。计算器 v2.7.12 补齐 CRM 与客户门户',
    ],
  },
  {
    version: '2.1.24',
    date: '2026-10-13',
    product: 'landing',
    titleEn: 'Automated accessibility checks',
    titleZh: '自动化无障碍检查',
    highlightsEn: [
      'axe-core scans in Playwright (WCAG 2.1 AA) fail CI on serious issues; fixed button contrast (2.8:1 → 6.5:1) and underlined in-text links',
      'New tests for lead API, clipboard fallback and contact hydration: ~87% lines; calculator v2.7.11 ~86%',
    ],
    highlightsZh: [
      'Playwright 中加入 axe-core 扫描（WCAG 2.1 AA），出现严重问题即 CI 失败；修复按钮对比度（2.8:1 → 6.5:1），正文链接加下划线',
      '新增询盘 API、剪贴板回退与联系表单回填测试：行覆盖约 87%；计算器 v2.7.11 约 86%',
    ],
  },
  {
    version: '2.1.23',
    date: '2026-10-13',
    product: 'landing',
    titleEn: 'Coverage gates across the stack',
    titleZh: '全栈覆盖率门槛',
    highlightsEn: [
      'CI fails on a coverage drop: landing ~76% lines, calculator v2.7.10 ~80%, API v1.2.1 ~96%',
      'API gains ESLint + Prettier, matching the frontends; coverage tables in each CI job summary',
    ],
    highlightsZh: [
      '覆盖率下降即 CI 失败：主站行约 76%、计算器 v2.7.10 约 80%、API v1.2.1 约 96%',
      'API 新增 ESLint + Prettier，与前端一致；各仓库 CI 摘要显示覆盖率表',
    ],
  },
  {
    version: '2.1.22',
    date: '2026-10-12',
    product: 'landing',
    titleEn: 'Playwright e2e in CI for landing and calculator',
    titleZh: '主站与计算器接入 Playwright 端到端测试',
    highlightsEn: [
      'Landing: ?section=walkthrough scroll, copy path, language persistence, pricing deep links',
      'Calculator v2.7.9: full quote → proposal → acceptance → CRM path in a real browser; Rongen v1.2.5 moves to Node 22',
    ],
    highlightsZh: [
      '主站：?section=walkthrough 定位、复制路径、语言记忆、定价深链',
      '计算器 v2.7.9：真实浏览器跑通报价 → 提案 → 签署 → CRM；Rongen v1.2.5 升到 Node 22',
    ],
  },
  {
    version: '2.1.21',
    date: '2026-10-08',
    product: 'landing',
    titleEn: 'Landing and calculator on React 19',
    titleZh: '主站与计算器升级 React 19',
    highlightsEn: [
      'React 19.3 + Vite 8.3.3 on landing (v2.1.21) and calculator (v2.7.8)',
      'All 146 tests pass unchanged; builds verified in a real browser; npm audit clean',
    ],
    highlightsZh: [
      '主站（v2.1.21）与计算器（v2.7.8）升级 React 19.3 + Vite 8.3.3',
      '146 项测试无需改动全部通过；构建经真实浏览器验证；npm audit 零漏洞',
    ],
  },
  {
    version: '2.7.7',
    date: '2026-10-05',
    product: 'calculator',
    titleEn: 'Calculator: zero lint warnings',
    titleZh: '计算器：Lint 零警告',
    highlightsEn: [
      'Refactored setState-in-effect in calculator, contact form, and CRM; rule back to error',
      'CRM live auto-load ignores stale responses; 122 tests',
    ],
    highlightsZh: [
      '重构计算器、留言表单、CRM 的 effect 内 setState；规则恢复为 error',
      'CRM 线上自动加载忽略过期响应；共 122 项测试',
    ],
  },
  {
    version: '1.2.0',
    date: '2026-10-05',
    product: 'api',
    titleEn: 'API on Fastify plugins 11 and Node 22',
    titleZh: 'API 升级 Fastify 插件 11 与 Node 22',
    highlightsEn: [
      '@fastify/cors 11 + rate-limit 11; CORS methods pinned so CRM PATCH preflights still pass (new test)',
      'Node 22 across engines, CI, and Docker — all five repos now on the same runtime',
    ],
    highlightsZh: [
      '@fastify/cors 11 + rate-limit 11；显式声明 CORS 方法，CRM 的 PATCH 预检不受影响（新增测试）',
      'engines、CI、Docker 统一 Node 22 — 五个仓库运行时一致',
    ],
  },
  {
    version: '2.1.20',
    date: '2026-10-02',
    product: 'landing',
    titleEn: 'Landing toolchain: Vite 8, Vitest 5',
    titleZh: '主站工具链：Vite 8、Vitest 5',
    highlightsEn: [
      'Vite 8 + plugin-react 6, Vitest 5 + jsdom 29; all 24 tests pass unchanged',
      'npm audit clean; CI and .nvmrc on Node 22 to match the calculator',
    ],
    highlightsZh: [
      'Vite 8 + plugin-react 6、Vitest 5 + jsdom 29；24 项测试无需改动全部通过',
      'npm audit 零漏洞；CI 与 .nvmrc 升到 Node 22，与计算器一致',
    ],
  },
  {
    version: '2.7.6',
    date: '2026-10-01',
    product: 'calculator',
    titleEn: 'Calculator toolchain: Vite 8, Vitest 5, ESLint 10',
    titleZh: '计算器工具链：Vite 8、Vitest 5、ESLint 10',
    highlightsEn: [
      'Major dev-tooling upgrade with all 117 tests passing unchanged; npm audit clean',
      'CI moves to Node 22 (Node 20 is end-of-life)',
    ],
    highlightsZh: [
      '开发工具链大版本升级，117 项测试无需改动全部通过；npm audit 零漏洞',
      'CI 升到 Node 22（Node 20 已停止维护）',
    ],
  },
  {
    version: '2.1.19',
    date: '2026-09-29',
    product: 'landing',
    titleEn: 'Copied walkthrough path includes one-pager + API spec',
    titleZh: '复制的走查路径附带一页纸与 API 规格',
    highlightsEn: [
      'Copy full path now appends the interview one-pager and static OpenAPI links',
      'One paste gives interviewers the frontend demo, API script, and spec',
    ],
    highlightsZh: [
      '「复制整条路径」末尾附上面试一页纸与静态 OpenAPI 链接',
      '粘贴一次即可给面试官前端演示、API 脚本与接口规格',
    ],
  },
  {
    version: '2.7.5',
    date: '2026-09-25',
    product: 'calculator',
    titleEn: 'Calculator ?section= deep links',
    titleZh: '计算器支持 ?section= 深链',
    highlightsEn: [
      '?section=changelog|contact|calc|pricing scrolls like the marketing site',
      'Expanded sitemap.xml + robots.txt note for crawlable section URLs',
    ],
    highlightsZh: [
      '?section=changelog|contact|calc|pricing 与主站同样可滚动定位',
      '扩展 sitemap.xml 与 robots.txt 便于收录 section URL',
    ],
  },
  {
    version: '2.1.18',
    date: '2026-09-23',
    product: 'landing',
    titleEn: 'Interview one-pager on hero, walkthrough, footer',
    titleZh: '首屏 / 走查 / 页脚链到面试一页纸',
    highlightsEn: [
      'Hero badge, walkthrough toolbar + note, and footer link to INTERVIEW-DEMO.md',
      'Same zero-config script used for frontend 5 min + API demo:curl',
    ],
    highlightsZh: [
      '首屏徽章、走查工具栏与备注、页脚链到 INTERVIEW-DEMO.md',
      '与前端 5 分钟 + API demo:curl 同一套零配置脚本',
    ],
  },
  {
    version: '1.1.3',
    date: '2026-09-23',
    product: 'api',
    titleEn: 'Static OpenAPI export in docs/',
    titleZh: 'docs/ 静态导出 OpenAPI',
    highlightsEn: [
      'Committed docs/openapi.json — open in GitHub without starting the API',
      'npm run docs:openapi regenerates from the same buildOpenApiDocument as /api/v1/openapi.json',
    ],
    highlightsZh: [
      '提交 docs/openapi.json — 无需起 API 即可在 GitHub 打开',
      'npm run docs:openapi 与线上 /api/v1/openapi.json 同源生成',
    ],
  },
  {
    version: '2.1.17',
    date: '2026-09-17',
    product: 'landing',
    titleEn: 'Sitemap deep links via ?section=',
    titleZh: 'Sitemap 深链支持 ?section=',
    highlightsEn: [
      'sitemap.xml lists walkthrough, changelog, cases, pricing, contact (and lang variants)',
      'Opening ?section=<id> scrolls to that block — crawler-friendly vs hash-only URLs',
      'robots.txt notes the section deep-link pattern',
    ],
    highlightsZh: [
      'sitemap.xml 列出 walkthrough、changelog、cases、pricing、contact（含语言变体）',
      '打开 ?section=<id> 会滚到对应区块 — 比纯 hash 更利于收录',
      'robots.txt 注明 section 深链用法',
    ],
  },
  {
    version: '1.1.2',
    date: '2026-09-16',
    product: 'api',
    titleEn: 'Richer OpenAPI with request examples',
    titleZh: '更完整的 OpenAPI 与请求示例',
    highlightsEn: [
      '/api/v1/openapi.json now includes schemas, examples, Bearer security, tags, and servers',
      'Interview-ready QuoteCreate / LeadCreate / PATCH status samples',
    ],
    highlightsZh: [
      '/api/v1/openapi.json 含 schemas、示例、Bearer、tags 与 servers',
      '面试可用的 QuoteCreate / LeadCreate / PATCH 状态示例',
    ],
  },
  {
    version: '1.2.4',
    date: '2026-09-16',
    product: 'stack',
    titleEn: 'Rongen README: print + og:image in English summary',
    titleZh: '荣恩堂 README：英文摘要补 print / og',
    highlightsEn: [
      'English portfolio blurb documents print-for-pastor-review and social og-image',
      'Chinese header also links the live og-image.png',
    ],
    highlightsZh: [
      '英文作品集摘要写明打印审阅与社交 og-image',
      '中文页首也链到线上 og-image.png',
    ],
  },
  {
    version: '2.7.3',
    date: '2026-09-15',
    product: 'calculator',
    titleEn: 'In-app changelog on the quote calculator',
    titleZh: '报价计算器站内更新日志',
    highlightsEn: [
      'Calculator #changelog bilingual timeline (proposal → portal → CRM)',
      'Ecosystem strip and footer link to recent calculator releases',
      'Tips point to landing #walkthrough and API demo:curl',
    ],
    highlightsZh: [
      '计算器 #changelog 中英时间线（提案 → 门户 → CRM）',
      '产品链、页脚链到计算器近期版本',
      '引导主站 #walkthrough 与 API demo:curl',
    ],
  },
  {
    version: '2.1.16',
    date: '2026-09-12',
    product: 'landing',
    titleEn: 'Copy walkthrough path + changelog tip',
    titleZh: '复制走查路径 + Changelog 引导',
    highlightsEn: [
      'Walkthrough section: one-click copy of the full demo URL path for interview emails',
      'Changelog tip points newcomers to #walkthrough before reading releases',
    ],
    highlightsZh: [
      '走查区一键复制完整演示路径，方便发面试邮件',
      'Changelog 顶部引导先看 #walkthrough 再浏览版本',
    ],
  },
  {
    version: '2.7.2',
    date: '2026-09-11',
    product: 'calculator',
    titleEn: 'Social og:image for the quote calculator',
    titleZh: '报价计算器社交分享预览图',
    highlightsEn: [
      '1200×630 og-image.svg for LinkedIn / X link previews',
      'Build injects og:image, twitter:summary_large_image, and canonical URL',
      'Default site URL fallback matches GitHub Pages demo',
    ],
    highlightsZh: [
      '1200×630 og-image.svg，方便 LinkedIn / X 链接预览',
      '构建注入 og:image、twitter:summary_large_image 与 canonical',
      '默认站点 URL 回退对齐 GitHub Pages 演示',
    ],
  },
  {
    version: '2.7.1',
    date: '2026-09-04',
    product: 'calculator',
    titleEn: 'Ecosystem links to Rongen + walkthrough',
    titleZh: '产品链链到荣恩堂与走查',
    highlightsEn: [
      'Calculator ecosystem strip links Rongen (zh/EN) and landing #walkthrough',
      'Footer cross-link to the live client church preview',
      'Still zero-config — no API secrets required for the interview path',
    ],
    highlightsZh: [
      '计算器产品链条带链到荣恩堂（中/EN）与主站 #walkthrough',
      '页脚增加客户堂会预览交叉链接',
      '仍为零配置 — 面试走查不需要 API 密钥',
    ],
  },
  {
    version: '1.2.3',
    date: '2026-09-04',
    product: 'stack',
    titleEn: 'Rongen print stylesheet for pastor review',
    titleZh: '荣恩堂打印样式供牧师审阅',
    highlightsEn: [
      'Print CSS hides menus, maps, and video; keeps brand and contact details',
      'On-screen print hint (Ctrl/⌘+P) on the bilingual Pages preview',
      'Theme CSS shared by WordPress and the zero-PHP preview export',
    ],
    highlightsZh: [
      '打印样式隐藏选单、地图与影片，保留品牌与联系信息',
      '双语 Pages 预览页提示 Ctrl/⌘+P 可打印审阅',
      '主题 CSS 同时用于 WordPress 与零 PHP 预览导出',
    ],
  },
  {
    version: '1.1.1',
    date: '2026-09-08',
    product: 'api',
    titleEn: 'API docs: leads, PATCH, stats, OpenAPI',
    titleZh: 'API 文档：线索、PATCH、统计、OpenAPI',
    highlightsEn: [
      'README endpoint table matches live routes (quotes, leads, stats, openapi.json)',
      'Documents Bearer auth for list/PATCH and public quote share by UUID',
      'Curl examples for leads lifecycle and status updates',
    ],
    highlightsZh: [
      'README 端点表与现网路由一致（报价、线索、统计、openapi.json）',
      '说明列表/PATCH 的 Bearer 鉴权，以及按 UUID 公开分享报价',
      '补充线索生命周期与状态更新的 curl 示例',
    ],
  },
  {
    version: '2.1.15',
    date: '2026-09-03',
    product: 'landing',
    titleEn: 'Public 5-minute walkthrough section',
    titleZh: '公开 5 分钟走查引导区',
    highlightsEn: [
      'New #walkthrough section: landing → calculator → proposal → CRM → Rongen',
      'Nav, footer, and ecosystem strip link to the guided demo path',
      'Zero-config path — no Formspree or API secrets required',
    ],
    highlightsZh: [
      '新增 #walkthrough：主站 → 计算器 → 提案 → CRM → 荣恩堂',
      '导航、页脚与产品链入口链到引导走查',
      '零配置路径 — 无需 Formspree 或 API 密钥',
    ],
  },
  {
    version: '2.1.14',
    date: '2026-09-01',
    product: 'landing',
    titleEn: 'Client site spotlight + interview-ready polish',
    titleZh: '客户站露出 + 面试走查打磨',
    highlightsEn: [
      'Hero badges call out the live Rongen church preview alongside landing and calculator demos',
      'Ecosystem strip, footer, and case studies deep-link to Rongen (zh/en), proposal (?proposal=sow), and CRM (?admin=1)',
      'Print stylesheet and Open Graph meta (site URL fallback) for walkthroughs and link previews',
      'Language toggle uses aria-pressed for clearer screen-reader state',
    ],
    highlightsZh: [
      '首屏徽章展示荣恩堂客户站在线预览，与主站、计算器并列',
      '产品链、页脚与案例研究深链荣恩堂（中/EN）、提案（?proposal=sow）与 CRM（?admin=1）',
      '打印样式与 Open Graph 元数据（站点 URL 回退），方便面试走查与链接预览',
      '语言切换增加 aria-pressed，读屏状态更清晰',
    ],
  },
  {
    version: '2.7.0',
    date: '2026-08-18',
    product: 'stack',
    titleEn: 'Engagement record + CRM this-browser status',
    titleZh: '合作记录 + CRM 本机状态',
    highlightsEn: [
      'Download JSON/Markdown engagement evidence after signing (quote, signer, deposit, kickoff)',
      'CRM admin shows the current browser quote, stage, and download — demo data stays separate',
      'Completing the kickoff checklist hands next action to PixelLayer — still zero-config',
    ],
    highlightsZh: [
      '签署后可下载 JSON/Markdown 合作证据（报价、签署人、定金、开工）',
      'CRM 管理显示本浏览器当前报价、阶段与下载 — 与演示数据分开',
      '开工清单完成后，下一步交给 PixelLayer — 仍为零配置',
    ],
  },
  {
    version: '2.6.0',
    date: '2026-08-17',
    product: 'stack',
    titleEn: 'Typed proposal acceptance + kickoff checklist',
    titleZh: '键入接受提案 + 开工清单',
    highlightsEn: [
      'Proposal requires a typed name; SOW dates and payment method fill from the same quote',
      'Client portal can mark the deposit as sent and track kickoff assets / copy / access',
      'Signature and checklist stay in this browser — still zero-config, no payment processor',
    ],
    highlightsZh: [
      '提案需键入姓名；SOW 日期与支付方式由同一报价自动填入',
      '客户门户可标记定金已汇出，并勾选开工素材 / 文案 / 权限',
      '签署与清单仅保存在本浏览器 — 仍为零配置，无需支付网关',
    ],
  },
  {
    version: '2.5.0',
    date: '2026-08-17',
    product: 'stack',
    titleEn: 'Shareable in-app proposal + named client',
    titleZh: '可分享站内提案 + 客户名称贯通',
    highlightsEn: [
      'Calculator “Open proposal” opens ?proposal=sow with the same price, scope, and quote ID',
      'Clients review SOW / deposit invoice in-app, then Accept into the matching portal',
      'Optional client name flows through proposal, invoice, portal, and share links — still zero-config',
    ],
    highlightsZh: [
      '计算器「打开提案」打开 ?proposal=sow，价格、范围与报价编号一致',
      '客户可在站内审阅 SOW / 定金发票，接受后进入对应门户',
      '可选客户名称贯通提案、发票、门户与分享链接 — 仍为零配置',
    ],
  },
  {
    version: '2.4.0',
    date: '2026-08-17',
    product: 'stack',
    titleEn: 'Quote-hydrated client portal + accept scope',
    titleZh: '报价灌水的客户门户 + 接受范围',
    highlightsEn: [
      'Calculator “Preview client portal” opens ?portal=quote with the same price, scope, and quote ID',
      'Clients can accept the indicative scope in-browser; CRM rows link to matching portals',
      'Portal artifacts print the SOW and deposit invoice for that quote — still zero-config',
    ],
    highlightsZh: [
      '计算器「预览客户状态页」打开 ?portal=quote，价格、范围与报价编号一致',
      '客户可在浏览器内接受参考范围；CRM 行链到对应门户',
      '门户交付物可打印该报价的 SOW 与定金发票 — 仍为零配置',
    ],
  },
  {
    version: '2.3.0',
    date: '2026-07-16',
    product: 'stack',
    titleEn: 'Client project status portal demo',
    titleZh: '客户项目状态页演示',
    highlightsEn: [
      'Zero-config ?portal=demo with progress, milestones, deliverables, updates, and next action',
      'Linked from CRM admin and both product ecosystem strips',
      'Representative data only — no real client information',
    ],
    highlightsZh: [
      '零配置 ?portal=demo：进度、里程碑、交付物、动态与下一步',
      '从 CRM 管理和两站产品链入口均可访问',
      '仅使用典型演示数据，不包含真实客户信息',
    ],
  },
  {
    version: '2.1.5',
    date: '2026-07-15',
    product: 'landing',
    titleEn: 'Deeper case studies (problem → metrics)',
    titleZh: '案例研究加深（问题 → 指标）',
    highlightsEn: [
      'Each case now documents problem, constraint, delivery, and metrics',
      'Links map to live demos (landing, pricing, calculator/CRM)',
    ],
    highlightsZh: [
      '每个案例写明问题、约束、交付与结果指标',
      '链接对应在线演示（主站、定价、计算器/CRM）',
    ],
  },
  {
    version: '2.2.0',
    date: '2026-07-13',
    product: 'stack',
    titleEn: 'CRM demo mode + printable proposal & deposit invoice',
    titleZh: 'CRM 演示模式 + 可打印提案与定金发票',
    highlightsEn: [
      'Calculator CRM (?admin=1) works offline with seed data — no API secrets for walkthroughs',
      'Print-ready SOW HTML and deposit invoice drafts from the same quote state',
      'Client reply templates for estimate → SOW → deposit ops',
    ],
    highlightsZh: [
      '计算器 CRM（?admin=1）零 API 演示数据，面试走查可用',
      '同一报价可打印 HTML 提案与定金发票草案',
      '估算 → SOW → 定金的客户回复邮件模板',
    ],
  },
  {
    version: '2.1.3',
    date: '2026-07-10',
    product: 'landing',
    titleEn: 'Public changelog on the marketing site',
    titleZh: '主站公开版本演进页',
    highlightsEn: [
      'New Changelog section with bilingual release timeline',
      'Footer and ecosystem links to #changelog',
    ],
    highlightsZh: [
      '新增中英双语 Changelog 时间线区块',
      '页脚与产品链入口链到 #changelog',
    ],
  },
  {
    version: '2.1.2',
    date: '2026-07-08',
    product: 'landing',
    titleEn: 'Mailto-first contact',
    titleZh: '联系区以邮件为主',
    highlightsEn: [
      'Primary CTA opens a prefilled email draft',
      'One-click copy email; removed “form configuring” copy',
    ],
    highlightsZh: [
      '主 CTA 打开预填邮件草稿',
      '一键复制邮箱；移除「表单配置中」文案',
    ],
  },
  {
    version: '2.1.1',
    date: '2026-05-28',
    product: 'stack',
    titleEn: 'Quote handoff across landing ↔ calculator',
    titleZh: '主站 ↔ 计算器报价交接',
    highlightsEn: [
      'Calculator can save a quote and continue on the landing contact form',
      'Landing contact hydrates from quote URL / session handoff',
    ],
    highlightsZh: [
      '计算器可保存报价并跳转主站联系表单',
      '主站联系区支持报价 URL / session 预填',
    ],
  },
  {
    version: '2.1.0',
    date: '2026-05-27',
    product: 'stack',
    titleEn: 'Ecosystem strip & CRM admin links',
    titleZh: '产品链条带与 CRM 管理入口',
    highlightsEn: [
      'Visible links: landing · calculator · CRM · API',
      'Unified quote/lead admin on the calculator (?admin=1)',
    ],
    highlightsZh: [
      '展示产品链：主站 · 计算器 · CRM · API',
      '计算器统一报价/线索管理（?admin=1）',
    ],
  },
  {
    version: '2.0.0',
    date: '2026-05-26',
    product: 'stack',
    titleEn: 'Commercial funnel v2',
    titleZh: '商业漏斗 v2',
    highlightsEn: [
      'Case studies, testimonials, booking CTA on the landing site',
      'SOW draft export + optional lead API on the calculator',
      'API leads pipeline and quote status CRM',
    ],
    highlightsZh: [
      '主站：案例模式、客户评价、预约 CTA',
      '计算器：SOW 草案导出 + 可选线索 API',
      'API：线索管道与报价状态 CRM',
    ],
  },
  {
    version: '1.7',
    date: '2026-05-20',
    product: 'landing',
    titleEn: 'Pricing preview & commercial flow',
    titleZh: '价格预览与商业流程',
    highlightsEn: [
      'On-site pricing tiers with deep links into the calculator',
      'Client types, CTA band, commercial-flow documentation',
    ],
    highlightsZh: [
      '站内价格档位，深链到计算器',
      '客户类型、转化条带与商业流程文档',
    ],
  },
  {
    version: '1.5',
    date: '2026-05-15',
    product: 'landing',
    titleEn: 'Scope, legal & calculator handoff',
    titleZh: '交付范围、法律说明与计算器交接',
    highlightsEn: [
      'Deliverables / in-scope vs out-of-scope section',
      'Privacy & terms summaries; contact handoff from calculator',
    ],
    highlightsZh: [
      '交付范围（含/不含）区块',
      '隐私与条款摘要；支持从计算器交接联系信息',
    ],
  },
  {
    version: '1.0',
    date: '2026-05-01',
    product: 'api',
    titleEn: 'Quote API & leads CRM foundation',
    titleZh: '报价 API 与线索 CRM 基础',
    highlightsEn: [
      'POST/GET quotes, optional list auth, Docker / Render deploy path',
      'Leads endpoint and stats for optional online CRM',
    ],
    highlightsZh: [
      '报价读写、可选列表鉴权、Docker / Render 部署路径',
      '线索接口与统计，支撑可选在线 CRM',
    ],
  },
  {
    version: '1.0',
    date: '2026-04-01',
    product: 'landing',
    titleEn: 'Bilingual marketing landing launch',
    titleZh: '双语营销主站上线',
    highlightsEn: [
      'React + Vite landing with EN/中文 switch',
      'Services, projects, process, contact — GitHub Pages live demo',
    ],
    highlightsZh: [
      'React + Vite 主站，支持 EN/中文切换',
      '服务、作品、流程、联系 — GitHub Pages 在线演示',
    ],
  },
]

export const productLabels = {
  landing: { en: 'Landing', zh: '主站' },
  calculator: { en: 'Calculator', zh: '计算器' },
  api: { en: 'API', zh: 'API' },
  stack: { en: 'Stack', zh: '产品链' },
}
