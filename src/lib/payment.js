/**
 * payment.js — Payment utility functions
 * Testable logic tách riêng khỏi components
 */

/**
 * Tạo link thanh toán qua Edge Function
 * @param {Object} params
 * @param {string} params.serviceId - UUID gói dịch vụ
 * @param {Object} params.customerInfo - { name, email, phone }
 * @returns {Promise<{ checkoutUrl: string, orderCode: string }>}
 */
export async function createPaymentLink({ serviceId, customerInfo }) {
  const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
  const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

  const response = await fetch(`${SUPABASE_URL}/functions/v1/create-payment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify({
      service_id: serviceId,
      customer_info: customerInfo,
    }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Không thể tạo link thanh toán')
  }

  return data
}

/**
 * Validate thông tin khách hàng
 * @param {Object} info - { name, email, phone }
 * @returns {{ valid: boolean, errors: Object }}
 */
export function validateCustomerInfo(info) {
  const errors = {}

  if (!info.name || info.name.trim().length < 2) {
    errors.name = 'Vui lòng nhập họ và tên (ít nhất 2 ký tự)'
  }

  if (!info.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email)) {
    errors.email = 'Vui lòng nhập email hợp lệ'
  }

  if (!info.phone || !/^(0|\+84)\d{9,10}$/.test(info.phone.replace(/\s/g, ''))) {
    errors.phone = 'Vui lòng nhập số điện thoại hợp lệ (VD: 0900123456)'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Format giá tiền VND
 * @param {number} amount
 * @returns {string} e.g. "8.500.000 ₫"
 */
export function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount)
}
