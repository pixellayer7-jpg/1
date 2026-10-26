import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, cleanup, render, screen, waitFor } from '@testing-library/react'
import Stats from './Stats'
import { fetchStats } from '../utils/leadApi'
import { GITHUB_PROFILE } from '../config/site'

const site = vi.hoisted(() => ({ lead: '' }))

vi.mock('../config/site', async () => {
  const actual = await vi.importActual('../config/site')
  return {
    ...actual,
    get LEAD_API_URL() {
      return site.lead
    },
  }
})

vi.mock('../utils/leadApi', async () => {
  const actual = await vi.importActual('../utils/leadApi')
  return { ...actual, fetchStats: vi.fn() }
})

describe('Stats', () => {
  beforeEach(() => {
    site.lead = ''
    fetchStats.mockReset()
  })

  afterEach(() => {
    cleanup()
  })

  it('shows English static figures and the GitHub source link', () => {
    render(<Stats lang="en" />)
    expect(
      screen.getByRole('region', { name: 'By the numbers' })
    ).toBeInTheDocument()
    expect(screen.getByText('1–2 wk')).toBeInTheDocument()
    expect(
      screen.getByText('Typical landing page delivery')
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /View source on GitHub/ })
    ).toHaveAttribute('href', GITHUB_PROFILE)
    expect(fetchStats).not.toHaveBeenCalled()
  })

  it('shows Chinese static figures', () => {
    render(<Stats lang="zh" />)
    expect(screen.getByRole('region', { name: '数据一览' })).toBeInTheDocument()
    expect(screen.getByText('1–2 周')).toBeInTheDocument()
    expect(screen.getByText('工作日咨询回复')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /在 GitHub 查看源码/ })
    ).toBeInTheDocument()
  })

  it('replaces the first figure when saved quotes come back', async () => {
    site.lead = 'https://api.test///'
    fetchStats.mockResolvedValue({ totalQuotes: 12 })
    render(<Stats lang="en" />)
    await waitFor(() => {
      expect(screen.getByText('Quotes saved online')).toBeInTheDocument()
    })
    expect(screen.getByText('12')).toBeInTheDocument()
    expect(screen.queryByText('1–2 wk')).not.toBeInTheDocument()
    expect(fetchStats).toHaveBeenCalledWith('https://api.test')
  })

  it('uses the Chinese label for a live quote count', async () => {
    site.lead = 'https://api.test'
    fetchStats.mockResolvedValue({ totalQuotes: 3 })
    render(<Stats lang="zh" />)
    await waitFor(() => {
      expect(screen.getByText('已保存线上估算')).toBeInTheDocument()
    })
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('keeps the static figure when the count is unusable or the request fails', async () => {
    site.lead = 'https://api.test'
    fetchStats.mockResolvedValue({ totalQuotes: 0 })
    const zero = render(<Stats lang="en" />)
    await waitFor(() => expect(fetchStats).toHaveBeenCalledTimes(1))
    expect(screen.getByText('1–2 wk')).toBeInTheDocument()
    zero.unmount()

    fetchStats.mockResolvedValue({ totalQuotes: '4' })
    const text = render(<Stats lang="en" />)
    await waitFor(() => expect(fetchStats).toHaveBeenCalledTimes(2))
    expect(screen.getByText('1–2 wk')).toBeInTheDocument()
    text.unmount()

    fetchStats.mockRejectedValue(new Error('down'))
    render(<Stats lang="en" />)
    await waitFor(() => expect(fetchStats).toHaveBeenCalledTimes(3))
    expect(screen.getByText('1–2 wk')).toBeInTheDocument()
    expect(screen.queryByText('Quotes saved online')).not.toBeInTheDocument()
  })

  it('ignores a stats response that arrives after unmount', async () => {
    site.lead = 'https://api.test'
    let resolveStats
    fetchStats.mockReturnValue(
      new Promise((resolve) => {
        resolveStats = resolve
      })
    )
    const { unmount } = render(<Stats lang="en" />)
    await waitFor(() => expect(fetchStats).toHaveBeenCalled())
    unmount()
    await act(async () => {
      resolveStats({ totalQuotes: 9 })
      await Promise.resolve()
    })
  })
})
