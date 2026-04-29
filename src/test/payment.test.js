/**
 * Test: payment.test.js
 * MODULE 4 — TDD cho payment utility functions
 */

import { describe, it, expect } from 'vitest'
import { validateCustomerInfo, formatVND } from '../lib/payment'

describe('validateCustomerInfo — Validation logic', () => {
  it('hợp lệ khi đầy đủ name, email, phone', () => {
    const result = validateCustomerInfo({
      name: 'Nguyễn Văn A',
      email: 'test@example.com',
      phone: '0900123456',
    })
    expect(result.valid).toBe(true)
    expect(Object.keys(result.errors)).toHaveLength(0)
  })

  it('lỗi khi name rỗng', () => {
    const result = validateCustomerInfo({
      name: '',
      email: 'test@example.com',
      phone: '0900123456',
    })
    expect(result.valid).toBe(false)
    expect(result.errors.name).toBeDefined()
  })

  it('lỗi khi name quá ngắn (< 2 ký tự)', () => {
    const result = validateCustomerInfo({
      name: 'A',
      email: 'test@example.com',
      phone: '0900123456',
    })
    expect(result.valid).toBe(false)
    expect(result.errors.name).toMatch(/ít nhất 2/)
  })

  it('lỗi khi email không hợp lệ', () => {
    const result = validateCustomerInfo({
      name: 'Nguyễn Văn A',
      email: 'not-an-email',
      phone: '0900123456',
    })
    expect(result.valid).toBe(false)
    expect(result.errors.email).toBeDefined()
  })

  it('lỗi khi email rỗng', () => {
    const result = validateCustomerInfo({
      name: 'Nguyễn Văn A',
      email: '',
      phone: '0900123456',
    })
    expect(result.valid).toBe(false)
    expect(result.errors.email).toBeDefined()
  })

  it('lỗi khi phone không hợp lệ', () => {
    const result = validateCustomerInfo({
      name: 'Nguyễn Văn A',
      email: 'test@example.com',
      phone: '123',
    })
    expect(result.valid).toBe(false)
    expect(result.errors.phone).toBeDefined()
  })

  it('chấp nhận phone có +84 prefix', () => {
    const result = validateCustomerInfo({
      name: 'Nguyễn Văn A',
      email: 'test@example.com',
      phone: '+84900123456',
    })
    expect(result.valid).toBe(true)
  })

  it('chấp nhận phone có khoảng trắng', () => {
    const result = validateCustomerInfo({
      name: 'Nguyễn Văn A',
      email: 'test@example.com',
      phone: '0900 123 456',
    })
    expect(result.valid).toBe(true)
  })

  it('trả về nhiều lỗi cùng lúc', () => {
    const result = validateCustomerInfo({
      name: '',
      email: 'bad',
      phone: '123',
    })
    expect(result.valid).toBe(false)
    expect(Object.keys(result.errors)).toHaveLength(3)
  })
})

describe('formatVND — Currency formatting', () => {
  it('format số nguyên', () => {
    const result = formatVND(8500000)
    expect(result).toMatch(/8\.500\.000/)
  })

  it('format số nhỏ', () => {
    const result = formatVND(3500000)
    expect(result).toMatch(/3\.500\.000/)
  })

  it('format 0', () => {
    const result = formatVND(0)
    expect(result).toMatch(/0/)
  })
})
