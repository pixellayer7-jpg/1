import { GITHUB_PROFILE, SITE_URL } from '../config/site'

const landingBase = SITE_URL.endsWith('/') ? SITE_URL : `${SITE_URL}/`

/** Current shipped version pins across the four PixelLayer public repos. */
export const stackVersions = [
  {
    id: 'landing',
    labelEn: 'Landing',
    labelZh: '主站',
    version: '2.3.3',
    href: `${GITHUB_PROFILE}/1`,
  },
  {
    id: 'calculator',
    labelEn: 'Calculator',
    labelZh: '计算器',
    version: '2.12.2',
    href: `${GITHUB_PROFILE}/project-estimator`,
  },
  {
    id: 'api',
    labelEn: 'Quote API',
    labelZh: '报价 API',
    version: '2.11.0',
    href: `${GITHUB_PROFILE}/estimator-api`,
  },
  {
    id: 'rongen',
    labelEn: 'Rongen Church',
    labelZh: '荣恩堂',
    version: '1.2.5',
    href: `${GITHUB_PROFILE}/rongen-church`,
  },
]

/**
 * Job-search narrative summarizing Oct – Dec 2026 milestones across the stack.
 * Complements the chronological Changelog by explaining *why* each wave shipped.
 */
export const milestoneChapters = [
  {
    id: 'quality-baseline',
    windowEn: 'Oct 2026',
    windowZh: '2026 年 10 月',
    phase: '01',
    versions: 'Landing v2.1.22–2.1.27 · Calc v2.7.9–2.7.15 · API v1.2.1',
    titleEn: 'Locked in quality, linting, and accessibility gates',
    titleZh: '建立质量、Lint 与无障碍安全网',
    challengeEn:
      'Shipping across three active repos risked silent regressions and contrast issues once backend complexity picked up.',
    challengeZh:
      '三个仓库并行迭代，随着后端复杂度上升，容易出现隐性回归或无障碍对比度问题。',
    shippedEn:
      'Unified ESLint 10 + Prettier, added Playwright e2e and axe-core WCAG 2.1 AA scans, and enforced v8 coverage gates in CI (99% lines on the frontends, 100% on the API).',
    shippedZh:
      '统一 ESLint 10 + Prettier，接入 Playwright e2e 与 axe-core WCAG 2.1 AA 扫描，并在 CI 强制 v8 覆盖率门槛（前端行 99%、API 行 100%）。',
    impactEn:
      'Every subsequent feature shipped safely behind automated checks — catching a contrast issue (2.8:1 → 6.5:1) and stale-response bugs before merge.',
    impactZh:
      '后续每项功能都在自动化门禁下安全上线——提前拦截了按钮对比度（2.8:1 → 6.5:1）与过期响应问题。',
    caseId: 'launch-landing',
  },
  {
    id: 'storage-security',
    windowEn: 'Nov 2026',
    windowZh: '2026 年 11 月',
    phase: '02',
    versions: 'API v1.4–v2.5',
    titleEn: 'Upgraded the API for production storage and role auth',
    titleZh: 'API 升级双驱动存储与多角色权限',
    challengeEn:
      'A single-token SQLite-only API is fine for a prototype, but real freelance/team workflows need Postgres readiness, least-privilege access, and traceability.',
    challengeZh:
      '仅支持单令牌与 SQLite 的 API 适合原型，但真实业务需要 Postgres 备选、最小权限与操作可追溯。',
    shippedEn:
      'Added optional PostgreSQL dual-driver storage via DATABASE_URL alongside node:sqlite, Bearer-gated SQLite backup, Playwright API e2e, multi-token RBAC (admin/crm/readonly + GET /me), and an audit log for PATCH and backup events.',
    shippedZh:
      '在保留零配置 node:sqlite 的同时新增 DATABASE_URL PostgreSQL 双驱动、Bearer 保护备份、Playwright API e2e、多令牌 RBAC（admin/crm/readonly + GET /me）与 PATCH/备份审计日志。',
    impactEn:
      'Proved full-stack backend rigor without sacrificing zero-config local setup for reviewers and interviews.',
    impactZh:
      '在不牺牲面试官本地零配置体验的前提下，补齐了生产级后端存储与安全能力。',
    caseId: 'dashboard-ui',
  },
  {
    id: 'crm-workflows',
    windowEn: 'Nov – Dec 2026',
    windowZh: '2026 年 11 – 12 月',
    phase: '03',
    versions: 'API v2.2–v2.8 · Calc v2.7.19–2.7.27',
    titleEn: 'Built end-to-end operational CRM workflows',
    titleZh: '打通端到端运营 CRM 工作流',
    challengeEn:
      'Operators needed to triage quotes and leads quickly, inspect trends, and export records — without breaking the zero-secret demo walkthrough.',
    challengeZh:
      '运营人员需要快速筛选跟进报价与线索、查看趋势并导出记录，同时不能破坏零密钥演示路径。',
    shippedEn:
      'Shipped status filters, pagination, search (q), inline notes (with schema migration), Bearer CSV/JSON export, day/week stats series charts, an Audit tab, readonly role UI, and explicit empty/error/Retry states.',
    shippedZh:
      '交付状态筛选、分页、搜索（q）、行内备注（含表迁移）、Bearer CSV/JSON 导出、按日/周统计趋势图、审计页、只读角色界面，以及清晰的空态/错误/重试体验。',
    impactEn:
      'The same React CRM smoothly serves live API tokens and offline demo seed data, making 5-minute interviews predictable.',
    impactZh:
      '同一套 React CRM 同时兼容线上令牌与离线种子数据，让 5 分钟面试演示稳定可控。',
    caseId: 'dashboard-ui',
  },
  {
    id: 'delivery-handoff',
    windowEn: 'Dec 2026',
    windowZh: '2026 年 12 月',
    phase: '04',
    versions: 'Calc v2.8–v2.12 · API v2.9–v2.11 · Landing v2.2–v2.3',
    titleEn: 'Closed the client-delivery and live-API loop',
    titleZh: '闭环客户交付与线上 API 联动',
    challengeEn:
      'Clients needed tangible proposal/invoice artifacts to save, operators needed alerts on new leads, and the client portal was still hydrated solely from URL params.',
    challengeZh:
      '客户需要可留存的提案/发票材料，运营需要线索变更提醒，而客户门户此前仅靠 URL 参数回填。',
    shippedEn:
      'Added one-click PDF-ready proposal & deposit invoice HTML downloads, optional non-blocking Formspree/Resend change notifications (exposed on /health), live-API portal and proposal hydration (?portal=quote&ref=<uuid> / ?proposal=sow&ref=<uuid>) with URL fallback, CRM projectType + date-range filters on lists/export, and these deep-linkable case study pages.',
    shippedZh:
      '新增一键下载 PDF 就绪提案与定金发票 HTML 证据包、可选非阻塞 Formspree/Resend 变更通知（/health 可见）、支持 URL 回退的线上 API 门户与提案回填（?portal=quote&ref=<uuid> / ?proposal=sow&ref=<uuid>）、CRM 列表/导出的项目类型与日期区间筛选，以及本组可深链案例详情页。',
    impactEn:
      'Connects every stage of a real client engagement — landing → quote → proposal → notify → live portal → CRM — with verifiable open-source evidence.',
    impactZh:
      '完整串联真实商单全链路——主站 → 报价 → 提案 → 通知 → 线上门户 → CRM——且每一步都有可验证的开源证据。',
    caseId: 'agency-site',
  },
]

/**
 * Plain-text recruiter/interview summary of Oct – Dec 2026 milestones.
 * @param {'en' | 'zh'} [lang]
 */
export function buildMilestonesSummaryText(lang = 'en') {
  const isEn = lang === 'en'
  const header = isEn
    ? 'PixelLayer L.L.C — Recent Milestones (Oct – Dec 2026)'
    : 'PixelLayer L.L.C — 最近里程碑叙事（2026 年 10 – 12 月）'
  const pins = stackVersions
    .map((v) => `${isEn ? v.labelEn : v.labelZh} v${v.version}`)
    .join(' · ')
  const lines = milestoneChapters.map((ch) => {
    const win = isEn ? ch.windowEn : ch.windowZh
    const title = isEn ? ch.titleEn : ch.titleZh
    const impact = isEn ? ch.impactEn : ch.impactZh
    return `${ch.phase}. [${win}] ${title} (${ch.versions})\n   ${impact}`
  })
  const url = `${landingBase}?section=milestones${isEn ? '' : '&lang=zh'}`
  return [header, pins, '', ...lines, '', url].join('\n')
}
