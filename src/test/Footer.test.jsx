/**
 * Test: Footer.test.jsx
 * MODULE 3 — TDD cho Footer
 */

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Footer from '../components/Footer'

describe('Footer — UI', () => {
  it('render logo / tên thương hiệu', () => {
    render(<Footer />)
    const headings = screen.getAllByRole('heading')
    expect(headings[0]).toHaveTextContent(/Marketing In-House/i)
  })

  it('hiển thị thông tin liên hệ', () => {
    render(<Footer />)
    expect(screen.getByText(/Email:/i)).toBeInTheDocument()
    expect(screen.getByText(/Hotline:/i)).toBeInTheDocument()
  })

  it('hiển thị bản quyền (copyright)', () => {
    render(<Footer />)
    const currentYear = new Date().getFullYear()
    expect(screen.getByText(new RegExp(`© ${currentYear}`, 'i'))).toBeInTheDocument()
  })
})
