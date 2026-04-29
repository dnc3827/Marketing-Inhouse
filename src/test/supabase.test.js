/**
 * Test: supabase.test.js
 * Module 1 — Kiểm tra Supabase client khởi tạo đúng cấu hình
 * Theo TDD: test chạy trước, code đã có → verify integration
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'

// ── Mock @supabase/supabase-js ──────────────────────────────────────────
vi.mock('@supabase/supabase-js', () => {
  const mockClient = {
    from: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    single: vi.fn(),
  }
  return {
    createClient: vi.fn(() => mockClient),
  }
})

// ── Mock import.meta.env ────────────────────────────────────────────────
vi.stubEnv('VITE_SUPABASE_URL', 'https://test-project.supabase.co')
vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key-1234567890')

describe('Supabase Client — Module 1', () => {
  it('nên export một object supabase hợp lệ', async () => {
    const { createClient } = await import('@supabase/supabase-js')
    const { supabase } = await import('../lib/supabase.js')

    expect(supabase).toBeDefined()
    expect(createClient).toHaveBeenCalledWith(
      'https://test-project.supabase.co',
      'test-anon-key-1234567890'
    )
  })

  it('supabase client nên có method from()', async () => {
    const { supabase } = await import('../lib/supabase.js')
    expect(typeof supabase.from).toBe('function')
  })

  it('supabase.from() nên trả về builder hỗ trợ chaining', async () => {
    const { supabase } = await import('../lib/supabase.js')
    const builder = supabase.from('services')
    expect(builder.select).toBeDefined()
  })
})
