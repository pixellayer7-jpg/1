import { describe, it, expect } from 'vitest'
import {
  buildMilestonesSummaryText,
  milestoneChapters,
  stackVersions,
} from './milestones'
import { CASE_STUDY_IDS } from '../utils/caseStudyRoute'

describe('milestones data', () => {
  it('links every chapter to a valid case study id', () => {
    expect(stackVersions).toHaveLength(4)
    expect(milestoneChapters).toHaveLength(4)
    for (const ch of milestoneChapters) {
      expect(CASE_STUDY_IDS).toContain(ch.caseId)
    }
  })

  it('builds an English plain-text summary', () => {
    const text = buildMilestonesSummaryText()
    expect(text).toMatch(/Recent Milestones/)
    expect(text).toContain('Landing v2.3.4')
    expect(text).toContain('Calculator v2.13.0')
    expect(text).toContain('Quote API v2.12.0')
    expect(text).toContain('?section=milestones')
  })

  it('builds a Chinese plain-text summary', () => {
    const text = buildMilestonesSummaryText('zh')
    expect(text).toMatch(/最近里程碑叙事/)
    expect(text).toContain('主站 v2.3.4')
    expect(text).toContain('?section=milestones&lang=zh')
  })
})
