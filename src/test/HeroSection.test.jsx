/**
 * Test: HeroSection.test.jsx
 * MODULE 3 — TDD cho Hero Section
 */

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import HeroSection from '../components/HeroSection'

describe('HeroSection — UI', () => {
  it('hiển thị tiêu đề chính (h1)', () => {
    render(<HeroSection />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent(/Marketing In-House/i)
  })

  it('hiển thị mô tả phụ (p)', () => {
    render(<HeroSection />)
    expect(screen.getByText(/Tối ưu nguồn lực/i)).toBeInTheDocument()
  })

  it('render CTA button "Đặt lịch tư vấn ngay"', () => {
    render(<HeroSection />)
    expect(screen.getByRole('button', { name: /đặt lịch tư vấn ngay/i })).toBeInTheDocument()
  })

  it('render section với id="hero"', () => {
    const { container } = render(<HeroSection />)
    expect(container.querySelector('#hero')).toBeInTheDocument()
  })
})
