import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Milestones from './Milestones'
import { copyTextToClipboard } from '../utils/copyEmail'

vi.mock('../utils/copyEmail', () => ({
  copyTextToClipboard: vi.fn(),
}))

describe('Milestones', () => {
  beforeEach(() => {
    copyTextToClipboard.mockReset()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('renders English narrative, copies summary, and opens related case', async () => {
    const resets = []
    const realTimeout = window.setTimeout.bind(window)
    vi.spyOn(window, 'setTimeout').mockImplementation((fn, ms, ...rest) => {
      if (ms === 2000) {
        resets.push(fn)
        return 0
      }
      return realTimeout(fn, ms, ...rest)
    })
    copyTextToClipboard.mockResolvedValueOnce(true)
    const onSelectCase = vi.fn()
    const user = userEvent.setup()

    render(<Milestones lang="en" onSelectCase={onSelectCase} />)

    expect(
      screen.getByRole('heading', { name: 'Recent milestones narrative' })
    ).toBeInTheDocument()
    expect(screen.getByText('v2.3.1')).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Copy milestone summary' })
    )
    expect(copyTextToClipboard).toHaveBeenCalledWith(
      expect.stringContaining('Recent Milestones')
    )
    expect(
      screen.getByRole('button', { name: 'Summary copied' })
    ).toBeInTheDocument()
    await act(async () => {
      resets.at(-1)()
    })
    expect(
      screen.getByRole('button', { name: 'Copy milestone summary' })
    ).toBeInTheDocument()

    const links = screen.getAllByRole('link', { name: /Related case study/ })
    expect(links).toHaveLength(4)
    fireEvent.click(links[0], { ctrlKey: true })
    expect(onSelectCase).not.toHaveBeenCalled()

    await user.click(links[1])
    expect(onSelectCase).toHaveBeenCalledWith('dashboard-ui')
  })

  it('renders Chinese labels and ignores failed clipboard copy', async () => {
    copyTextToClipboard.mockResolvedValueOnce(false)
    const user = userEvent.setup()
    render(<Milestones lang="zh" />)

    expect(
      screen.getByRole('heading', { name: '最近里程碑叙事' })
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '复制里程碑摘要' }))
    expect(
      screen.getByRole('button', { name: '复制里程碑摘要' })
    ).toBeInTheDocument()

    const links = screen.getAllByRole('link', { name: /查看对应案例/ })
    fireEvent.click(links[0])
    expect(links[0]).toHaveAttribute('href', '?case=launch-landing&lang=zh')
  })
})
