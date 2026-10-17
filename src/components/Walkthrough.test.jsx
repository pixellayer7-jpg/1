import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Walkthrough from './Walkthrough'
import { copyTextToClipboard } from '../utils/copyEmail'

vi.mock('../utils/copyEmail', () => ({
  copyTextToClipboard: vi.fn(),
}))

describe('Walkthrough', () => {
  beforeEach(() => {
    copyTextToClipboard.mockReset()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  it('copies the path and clears the copied state', async () => {
    const resets = []
    const realTimeout = window.setTimeout.bind(window)
    vi.spyOn(window, 'setTimeout').mockImplementation((fn, ms, ...rest) => {
      if (ms === 2000) {
        resets.push(fn)
        return 0
      }
      return realTimeout(fn, ms, ...rest)
    })
    copyTextToClipboard.mockResolvedValue(true)
    const user = userEvent.setup()
    render(<Walkthrough lang="en" />)

    await user.click(screen.getByRole('button', { name: 'Copy full path' }))
    expect(copyTextToClipboard).toHaveBeenCalledWith(
      expect.stringContaining('PixelLayer interview walkthrough')
    )
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument()

    await act(async () => {
      resets.at(-1)()
    })
    expect(
      screen.getByRole('button', { name: 'Copy full path' })
    ).toBeInTheDocument()
  })

  it('keeps the copy label when the clipboard rejects the text', async () => {
    copyTextToClipboard.mockResolvedValue(false)
    const user = userEvent.setup()
    render(<Walkthrough lang="zh" />)

    expect(
      screen.getByRole('heading', { name: '5 分钟面试走查' })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /英文版/ })).toHaveAttribute(
      'href',
      expect.stringContaining('/en/')
    )
    await user.click(screen.getByRole('button', { name: '复制整条路径' }))
    expect(
      screen.getByRole('button', { name: '复制整条路径' })
    ).toBeInTheDocument()
    expect(copyTextToClipboard).toHaveBeenCalledWith(
      expect.stringContaining('面试走查')
    )
  })
})
