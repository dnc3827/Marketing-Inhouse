/**
 * Test: CaseStudySection.test.jsx
 * MODULE 3 — TDD cho Case Study Section
 */

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import CaseStudySection from '../components/CaseStudySection'

describe('CaseStudySection — UI', () => {
  it('hiển thị tiêu đề section (h2)', () => {
    render(<CaseStudySection />)
    expect(screen.getByRole('heading', { level: 2, name: /Câu chuyện thành công/i })).toBeInTheDocument()
  })

  it('render ít nhất 2 case study', () => {
    render(<CaseStudySection />)
    const cards = screen.getAllByRole('article')
    expect(cards.length).toBeGreaterThanOrEqual(2)
  })

  it('render section với id="case-study"', () => {
    const { container } = render(<CaseStudySection />)
    expect(container.querySelector('#case-study')).toBeInTheDocument()
  })
})
