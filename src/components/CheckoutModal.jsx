/**
 * CheckoutModal.jsx
 * Modal thu thập thông tin khách hàng trước khi tạo link thanh toán PayOS
 * Bao gồm: tên gói, giá, form (name/email/phone), validation, loading state
 */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlowButton from './GlowButton'
import { validateCustomerInfo, formatVND, createPaymentLink } from '../lib/payment'

function CheckoutModal({ service, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  // Reset form khi service thay đổi
  useEffect(() => {
    setForm({ name: '', email: '', phone: '' })
    setErrors({})
    setSubmitError(null)
  }, [service?.id])

  if (!service) return null

  const isFormFilled = form.name.length > 0 && form.email.length > 0 && form.phone.length > 0

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    // Clear field error on change
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e?.preventDefault()

    // Validate
    const validation = validateCustomerInfo(form)
    if (!validation.valid) {
      setErrors(validation.errors)
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const { checkoutUrl } = await createPaymentLink({
        serviceId: service.id,
        customerInfo: form,
      })
      // Redirect đến PayOS checkout page
      window.location.href = checkoutUrl
    } catch (err) {
      setSubmitError(err.message || 'Có lỗi xảy ra. Vui lòng thử lại.')
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg glass rounded-xl3 border border-white/10 p-8 shadow-card"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="absolute top-4 right-4 p-2 text-text-muted hover:text-text-primary rounded-lg hover:bg-border-subtle transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Header */}
          <div className="mb-6">
            <h2 id="checkout-title" className="text-2xl font-bold text-text-primary mb-1">
              Đặt lịch tư vấn
            </h2>
            <p className="text-text-secondary text-sm">
              Gói <span className="text-kinetic-green font-semibold">{service.name}</span>
              {' · '}
              <span className="font-semibold">{formatVND(service.price)}</span>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="checkout-name" className="block text-sm font-medium text-text-secondary mb-1.5">
                Họ và tên
              </label>
              <input
                id="checkout-name"
                type="text"
                value={form.name}
                onChange={handleChange('name')}
                placeholder="Nguyễn Văn A"
                className={`w-full px-4 py-3 rounded-xl bg-bg-primary border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-kinetic-green transition-colors ${
                  errors.name ? 'border-red-500' : 'border-border-subtle'
                }`}
              />
              {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="checkout-email" className="block text-sm font-medium text-text-secondary mb-1.5">
                Email
              </label>
              <input
                id="checkout-email"
                type="email"
                value={form.email}
                onChange={handleChange('email')}
                placeholder="email@doanhnghiep.vn"
                className={`w-full px-4 py-3 rounded-xl bg-bg-primary border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-kinetic-green transition-colors ${
                  errors.email ? 'border-red-500' : 'border-border-subtle'
                }`}
              />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="checkout-phone" className="block text-sm font-medium text-text-secondary mb-1.5">
                Số điện thoại
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={form.phone}
                onChange={handleChange('phone')}
                placeholder="0900 123 456"
                className={`w-full px-4 py-3 rounded-xl bg-bg-primary border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-kinetic-green transition-colors ${
                  errors.phone ? 'border-red-500' : 'border-border-subtle'
                }`}
              />
              {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
            </div>

            {/* Submit error */}
            {submitError && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                <p className="text-sm text-red-400">{submitError}</p>
              </div>
            )}

            {/* Submit */}
            <GlowButton
              type="submit"
              size="lg"
              className="w-full"
              isLoading={isSubmitting}
              disabled={!isFormFilled}
            >
              Thanh toán {formatVND(service.price)}
            </GlowButton>

            <p className="text-center text-xs text-text-muted">
              Bạn sẽ được chuyển đến trang thanh toán an toàn của PayOS
            </p>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

export default CheckoutModal
