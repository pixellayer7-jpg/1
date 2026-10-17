import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contact from './Contact'
import { copyTextToClipboard } from '../utils/copyEmail'
import { hydrateContactForm } from '../utils/hydrateContact'
import { postLeadSnapshot } from '../utils/leadApi'

const site = vi.hoisted(() => ({ formspree: '', lead: '' }))

vi.mock('../config/site', async () => {
  const actual = await vi.importActual('../config/site')
  return {
    ...actual,
    get FORMSPREE_ID() {
      return site.formspree
    },
    get LEAD_API_URL() {
      return site.lead
    },
  }
})

vi.mock('../utils/copyEmail', () => ({
  copyTextToClipboard: vi.fn(),
}))

vi.mock('../utils/hydrateContact', () => ({
  hydrateContactForm: vi.fn(),
}))

vi.mock('../utils/leadApi', async () => {
  const actual = await vi.importActual('../utils/leadApi')
  return {
    ...actual,
    postLeadSnapshot: vi.fn(),
  }
})

async function settle() {
  await waitFor(() => {
    expect(screen.queryByText(/Loading saved estimate|正在载入/)).toBeNull()
  })
}

describe('Contact', () => {
  beforeEach(() => {
    site.formspree = ''
    site.lead = ''
    hydrateContactForm.mockReset()
    hydrateContactForm.mockResolvedValue(null)
    copyTextToClipboard.mockReset()
    copyTextToClipboard.mockResolvedValue(true)
    postLeadSnapshot.mockReset()
    postLeadSnapshot.mockResolvedValue({ id: '1' })
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('offers mailto only until a saved estimate arrives', async () => {
    let resolveHydrate
    hydrateContactForm.mockReturnValue(
      new Promise((resolve) => {
        resolveHydrate = resolve
      })
    )
    render(<Contact lang="en" />)
    expect(screen.getByText('Loading saved estimate…')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Send online' })
    ).not.toBeInTheDocument()

    resolveHydrate(null)
    await settle()
    expect(
      screen.getByRole('link', { name: 'pixellayer7@gmail.com' })
    ).toHaveAttribute('href', 'mailto:pixellayer7@gmail.com')
  })

  it('prefills a quote handoff and builds the mailto from the form', async () => {
    hydrateContactForm.mockResolvedValue({
      summary: 'Saved from calculator',
      quoteRef: 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      projectType: 'website',
      range: '$1,500 – $2,500 USD',
    })
    const user = userEvent.setup()
    render(<Contact lang="en" />)
    expect(
      await screen.findByText(/Estimate loaded from quote calculator \(ref:/)
    ).toBeInTheDocument()
    expect(screen.getByText(/Indicative range: \$1,500/)).toBeInTheDocument()
    expect(screen.getByLabelText('Project details & estimate')).toHaveValue(
      'Saved from calculator'
    )
    expect(screen.getByLabelText('Project type')).toHaveValue('website')

    await user.type(screen.getByLabelText('Your name'), 'Ada')
    await user.type(screen.getByLabelText('Email'), 'ada@example.com')
    await user.type(
      screen.getByLabelText('Company / product name (optional)'),
      'Northwind'
    )
    await user.selectOptions(screen.getByLabelText('Target timeline'), 'asap')
    const href = screen
      .getByRole('link', { name: 'Email inquiry' })
      .getAttribute('href')
    const body = new URLSearchParams(href.split('?')[1]).get('body')
    expect(href).toContain('mailto:pixellayer7@gmail.com')
    expect(body).toContain('Name: Ada')
    expect(body).toContain('Reply-to: ada@example.com')
    expect(body).toContain('Company/product: Northwind')
    expect(body).toContain('Project type: website')
    expect(body).toContain('Timeline: asap')
    expect(body).toContain('Quote ref: aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee')
  })

  it('describes a calculator handoff without a stored id in Chinese', async () => {
    hydrateContactForm.mockResolvedValue({
      summary: '来自计算器',
      quoteRef: true,
      range: '',
    })
    render(<Contact lang="zh" />)
    expect(
      await screen.findByText('已从报价计算器带入估算内容。')
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '邮件咨询' })).toBeInTheDocument()
  })

  it('copies the address and clears the copied label', async () => {
    const resets = []
    const realTimeout = window.setTimeout.bind(window)
    vi.spyOn(window, 'setTimeout').mockImplementation((fn, ms, ...rest) => {
      if (ms === 2000) {
        resets.push(fn)
        return 0
      }
      return realTimeout(fn, ms, ...rest)
    })
    const user = userEvent.setup()
    render(<Contact lang="en" />)
    await actSettle()
    await user.click(screen.getByRole('button', { name: 'Copy email' }))
    expect(copyTextToClipboard).toHaveBeenCalledWith('pixellayer7@gmail.com')
    expect(screen.getByRole('button', { name: 'Copied!' })).toBeInTheDocument()
    await act(async () => {
      resets.at(-1)()
    })
    expect(
      screen.getByRole('button', { name: 'Copy email' })
    ).toBeInTheDocument()
  })

  it('leaves the copy label unchanged when the clipboard fails', async () => {
    copyTextToClipboard.mockResolvedValue(false)
    const user = userEvent.setup()
    render(<Contact lang="zh" />)
    await settle()
    await user.click(screen.getByRole('button', { name: '复制邮箱' }))
    expect(screen.getByRole('button', { name: '复制邮箱' })).toBeInTheDocument()
  })

  it('submits through Formspree and the lead API', async () => {
    site.formspree = 'form123'
    site.lead = 'https://api.test/'
    fetch.mockResolvedValue(new Response('{}', { status: 200 }))
    const user = userEvent.setup()
    render(<Contact lang="en" />)
    await settle()
    await user.type(screen.getByLabelText('Your name'), 'Ada')
    await user.type(screen.getByLabelText('Email'), 'ada@example.com')
    await user.selectOptions(screen.getByLabelText('Project type'), 'landing')
    await user.selectOptions(screen.getByLabelText('Target timeline'), 'flex')
    await user.type(screen.getByLabelText(/Company/), 'Northwind')
    await user.type(
      screen.getByLabelText(/Project details/),
      'Need a landing page'
    )
    await user.click(screen.getByRole('button', { name: 'Send online' }))

    expect(
      await screen.findByText("Thanks! We'll get back to you soon.")
    ).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledWith(
      'https://formspree.io/f/form123',
      expect.objectContaining({ method: 'POST' })
    )
    expect(postLeadSnapshot).toHaveBeenCalledWith(
      'https://api.test',
      expect.objectContaining({
        name: 'Ada',
        email: 'ada@example.com',
        projectType: 'landing',
        timeline: 'flex',
        source: 'landing',
        quoteRef: null,
      })
    )
  })

  it('shows an error when Formspree fails and there is no lead API', async () => {
    site.formspree = 'form123'
    fetch.mockResolvedValue(new Response('no', { status: 422 }))
    const user = userEvent.setup()
    render(<Contact lang="en" />)
    await settle()
    await user.click(screen.getByRole('button', { name: 'Send online' }))
    expect(
      await screen.findByText(/Please email pixellayer7@gmail.com/)
    ).toBeInTheDocument()
  })

  it('shows an error when the request throws', async () => {
    site.formspree = 'form123'
    fetch.mockRejectedValue(new Error('offline'))
    const user = userEvent.setup()
    render(<Contact lang="zh" />)
    await settle()
    await user.click(screen.getByRole('button', { name: '在线发送' }))
    expect(await screen.findByText(/提交失败/)).toBeInTheDocument()
  })

  it('keeps a Formspree success when the lead API rejects', async () => {
    site.formspree = 'form123'
    site.lead = 'https://api.test'
    fetch.mockResolvedValue(new Response('{}', { status: 200 }))
    postLeadSnapshot.mockRejectedValue(new Error('down'))
    const user = userEvent.setup()
    render(<Contact lang="en" />)
    await settle()
    await user.click(screen.getByRole('button', { name: 'Send online' }))
    expect(await screen.findByText(/Thanks!/)).toBeInTheDocument()
  })

  it('sends through the lead API alone', async () => {
    site.lead = 'https://api.test'
    const user = userEvent.setup()
    render(<Contact lang="en" />)
    await settle()
    await user.click(screen.getByRole('button', { name: 'Send online' }))
    expect(await screen.findByText(/Thanks!/)).toBeInTheDocument()
    expect(fetch).not.toHaveBeenCalled()
  })

  it('reports a lead API failure when Formspree is not configured', async () => {
    site.lead = 'https://api.test'
    postLeadSnapshot.mockRejectedValue(new Error('down'))
    const user = userEvent.setup()
    render(<Contact lang="en" />)
    await settle()
    await user.click(screen.getByRole('button', { name: 'Send online' }))
    expect(await screen.findByText(/Please email/)).toBeInTheDocument()
  })

  it('ignores a hydrate result that arrives after unmount', async () => {
    let resolveHydrate
    hydrateContactForm.mockReturnValue(
      new Promise((resolve) => {
        resolveHydrate = resolve
      })
    )
    const view = render(<Contact lang="en" />)
    view.unmount()
    resolveHydrate({ summary: 'late', quoteRef: true })
    await Promise.resolve()
  })
})

async function actSettle() {
  await waitFor(() => {
    expect(screen.queryByText(/Loading saved estimate/)).toBeNull()
  })
}
