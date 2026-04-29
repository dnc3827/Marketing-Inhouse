/**
 * Test: Navbar.test.jsx
 * MODULE 2 — TDD cho Glassmorphic Navbar component
 */

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Navbar from '../components/Navbar'

describe('Navbar — Design System', () => {
  it('render brand name / logo', () => {
    render(<Navbar />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByText(/marketing in-house/i)).toBeInTheDocument()
  })

  it('có class glass (glassmorphism)', () => {
    render(<Navbar />)
    const header = screen.getByRole('banner')
    expect(header.className).toMatch(/glass/)
  })

  it('có class sticky hoặc fixed', () => {
    render(<Navbar />)
    const header = screen.getByRole('banner')
    expect(header.className).toMatch(/sticky|fixed/)
  })

  it('render nav links: Dịch vụ, Liên hệ', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: /dịch vụ/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /liên hệ/i })).toBeInTheDocument()
  })

  it('render CTA button "Đặt lịch tư vấn"', () => {
    render(<Navbar />)
    // GlowButton renders a <button> — CTA nằm trong desktop nav
    const ctaButtons = screen.getAllByRole('button', { name: /đặt lịch/i })
    expect(ctaButtons.length).toBeGreaterThanOrEqual(1)
  })
})
