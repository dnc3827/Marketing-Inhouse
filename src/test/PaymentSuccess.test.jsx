import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import PaymentSuccessPage from '../pages/PaymentSuccess'
import supabase from '../lib/supabase'

// Mock Supabase
vi.mock('../lib/supabase', () => ({
  default: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn()
        }))
      }))
    }))
  }
}))

// Mock useNavigate and useSearchParams
const mockNavigate = vi.fn()
const mockSearchParams = new URLSearchParams()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useSearchParams: () => [mockSearchParams]
  }
})

describe('PaymentSuccessPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockSearchParams.delete('orderCode')
  })

  it('hiển thị lỗi nếu không có orderCode trong URL', async () => {
    render(
      <BrowserRouter>
        <PaymentSuccessPage />
      </BrowserRouter>
    )

    expect(screen.getByText(/Đơn hàng không hợp lệ/i)).toBeInTheDocument()
    await waitFor(() => {
      expect(mockNavigate).not.toHaveBeenCalled() // Wait for countdown
    }, { timeout: 4000 })
  })

  it('fetch và hiển thị thông tin đơn hàng thành công', async () => {
    mockSearchParams.set('orderCode', '123456')
    
    const mockOrder = {
      order_code: '123456',
      amount: 8500000,
      status: 'paid',
      created_at: new Date().toISOString(),
      services: { name: 'Gói Tăng Tốc' }
    }

    supabase.from.mockImplementation(() => ({
      select: () => ({
        eq: () => ({
          single: () => Promise.resolve({ data: mockOrder, error: null })
        })
      })
    }))

    render(
      <BrowserRouter>
        <PaymentSuccessPage />
      </BrowserRouter>
    )

    await waitFor(() => {
      expect(screen.getByText(/Thanh toán thành công/i)).toBeInTheDocument()
    })

    expect(screen.getByText(/Gói Tăng Tốc/i)).toBeInTheDocument()
    expect(screen.getByText(/8\.500\.000/)).toBeInTheDocument()
    expect(screen.getByText(/123456/)).toBeInTheDocument()
  })

  it('hiển thị lỗi nếu đơn hàng chưa được thanh toán', async () => {
    mockSearchParams.set('orderCode', '123456')
    
    const mockOrder = {
      order_code: '123456',
      amount: 8500000,
      status: 'pending',
      services: { name: 'Gói Tăng Tốc' }
    }

    supabase.from.mockImplementation(() => ({
      select: () => ({
        eq: () => ({
          single: () => Promise.resolve({ data: mockOrder, error: null })
        })
      })
    }))

    render(
      <BrowserRouter>
        <PaymentSuccessPage />
      </BrowserRouter>
    )

    await waitFor(() => {
      expect(screen.getByText(/chưa được thanh toán/i)).toBeInTheDocument()
    })
  })
})
