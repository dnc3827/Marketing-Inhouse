/**
 * Test: CheckoutModal.test.jsx
 * MODULE 4 — TDD cho Checkout Modal UI
 */

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CheckoutModal from '../components/CheckoutModal'

const mockService = {
  id: 'uuid-1',
  name: 'Gói Tăng Tốc',
  price: 8500000,
  description: 'Tăng tốc toàn bộ hệ thống Marketing.',
  features: ['F1', 'F2'],
  is_featured: true,
}

describe('CheckoutModal — UI & Validation', () => {
  it('hiển thị tên gói và giá đã chọn', () => {
    render(<CheckoutModal service={mockService} onClose={vi.fn()} />)
    expect(screen.getByText(/Gói Tăng Tốc/i)).toBeInTheDocument()
    // Giá xuất hiện ở cả header và nút submit
    const priceElements = screen.getAllByText(/8\.500\.000/)
    expect(priceElements.length).toBeGreaterThanOrEqual(1)
  })

  it('render form với 3 fields: name, email, phone', () => {
    render(<CheckoutModal service={mockService} onClose={vi.fn()} />)
    expect(screen.getByLabelText(/họ và tên/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/số điện thoại/i)).toBeInTheDocument()
  })

  it('nút submit bị disabled khi form trống', () => {
    render(<CheckoutModal service={mockService} onClose={vi.fn()} />)
    const submitBtn = screen.getByRole('button', { name: /thanh toán/i })
    expect(submitBtn).toBeDisabled()
  })

  it('hiển thị lỗi validation khi submit form không hợp lệ', async () => {
    render(<CheckoutModal service={mockService} onClose={vi.fn()} />)
    const user = userEvent.setup()

    // Nhập giá trị không hợp lệ
    await user.type(screen.getByLabelText(/họ và tên/i), 'A')
    await user.type(screen.getByLabelText(/email/i), 'bad')
    await user.type(screen.getByLabelText(/số điện thoại/i), '123')

    // Submit
    const submitBtn = screen.getByRole('button', { name: /thanh toán/i })
    fireEvent.click(submitBtn)

    await waitFor(() => {
      expect(screen.getByText(/ít nhất 2/i)).toBeInTheDocument()
    })
  })

  it('gọi onClose khi click nút đóng', () => {
    const handleClose = vi.fn()
    render(<CheckoutModal service={mockService} onClose={handleClose} />)
    fireEvent.click(screen.getByLabelText(/đóng/i))
    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('không render gì khi service=null', () => {
    const { container } = render(<CheckoutModal service={null} onClose={vi.fn()} />)
    expect(container.firstChild).toBeNull()
  })
})
