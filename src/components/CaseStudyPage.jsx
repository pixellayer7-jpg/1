import { useState } from 'react'
import { getAdjacentCaseStudies } from '../data/caseStudies'
import {
  buildCaseStudyHref,
  buildCaseStudyShareUrl,
  isPlainLeftClick,
} from '../utils/caseStudyRoute'
import { copyTextToClipboard } from '../utils/copyEmail'
import { EMAIL } from '../config/site'

export default function CaseStudyPage({
  study,
  lang,
  setLang,
  onBack,
  onSelectCase,
}) {
  const isEn = lang === 'en'
  const [copyState, setCopyState] = useState('idle')
  const { prev, next } = getAdjacentCaseStudies(study.id, lang)

  const t = isEn
    ? {
        eyebrow: `Case study · ${study.period}`,
        back: 'All case studies',
        home: 'Home',
        copy: 'Copy link',
        copied: 'Link copied',
        copyFail: 'Copy failed',
        print: 'Print / PDF',
        role: 'Role',
        profile: 'Profile',
        period: 'Timeline',
        stack: 'Tech stack',
        overview: 'Context & outcome',
        problem: 'Problem',
        constraint: 'Constraint',
        delivery: 'Delivery',
        metrics: 'Key highlights',
        architecture: 'Architecture & implementation',
        tradeoffs: 'Trade-offs & decisions',
        verification: 'Verification & evidence',
        inspect: 'Inspect live & source',
        prev: 'Previous case',
        next: 'Next case',
        milestones: 'See Oct – Dec 2026 milestones',
        walkthrough: '5-minute interview walkthrough',
        contact: 'Discuss a role or project',
      }
    : {
        eyebrow: `案例详情 · ${study.period}`,
        back: '返回全部案例',
        home: '返回首页',
        copy: '复制链接',
        copied: '已复制链接',
        copyFail: '复制失败',
        print: '打印 / PDF',
        role: '角色',
        profile: '客户画像',
        period: '时间跨度',
        stack: '技术栈',
        overview: '背景与交付',
        problem: '问题',
        constraint: '约束',
        delivery: '交付',
        metrics: '关键亮点',
        architecture: '架构与实现',
        tradeoffs: '技术权衡与决策',
        verification: '验证与证据',
        inspect: '在线体验与源码',
        prev: '上一个案例',
        next: '下一个案例',
        milestones: '查看 2026 年 10–12 月里程碑',
        walkthrough: '5 分钟面试走查',
        contact: '沟通岗位或项目',
      }

  const backHref = lang === 'zh' ? './?lang=zh#cases' : './#cases'
  const milestonesHref =
    lang === 'zh' ? './?lang=zh&section=milestones' : './?section=milestones'
  const walkthroughHref =
    lang === 'zh' ? './?lang=zh&section=walkthrough' : './?section=walkthrough'

  function handleBack(event, section = 'cases') {
    if (!isPlainLeftClick(event)) return
    event.preventDefault()
    onBack(section)
  }

  function handleSelect(event, id) {
    if (!isPlainLeftClick(event)) return
    event.preventDefault()
    setCopyState('idle')
    onSelectCase(id)
  }

  async function handleCopy() {
    const ok = await copyTextToClipboard(buildCaseStudyShareUrl(study.id, lang))
    setCopyState(ok ? 'copied' : 'fail')
    window.setTimeout(() => setCopyState('idle'), 2000)
  }

  const copyLabel =
    copyState === 'copied'
      ? t.copied
      : copyState === 'fail'
        ? t.copyFail
        : t.copy

  return (
    <div className="case-page">
      <header className="case-page-header" role="banner">
        <div className="container case-page-header-inner">
          <a
            href={lang === 'zh' ? './?lang=zh' : './'}
            className="logo"
            aria-label={`PixelLayer L.L.C — ${t.home}`}
            onClick={(event) => handleBack(event, '')}
          >
            PixelLayer L.L.C
          </a>
          <div className="case-page-controls no-print">
            <a
              href={backHref}
              className="case-page-back"
              onClick={(event) => handleBack(event, 'cases')}
            >
              ← {t.back}
            </a>
            <button
              type="button"
              className="walkthrough-copy-btn"
              onClick={handleCopy}
            >
              {copyLabel}
            </button>
            <button
              type="button"
              className="walkthrough-copy-btn"
              onClick={() => window.print()}
            >
              {t.print}
            </button>
            <div
              className="lang-switch"
              role="group"
              aria-label={isEn ? 'Language' : '语言'}
            >
              <button
                type="button"
                className={`lang-btn ${isEn ? 'active' : ''}`}
                aria-pressed={isEn}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${!isEn ? 'active' : ''}`}
                aria-pressed={!isEn}
                onClick={() => setLang('zh')}
              >
                中文
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="case-page-main">
        <article className="container case-page-article">
          <header className="case-page-hero">
            <p className="case-page-eyebrow">{t.eyebrow}</p>
            <h1>{study.title}</h1>
            <p className="case-page-summary">{study.summary}</p>
            <dl className="case-page-meta">
              <div>
                <dt>{t.role}</dt>
                <dd>{study.role}</dd>
              </div>
              <div>
                <dt>{t.profile}</dt>
                <dd>{study.client}</dd>
              </div>
              <div>
                <dt>{t.period}</dt>
                <dd>{study.period}</dd>
              </div>
            </dl>
            <div className="case-page-stack-wrap">
              <p className="case-study-metrics-label">{t.stack}</p>
              <ul className="case-study-metrics">
                {study.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </header>

          <section
            className="case-page-block"
            aria-labelledby="case-overview-heading"
          >
            <h2 id="case-overview-heading">{t.overview}</h2>
            <dl className="case-page-dl">
              <div className="case-study-row">
                <dt>{t.problem}</dt>
                <dd>{study.problem}</dd>
              </div>
              <div className="case-study-row">
                <dt>{t.constraint}</dt>
                <dd>{study.constraint}</dd>
              </div>
              <div className="case-study-row">
                <dt>{t.delivery}</dt>
                <dd>{study.delivery}</dd>
              </div>
            </dl>
            <p className="case-study-metrics-label">{t.metrics}</p>
            <ul className="case-study-metrics">
              {study.metrics.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </section>

          <div className="case-page-two-col">
            <section
              className="case-page-block"
              aria-labelledby="case-arch-heading"
            >
              <h2 id="case-arch-heading">{t.architecture}</h2>
              <ul className="case-page-list">
                {study.architecture.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
            <section
              className="case-page-block"
              aria-labelledby="case-tradeoffs-heading"
            >
              <h2 id="case-tradeoffs-heading">{t.tradeoffs}</h2>
              <ul className="case-page-list">
                {study.tradeoffs.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          </div>

          <section
            className="case-page-block"
            aria-labelledby="case-verify-heading"
          >
            <h2 id="case-verify-heading">{t.verification}</h2>
            <ul className="case-page-list">
              {study.verification.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>

          <section
            className="case-page-block"
            aria-labelledby="case-links-heading"
          >
            <h2 id="case-links-heading">{t.inspect}</h2>
            <div className="case-page-links">
              {study.links.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={idx === 0 ? 'btn btn-primary' : 'btn btn-outline'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label} →
                </a>
              ))}
            </div>
          </section>

          <nav
            className="case-page-pager no-print"
            aria-label={isEn ? 'Case study navigation' : '案例切换'}
          >
            <div>
              {prev ? (
                <a
                  href={buildCaseStudyHref(prev.id, lang)}
                  className="case-page-pager-link"
                  onClick={(event) => handleSelect(event, prev.id)}
                >
                  <span className="case-study-label">← {t.prev}</span>
                  <span>{prev.title}</span>
                </a>
              ) : null}
            </div>
            <div className="case-page-pager-next">
              {next ? (
                <a
                  href={buildCaseStudyHref(next.id, lang)}
                  className="case-page-pager-link"
                  onClick={(event) => handleSelect(event, next.id)}
                >
                  <span className="case-study-label">{t.next} →</span>
                  <span>{next.title}</span>
                </a>
              ) : null}
            </div>
          </nav>

          <div className="case-page-foot no-print">
            <a
              href={milestonesHref}
              onClick={(event) => handleBack(event, 'milestones')}
            >
              {t.milestones} →
            </a>
            <a
              href={walkthroughHref}
              onClick={(event) => handleBack(event, 'walkthrough')}
            >
              {t.walkthrough} →
            </a>
            <a href={`mailto:${EMAIL}`}>{t.contact} →</a>
          </div>
        </article>
      </main>
    </div>
  )
}
