import { SITE_URL } from '../config/site'

/** Valid case study slugs for `?case=<id>` deep links. */
export const CASE_STUDY_IDS = [
  'launch-landing',
  'agency-site',
  'dashboard-ui',
  'rongen-church',
]

/**
 * Normalize a raw case study slug.
 * @param {string | null | undefined} raw
 * @returns {string | null}
 */
export function normalizeCaseStudyId(raw) {
  if (typeof raw !== 'string') return null
  const id = raw.trim()
  return CASE_STUDY_IDS.includes(id) ? id : null
}

/**
 * Read a valid case study slug from `location.search` (`?case=<id>`).
 * @param {string} [search]
 * @returns {string | null}
 */
export function resolveCaseStudyIdFromLocation(
  search = window.location.search
) {
  try {
    return normalizeCaseStudyId(new URLSearchParams(search).get('case'))
  } catch {
    return null
  }
}

/**
 * Build a relative query href (`?case=<id>&lang=<lang>`) that works on subpaths.
 * @param {string} id
 * @param {'en' | 'zh'} [lang]
 */
export function buildCaseStudyHref(id, lang) {
  const params = new URLSearchParams()
  params.set('case', id)
  if (lang === 'en' || lang === 'zh') params.set('lang', lang)
  return `?${params.toString()}`
}

/**
 * Build an absolute shareable URL for a case study.
 * @param {string} id
 * @param {'en' | 'zh'} [lang]
 * @param {string} [base]
 */
export function buildCaseStudyShareUrl(id, lang, base = SITE_URL) {
  const root = String(base || 'https://pixellayer7-jpg.github.io/1').replace(
    /\/+$/,
    ''
  )
  return `${root}/${buildCaseStudyHref(id, lang)}`
}

/**
 * True for an unmodified primary (left) mouse click.
 * @param {MouseEvent | React.MouseEvent} event
 */
export function isPlainLeftClick(event) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  )
}
