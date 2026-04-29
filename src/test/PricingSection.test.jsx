/**
 * Test: PricingSection.test.jsx
 * MODULE 3 — TDD cho PricingSection (Dynamic Fetching)
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import PricingSection from '../components/PricingSection'
import supabase from '../lib/supabase'

// Mock Supabase Client
vi.mock('../lib/supabase', () => ({
  default: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn(),
      })),
    })),
  },
}))

const mockServices = [
  { id: '1', name: 'Gói Cafe', price: 3500000, description: 'Desc 1', features: ['F1'], is_featured: false },
  { id: '2', name: 'Gói Tăng Tốc', price: 8500000, description: 'Desc 2', features: ['F2'], is_featured: true },
  { id: '3', name: 'Gói Đồng Hành', price: 18000000, description: 'Desc 3', features: ['F3'], is_featured: false }
]

describe('PricingSection — Dynamic Fetching', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('hiển thị trạng thái loading ban đầu', () => {
    // Setup mock to return a promise that doesn't resolve immediately
    supabase.from.mockImplementation(() => ({
      select: () => ({
        order: () => new Promise(resolve => setTimeout(() => resolve({ data: [], error: null }), 100))
      })
    }))
    
    render(<PricingSection />)
    expect(screen.getByText(/Đang tải các gói dịch vụ.../i)).toBeInTheDocument()
  })

  it('fetch và hiển thị danh sách gói dịch vụ thành công', async () => {
    // Setup mock successful response
    supabase.from.mockImplementation(() => ({
      select: () => ({
        order: () => Promise.resolve({ data: mockServices, error: null })
      })
    }))

    render(<PricingSection />)

    // Chờ loading biến mất và các thẻ render
    await waitFor(() => {
      expect(screen.queryByText(/Đang tải/i)).not.toBeInTheDocument()
    })

    expect(screen.getByText('Gói Cafe')).toBeInTheDocument()
    expect(screen.getByText('Gói Tăng Tốc')).toBeInTheDocument()
    expect(screen.getByText('Gói Đồng Hành')).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(3) // 3 PricingCards
  })

  it('hiển thị thông báo lỗi nếu fetch thất bại', async () => {
    // Setup mock error response
    supabase.from.mockImplementation(() => ({
      select: () => ({
        order: () => Promise.resolve({ data: null, error: { message: 'Lỗi kết nối database' } })
      })
    }))

    render(<PricingSection />)

    await waitFor(() => {
      expect(screen.getByText(/Không thể tải dữ liệu/i)).toBeInTheDocument()
    })
  })
})
