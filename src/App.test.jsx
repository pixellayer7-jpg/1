import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import {
  act,
  render,
  screen,
  within,
  cleanup,
  fireEvent,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

const LANG_KEY = 'pixelayer-landing-lang'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
    window.history.replaceState({}, '', '/')
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    Element.prototype.scrollIntoView = vi.fn()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    delete Element.prototype.scrollIntoView
    window.history.replaceState({}, '', '/')
  })

  it('defaults to English', () => {
    render(<App />)
    expect(document.documentElement.lang).toBe('en')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Convert/
    )
  })

  it('switches to Chinese and persists', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /^中文$/ }))
    expect(document.documentElement.lang).toBe('zh-CN')
    expect(localStorage.getItem(LANG_KEY)).toBe('zh')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /高转化/
    )
  })

  it('renders FAQ section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /^FAQ$/ })).toBeInTheDocument()
  })

  it('renders Changelog section with latest release', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /^Changelog$/ })
    ).toBeInTheDocument()
    expect(screen.getAllByText(/^v2\.2\.0$/).length).toBeGreaterThan(0)
    expect(
      screen.getByRole('heading', {
        name: /Deep-linkable case study pages & milestones narrative/,
      })
    ).toBeInTheDocument()
  })

  it('renders interview walkthrough section', () => {
    render(<App />)
    const section = document.getElementById('walkthrough')
    expect(section).toBeTruthy()
    expect(
      within(section).getByRole('heading', {
        name: /^5-minute interview walkthrough$/,
      })
    ).toBeInTheDocument()
    expect(
      within(section).getByRole('button', { name: /Copy full path/ })
    ).toBeInTheDocument()
    expect(
      within(section).getByRole('link', { name: /Interview one-pager/ })
    ).toHaveAttribute(
      'href',
      'https://github.com/pixellayer7-jpg/pixellayer7-jpg/blob/main/INTERVIEW-DEMO.md'
    )
    expect(
      within(section).getByRole('link', { name: /Open calculator/ })
    ).toHaveAttribute(
      'href',
      'https://pixellayer7-jpg.github.io/project-estimator/'
    )
    expect(
      within(section).getByRole('link', { name: /Open proposal/ })
    ).toHaveAttribute(
      'href',
      'https://pixellayer7-jpg.github.io/project-estimator/?proposal=sow'
    )
    expect(
      within(section).getByRole('link', { name: /Open CRM admin/ })
    ).toHaveAttribute(
      'href',
      'https://pixellayer7-jpg.github.io/project-estimator/?admin=1'
    )
  })

  it('renders About section', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /^About PixelLayer$/ })
    ).toBeInTheDocument()
  })

  it('renders pricing and client sections', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /^Transparent starting ranges$/ })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /^Who we build for$/ })
    ).toBeInTheDocument()
  })

  it('renders trust bar highlights', () => {
    render(<App />)
    expect(screen.getByLabelText(/^Why PixelLayer$/)).toBeInTheDocument()
    expect(screen.getByText(/^Written scope$/)).toBeInTheDocument()
  })

  it('renders mobile sticky contact actions', () => {
    render(<App />)
    expect(
      screen.getByRole('region', { name: /^Quick actions$/ })
    ).toBeInTheDocument()
    expect(
      screen.getAllByRole('link', { name: /^Contact$/ }).length
    ).toBeGreaterThan(0)
  })

  it('renders case studies, milestones narrative, and testimonials', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /^Case studies$/ })
    ).toBeInTheDocument()
    expect(screen.getAllByText(/^Problem$/).length).toBe(4)
    expect(screen.getAllByText(/^Constraint$/).length).toBe(4)
    expect(screen.getAllByText(/^Delivery$/).length).toBe(4)
    expect(
      screen.getByRole('heading', { name: /^Recent milestones narrative$/ })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /^What clients say$/ })
    ).toBeInTheDocument()
  })

  it('routes ?case=<id> to the detail page and navigates back', async () => {
    const user = userEvent.setup()
    window.history.replaceState({}, '', '/?case=dashboard-ui')
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Ops dashboard + optional quote CRM',
      })
    ).toBeInTheDocument()
    expect(document.title).toContain('Ops dashboard')
    expect(
      screen.queryByRole('heading', { name: /^Case studies$/ })
    ).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /^中文$/ }))
    expect(
      screen.getByRole('heading', { level: 1, name: /运营看板/ })
    ).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /返回全部案例/ }))
    expect(
      screen.getByRole('heading', { name: /^案例研究$/ })
    ).toBeInTheDocument()
    expect(window.location.search).toContain('lang=zh')
    expect(window.location.hash).toBe('#cases')
  })

  it('opens a case study from a card, supports popstate and logo back', async () => {
    const user = userEvent.setup()
    render(<App />)
    const links = screen.getAllByRole('link', { name: /Read case study/ })
    fireEvent.click(links[0], { ctrlKey: true })
    expect(window.location.search).toBe('')

    await user.click(links[1])
    expect(window.location.search).toBe('?case=agency-site&lang=en')
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Studio site with written commercial flow',
      })
    ).toBeInTheDocument()

    await act(async () => {
      window.history.replaceState({}, '', '/')
      window.dispatchEvent(new PopStateEvent('popstate'))
    })
    expect(
      screen.getByRole('heading', { name: /^Case studies$/ })
    ).toBeInTheDocument()

    await user.click(
      screen.getAllByRole('link', { name: /Read case study/ })[0]
    )
    await user.click(screen.getByRole('link', { name: /PixelLayer L\.L\.C/ }))
    expect(window.location.hash).toBe('')
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
  })

  it('quote nav links to calculator', () => {
    render(<App />)
    const nav = screen.getByRole('navigation')
    expect(within(nav).getByRole('link', { name: /^Quote$/ })).toHaveAttribute(
      'href',
      'https://pixellayer7-jpg.github.io/project-estimator/'
    )
  })
})
