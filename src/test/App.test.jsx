import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import App from '../App'

// Mock Supabase to avoid ENV error
vi.mock('../lib/supabase', () => ({
  default: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn(() => Promise.resolve({ data: [], error: null }))
      }))
    }))
  }
}))

describe('App Routing', () => {
  it('render Landing Page ở route mặc định (/)', () => {
    render(<App />)
    // Kiểm tra thương hiệu xuất hiện
    expect(screen.getAllByText(/Marketing In-House/i).length).toBeGreaterThanOrEqual(1)
    // Kiểm tra Hero heading
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Marketing In-House/i)
  })
})
