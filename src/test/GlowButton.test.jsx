/**
 * Test: GlowButton.test.jsx
 * MODULE 2 — TDD cho Button component với Glow effect
 */

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import GlowButton from '../components/GlowButton'

describe('GlowButton — Design System', () => {
  it('renders với label đúng', () => {
    render(<GlowButton>Đặt lịch ngay</GlowButton>)
    expect(screen.getByRole('button', { name: /đặt lịch ngay/i })).toBeInTheDocument()
  })

  it('có class Tailwind kinetic-green', () => {
    render(<GlowButton>Test</GlowButton>)
    const btn = screen.getByRole('button')
    expect(btn.className).toMatch(/kinetic/)
  })

  it('gọi onClick khi click', () => {
    const handleClick = vi.fn()
    render(<GlowButton onClick={handleClick}>Click me</GlowButton>)
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('disabled khi prop disabled=true', () => {
    render(<GlowButton disabled>Disabled</GlowButton>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('variant "outline" render đúng', () => {
    render(<GlowButton variant="outline">Outline</GlowButton>)
    const btn = screen.getByRole('button')
    expect(btn.className).toMatch(/border/)
  })

  it('hiển thị loading spinner khi isLoading=true', () => {
    render(<GlowButton isLoading>Loading</GlowButton>)
    expect(screen.getByTestId('btn-spinner')).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
