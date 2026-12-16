import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CaseStudyPage from './CaseStudyPage'
import { getCaseStudyById } from '../data/caseStudies'
import { copyTextToClipboard } from '../utils/copyEmail'

vi.mock('../utils/copyEmail', () => ({
  copyTextToClipboard: vi.fn(),
}))

describe('CaseStudyPage', () => {
  beforeEach(() => {
    copyTextToClipboard.mockReset()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('renders English details, copies share link, prints, and navigates', async () => {
    const resets = []
    const realTimeout = window.setTimeout.bind(window)
    vi.spyOn(window, 'setTimeout').mockImplementation((fn, ms, ...rest) => {
      if (ms === 2000) {
        resets.push(fn)
        return 0
      }
      return realTimeout(fn, ms, ...rest)
    })
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {})
    copyTextToClipboard.mockResolvedValueOnce(true)

    const onBack = vi.fn()
    const onSelectCase = vi.fn()
    const setLang = vi.fn()
    const user = userEvent.setup()
    const study = getCaseStudyById('launch-landing', 'en')

    render(
      <CaseStudyPage
        study={study}
        lang="en"
        setLang={setLang}
        onBack={onBack}
        onSelectCase={onSelectCase}
      />
    )

    expect(
      screen.getByRole('heading', { level: 1, name: study.title })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Architecture & implementation' })
    ).toBeInTheDocument()
    expect(screen.queryByText(/Previous case/)).not.toBeInTheDocument()
    expect(screen.getByText(/Next case/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Copy link' }))
    expect(copyTextToClipboard).toHaveBeenCalledWith(
      'https://pixellayer7-jpg.github.io/1/?case=launch-landing&lang=en'
    )
    expect(
      screen.getByRole('button', { name: 'Link copied' })
    ).toBeInTheDocument()
    await act(async () => {
      resets.at(-1)()
    })
    expect(
      screen.getByRole('button', { name: 'Copy link' })
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Print / PDF' }))
    expect(printSpy).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: '中文' }))
    expect(setLang).toHaveBeenCalledWith('zh')

    await user.click(screen.getByRole('link', { name: /All case studies/ }))
    expect(onBack).toHaveBeenCalledWith('cases')

    await user.click(screen.getByRole('link', { name: /PixelLayer L\.L\.C/ }))
    expect(onBack).toHaveBeenCalledWith('')

    await user.click(screen.getByRole('link', { name: /milestones/i }))
    expect(onBack).toHaveBeenCalledWith('milestones')

    await user.click(screen.getByRole('link', { name: /walkthrough/i }))
    expect(onBack).toHaveBeenCalledWith('walkthrough')

    const nextLink = screen.getByRole('link', { name: /Next case/ })
    fireEvent.click(nextLink, { ctrlKey: true })
    expect(onSelectCase).not.toHaveBeenCalled()

    await user.click(nextLink)
    expect(onSelectCase).toHaveBeenCalledWith('agency-site')

    const backLink = screen.getByRole('link', { name: /All case studies/ })
    fireEvent.click(backLink, { metaKey: true })
    expect(onBack).toHaveBeenCalledTimes(4)
  })

  it('renders Chinese details, previous link, and copy failure state', async () => {
    copyTextToClipboard.mockResolvedValueOnce(false)
    const onSelectCase = vi.fn()
    const setLang = vi.fn()
    const user = userEvent.setup()
    const study = getCaseStudyById('rongen-church', 'zh')

    render(
      <CaseStudyPage
        study={study}
        lang="zh"
        setLang={setLang}
        onBack={vi.fn()}
        onSelectCase={onSelectCase}
      />
    )

    expect(
      screen.getByRole('heading', { level: 1, name: study.title })
    ).toBeInTheDocument()
    expect(screen.queryByText(/下一个案例/)).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '复制链接' }))
    expect(screen.getByRole('button', { name: '复制失败' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(setLang).toHaveBeenCalledWith('en')

    await user.click(screen.getByRole('link', { name: /上一个案例/ }))
    expect(onSelectCase).toHaveBeenCalledWith('dashboard-ui')
  })
})
