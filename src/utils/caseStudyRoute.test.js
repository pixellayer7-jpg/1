import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  CASE_STUDY_IDS,
  normalizeCaseStudyId,
  resolveCaseStudyIdFromLocation,
  buildCaseStudyHref,
  buildCaseStudyShareUrl,
  isPlainLeftClick,
} from './caseStudyRoute'

describe('caseStudyRoute', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    window.history.replaceState({}, '', '/')
  })

  it('normalizes known case study slugs', () => {
    expect(CASE_STUDY_IDS).toHaveLength(4)
    expect(normalizeCaseStudyId('dashboard-ui')).toBe('dashboard-ui')
    expect(normalizeCaseStudyId('  agency-site ')).toBe('agency-site')
    expect(normalizeCaseStudyId('unknown')).toBeNull()
    expect(normalizeCaseStudyId(null)).toBeNull()
  })

  it('resolves ?case= from query string and handles errors', () => {
    expect(resolveCaseStudyIdFromLocation('?case=rongen-church')).toBe(
      'rongen-church'
    )
    expect(resolveCaseStudyIdFromLocation('?case=nope')).toBeNull()
    expect(resolveCaseStudyIdFromLocation('')).toBeNull()

    window.history.replaceState({}, '', '/?case=launch-landing')
    expect(resolveCaseStudyIdFromLocation()).toBe('launch-landing')

    vi.spyOn(globalThis, 'URLSearchParams').mockImplementation(() => {
      throw new Error('boom')
    })
    expect(resolveCaseStudyIdFromLocation('?case=launch-landing')).toBeNull()
  })

  it('builds relative hrefs and absolute share URLs', () => {
    expect(buildCaseStudyHref('agency-site')).toBe('?case=agency-site')
    expect(buildCaseStudyHref('agency-site', 'en')).toBe(
      '?case=agency-site&lang=en'
    )
    expect(buildCaseStudyHref('agency-site', 'zh')).toBe(
      '?case=agency-site&lang=zh'
    )
    expect(buildCaseStudyShareUrl('agency-site', 'en')).toBe(
      'https://pixellayer7-jpg.github.io/1/?case=agency-site&lang=en'
    )
    expect(
      buildCaseStudyShareUrl('agency-site', 'zh', 'https://example.com/1/')
    ).toBe('https://example.com/1/?case=agency-site&lang=zh')
    expect(buildCaseStudyShareUrl('agency-site', 'en', '')).toBe(
      'https://pixellayer7-jpg.github.io/1/?case=agency-site&lang=en'
    )
  })

  it('detects unmodified primary left clicks', () => {
    expect(isPlainLeftClick({ button: 0 })).toBe(true)
    expect(isPlainLeftClick({ button: 1 })).toBe(false)
    expect(isPlainLeftClick({ button: 0, metaKey: true })).toBe(false)
    expect(isPlainLeftClick({ button: 0, ctrlKey: true })).toBe(false)
    expect(isPlainLeftClick({ button: 0, shiftKey: true })).toBe(false)
    expect(isPlainLeftClick({ button: 0, altKey: true })).toBe(false)
  })
})
