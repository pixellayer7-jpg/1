import { describe, it, expect } from 'vitest'
import {
  caseStudiesEn,
  caseStudiesZh,
  getCaseStudyById,
  getAdjacentCaseStudies,
} from './caseStudies'
import { CASE_STUDY_IDS } from '../utils/caseStudyRoute'

describe('caseStudies data', () => {
  it('matches CASE_STUDY_IDS in both languages with complete details', () => {
    expect(caseStudiesEn.map((c) => c.id)).toEqual(CASE_STUDY_IDS)
    expect(caseStudiesZh.map((c) => c.id)).toEqual(CASE_STUDY_IDS)
    for (const item of [...caseStudiesEn, ...caseStudiesZh]) {
      expect(item.period).toBeTruthy()
      expect(item.role).toBeTruthy()
      expect(item.summary).toBeTruthy()
      expect(item.stack.length).toBeGreaterThan(0)
      expect(item.architecture.length).toBeGreaterThan(0)
      expect(item.tradeoffs.length).toBeGreaterThan(0)
      expect(item.verification.length).toBeGreaterThan(0)
      expect(item.links.length).toBeGreaterThan(0)
    }
  })

  it('looks up a localized case study by id', () => {
    expect(getCaseStudyById('dashboard-ui')?.title).toMatch(/Ops dashboard/)
    expect(getCaseStudyById('dashboard-ui', 'zh')?.title).toMatch(/运营看板/)
    expect(getCaseStudyById('missing')).toBeNull()
  })

  it('returns adjacent case studies without wrapping', () => {
    const first = getAdjacentCaseStudies('launch-landing', 'en')
    expect(first.prev).toBeNull()
    expect(first.next?.id).toBe('agency-site')

    const mid = getAdjacentCaseStudies('agency-site', 'zh')
    expect(mid.prev?.id).toBe('launch-landing')
    expect(mid.next?.id).toBe('dashboard-ui')

    const last = getAdjacentCaseStudies('rongen-church')
    expect(last.prev?.id).toBe('dashboard-ui')
    expect(last.next).toBeNull()

    expect(getAdjacentCaseStudies('nope')).toEqual({ prev: null, next: null })
  })
})
