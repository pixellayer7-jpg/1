import { caseStudiesEn, caseStudiesZh } from '../data/caseStudies'
import { buildCaseStudyHref, isPlainLeftClick } from '../utils/caseStudyRoute'

export default function CaseStudies({ lang, onSelectCase }) {
  const isEn = lang === 'en'
  const items = isEn ? caseStudiesEn : caseStudiesZh
  const title = isEn ? 'Case studies' : '案例研究'
  const subtitle = isEn
    ? 'Representative engagements — problem, constraint, delivery, and metrics. Open any card for the full architecture, trade-offs, and verification write-up.'
    : '典型合作 — 问题、约束、交付与结果指标。点开任意卡片即可查看完整架构、技术权衡与验证证据。'
  const labels = isEn
    ? {
        client: 'Profile',
        problem: 'Problem',
        constraint: 'Constraint',
        delivery: 'Delivery',
        metrics: 'Metrics',
        readFull: 'Read case study',
        milestonesCta: 'Read the Oct – Dec 2026 milestones narrative',
      }
    : {
        client: '客户画像',
        problem: '问题',
        constraint: '约束',
        delivery: '交付',
        metrics: '结果指标',
        readFull: '查看完整案例',
        milestonesCta: '阅读 2026 年 10–12 月里程碑叙事',
      }

  function handleOpen(event, id) {
    if (!onSelectCase || !isPlainLeftClick(event)) return
    event.preventDefault()
    onSelectCase(id)
  }

  return (
    <section id="cases" className="section case-studies">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>
        <div className="case-studies-grid">
          {items.map((c) => (
            <article key={c.id} className="case-study-card">
              <p className="case-study-period">{c.period}</p>
              <h3>{c.title}</h3>
              <p className="case-study-client">
                <span className="case-study-label">{labels.client}</span>
                {c.client}
              </p>
              <dl className="case-study-dl">
                <div className="case-study-row">
                  <dt>{labels.problem}</dt>
                  <dd>{c.problem}</dd>
                </div>
                <div className="case-study-row">
                  <dt>{labels.constraint}</dt>
                  <dd>{c.constraint}</dd>
                </div>
                <div className="case-study-row">
                  <dt>{labels.delivery}</dt>
                  <dd>{c.delivery}</dd>
                </div>
              </dl>
              <p className="case-study-metrics-label">{labels.metrics}</p>
              <ul className="case-study-metrics">
                {c.metrics.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <div className="case-study-actions">
                <a
                  href={buildCaseStudyHref(c.id, lang)}
                  className="case-study-link case-study-link--primary"
                  onClick={(event) => handleOpen(event, c.id)}
                >
                  {labels.readFull} →
                </a>
                <a
                  href={c.link}
                  className="case-study-link case-study-link--secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.linkLabel} →
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="case-studies-foot">
          <a href="#milestones">{labels.milestonesCta} →</a>
        </p>
      </div>
    </section>
  )
}
