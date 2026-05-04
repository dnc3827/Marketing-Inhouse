/**
 * PricingCard.jsx
 * Atomic component — Thẻ gói tư vấn với Kinetic Border
 * is_featured=true → Glow border #86C232 + badge "Phổ biến nhất"
 */

import { motion } from 'framer-motion'
import GlowButton from './GlowButton'
import { useAuth } from '../context/AuthContext'

/** Format giá tiền VND: 8500000 → "8.500.000 ₫" */
function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Icon check ✓ */
function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 text-kinetic-green flex-shrink-0 mt-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}

function PricingCard({ service, onSelect, onEdit }) {
  const { name, price, description, features, is_featured } = service
  const { isAdmin } = useAuth()

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={[
        // Base card
        'relative flex flex-col rounded-xl3 p-8',
        'bg-bg-card border',
        // Conditional glow border
        is_featured
          ? 'border-glow'
          : 'border-border-subtle hover:border-text-muted',
        // Hover lift
        'transition-all duration-300 ease-in-out hover:-translate-y-1',
        is_featured ? '' : 'hover:shadow-card',
      ].join(' ')}
    >
      {/* Badge "Phổ biến nhất" */}
      {is_featured && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-kinetic-green text-bg-primary text-xs font-bold tracking-wide uppercase">
            ⭐ Phổ biến nhất
          </span>
        </div>
      )}

      {/* Nút Sửa (Chỉ Admin mới thấy) */}
      {isAdmin && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onEdit && onEdit(service)
          }}
          className="absolute top-4 right-4 p-2 rounded-lg bg-bg-primary border border-kinetic-green/30 text-kinetic-green hover:bg-kinetic-green hover:text-bg-primary transition-all shadow-glow-subtle flex items-center gap-1.5 text-xs font-semibold"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Sửa
        </button>
      )}

      {/* Header */}
      <header className="mb-6">
        <h3 className="text-xl font-bold text-text-primary mb-2">{name}</h3>
        <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
      </header>

      {/* Price */}
      <div className="mb-8">
        <span className={`text-4xl font-bold ${is_featured ? 'text-gradient' : 'text-text-primary'}`}>
          {formatVND(price)}
        </span>
        <span className="text-text-muted text-sm ml-1">/ một lần</span>
      </div>

      {/* Feature list */}
      <ul className="space-y-3 mb-8 flex-1" role="list">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <GlowButton
        variant={is_featured ? 'primary' : 'outline'}
        size="md"
        onClick={() => onSelect(service)}
        className="w-full"
      >
        Đặt lịch tư vấn
      </GlowButton>
    </motion.article>
  )
}

export default PricingCard
