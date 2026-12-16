import { useState } from 'react'
import {
  buildMilestonesSummaryText,
  milestoneChapters,
  stackVersions,
} from '../data/milestones'
import { buildCaseStudyHref, isPlainLeftClick } from '../utils/caseStudyRoute'
import { copyTextToClipboard } from '../utils/copyEmail'

export default function Milestones({ lang, onSelectCase }) {
  const isEn = lang === 'en'
  const [copied, setCopied] = useState(false)

  const t = isEn
    ? {
        title: 'Recent milestones narrative',
        subtitle:
          'How PixelLayer evolved from a static landing demo into a tested full-stack workflow (Oct – Dec 2026) — written for hiring managers and interviewers.',
        copy: 'Copy milestone summary',
        copied: 'Summary copied',
        changelog: 'Full changelog',
        challenge: 'Why now',
        shipped: 'What shipped',
        impact: 'Outcome',
        openCase: 'Related case study',
      }
    : {
        title: '最近里程碑叙事',
        subtitle:
          'PixelLayer 如何在 2026 年 10–12 月从静态演示演进为可验证的全栈商单流程——面向招聘方与面试官整理。',
        copy: '复制里程碑摘要',
        copied: '已复制摘要',
        changelog: '查看完整更新日志',
        challenge: '背景痛点',
        shipped: '交付内容',
        impact: '结果价值',
        openCase: '查看对应案例',
      }

  async function handleCopy() {
    const ok = await copyTextToClipboard(buildMilestonesSummaryText(lang))
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  function handleOpenCase(event, id) {
    if (!onSelectCase || !isPlainLeftClick(event)) return
    event.preventDefault()
    onSelectCase(id)
  }

  return (
    <section id="milestones" className="section milestones">
      <div className="container">
        <h2 className="section-title">{t.title}</h2>
        <p className="section-subtitle">{t.subtitle}</p>

        <ul
          className="milestones-pins"
          aria-label={isEn ? 'Current repository versions' : '当前仓库版本'}
        >
          {stackVersions.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className="milestones-pin"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{isEn ? item.labelEn : item.labelZh}</span>
                <strong>v{item.version}</strong>
              </a>
            </li>
          ))}
        </ul>

        <div className="walkthrough-toolbar">
          <button
            type="button"
            className="walkthrough-copy-btn"
            onClick={handleCopy}
          >
            {copied ? t.copied : t.copy}
          </button>
          <a href="#changelog" className="walkthrough-onepager">
            {t.changelog} →
          </a>
        </div>

        <ol className="milestones-grid">
          {milestoneChapters.map((ch) => (
            <li key={ch.id} className="milestone-card">
              <div className="milestone-head">
                <span className="milestone-phase" aria-hidden="true">
                  {ch.phase}
                </span>
                <div>
                  <p className="milestone-window">
                    {isEn ? ch.windowEn : ch.windowZh} · {ch.versions}
                  </p>
                  <h3>{isEn ? ch.titleEn : ch.titleZh}</h3>
                </div>
              </div>
              <dl className="case-study-dl">
                <div className="case-study-row">
                  <dt>{t.challenge}</dt>
                  <dd>{isEn ? ch.challengeEn : ch.challengeZh}</dd>
                </div>
                <div className="case-study-row">
                  <dt>{t.shipped}</dt>
                  <dd>{isEn ? ch.shippedEn : ch.shippedZh}</dd>
                </div>
                <div className="case-study-row">
                  <dt>{t.impact}</dt>
                  <dd>{isEn ? ch.impactEn : ch.impactZh}</dd>
                </div>
              </dl>
              <a
                href={buildCaseStudyHref(ch.caseId, lang)}
                className="case-study-link"
                onClick={(event) => handleOpenCase(event, ch.caseId)}
              >
                {t.openCase} →
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
