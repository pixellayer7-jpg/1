import { describe, it, expect, vi, afterEach } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Hero from './Hero'

describe('Hero', () => {
  afterEach(() => {
    cleanup()
  })

  it('links the live demos and switches language', async () => {
    const setLang = vi.fn()
    const user = userEvent.setup()
    render(<Hero lang="en" setLang={setLang} />)

    expect(
      screen.getByRole('heading', { level: 1, name: /Convert/ })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Live landing' })).toHaveAttribute(
      'href',
      'https://pixellayer7-jpg.github.io/1/'
    )
    expect(
      screen.getByRole('link', { name: 'Live calculator' })
    ).toHaveAttribute(
      'href',
      'https://pixellayer7-jpg.github.io/project-estimator/'
    )
    expect(screen.getByRole('link', { name: 'Quote' })).toHaveAttribute(
      'target',
      '_blank'
    )

    await user.click(screen.getByRole('button', { name: '中文' }))
    expect(setLang).toHaveBeenCalledWith('zh')
  })

  it('opens the menu and closes it from a nav link or the logo', async () => {
    const user = userEvent.setup()
    render(<Hero lang="en" setLang={vi.fn()} />)

    const toggle = screen.getByRole('button', { name: 'Open menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
    expect(document.getElementById('site-nav-links')).toHaveClass(
      'nav-links--open'
    )

    await user.click(screen.getByRole('link', { name: 'Services' }))
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false'
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByRole('link', { name: 'PixelLayer L.L.C' }))
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false'
    )
  })

  it('renders Chinese navigation and calls setLang for English', async () => {
    const setLang = vi.fn()
    const user = userEvent.setup()
    render(<Hero lang="zh" setLang={setLang} />)

    expect(
      screen.getByRole('heading', { level: 1, name: /高转化/ })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', { name: '主导航' })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '客户' })).toHaveAttribute(
      'href',
      '#clients'
    )
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute(
      'aria-pressed',
      'false'
    )
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(setLang).toHaveBeenCalledWith('en')
  })
})
