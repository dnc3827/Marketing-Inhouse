/**
 * Test: PricingCard.test.jsx
 * MODULE 2 — TDD cho PricingCard component với Kinetic Border
 */

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import PricingCard from '../components/PricingCard'

const mockService = {
  id: 'uuid-1',
  name: 'Gói Tăng Tốc',
  price: 8500000,
  description: 'Tăng tốc toàn bộ hệ thống Marketing.',
  features: [
    '03 buổi tư vấn chuyên sâu',
    'Chiến lược Marketing 90 ngày',
    'Tối ưu kênh Paid Ads',
  ],
  is_featured: true,
}

const mockServiceBasic = { ...mockService, name: 'Gói Cafe', price: 3500000, is_featured: false }

describe('PricingCard — Design System', () => {
  it('hiển thị tên gói đúng', () => {
    render(<PricingCard service={mockService} onSelect={vi.fn()} />)
    expect(screen.getByText('Gói Tăng Tốc')).toBeInTheDocument()
  })

  it('hiển thị giá đúng định dạng VND', () => {
    render(<PricingCard service={mockService} onSelect={vi.fn()} />)
    // 8.500.000 ₫
    expect(screen.getByText(/8\.500\.000/)).toBeInTheDocument()
  })

  it('hiển thị tất cả features', () => {
    render(<PricingCard service={mockService} onSelect={vi.fn()} />)
    expect(screen.getByText(/03 buổi tư vấn chuyên sâu/i)).toBeInTheDocument()
    expect(screen.getByText(/Chiến lược Marketing 90 ngày/i)).toBeInTheDocument()
    expect(screen.getByText(/Tối ưu kênh Paid Ads/i)).toBeInTheDocument()
  })

  it('card is_featured=true có class border-glow', () => {
    const { container } = render(<PricingCard service={mockService} onSelect={vi.fn()} />)
    const card = container.firstChild
    expect(card.className).toMatch(/border-glow|glow/)
  })

  it('card is_featured=false KHÔNG có class border-glow', () => {
    const { container } = render(<PricingCard service={mockServiceBasic} onSelect={vi.fn()} />)
    const card = container.firstChild
    expect(card.className).not.toMatch(/border-glow/)
  })

  it('card is_featured=true có badge "Phổ biến nhất"', () => {
    render(<PricingCard service={mockService} onSelect={vi.fn()} />)
    expect(screen.getByText(/phổ biến nhất/i)).toBeInTheDocument()
  })

  it('click nút "Đặt lịch" gọi onSelect với service', () => {
    const handleSelect = vi.fn()
    render(<PricingCard service={mockService} onSelect={handleSelect} />)
    fireEvent.click(screen.getByRole('button', { name: /đặt lịch/i }))
    expect(handleSelect).toHaveBeenCalledWith(mockService)
  })
})
