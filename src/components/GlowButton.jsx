/**
 * GlowButton.jsx
 * Atomic component — Nút CTA với Kinetic Green glow effect
 * Variants: 'primary' (default) | 'outline' | 'ghost'
 */

import { motion } from 'framer-motion'

const variantClasses = {
  primary: [
    'bg-kinetic-green text-bg-primary font-semibold',
    'hover:brightness-110 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(134,194,50,0.5)]',
    'shadow-glow-subtle hover:shadow-glow-green',
    'disabled:bg-text-muted disabled:shadow-none disabled:cursor-not-allowed',
  ].join(' '),

  outline: [
    'bg-transparent border border-kinetic-green text-kinetic-green font-semibold',
    'hover:bg-kinetic-green hover:text-bg-primary hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(134,194,50,0.5)]',
    'disabled:border-text-muted disabled:text-text-muted disabled:cursor-not-allowed',
  ].join(' '),

  ghost: [
    'bg-transparent text-text-secondary font-medium',
    'hover:text-text-primary hover:bg-border-subtle',
    'disabled:text-text-muted disabled:cursor-not-allowed',
  ].join(' '),
}

const sizeClasses = {
  sm:  'px-4 py-2 text-sm rounded-lg',
  md:  'px-6 py-3 text-base rounded-xl',
  lg:  'px-8 py-4 text-lg rounded-xl',
}

function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  ...props
}) {
  const isDisabled = disabled || isLoading

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.02 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={[
        'inline-flex items-center justify-center gap-2',
        'transition-all duration-200 ease-out',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-kinetic-green focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary',
        sizeClasses[size],
        variantClasses[variant] ?? variantClasses.primary,
        className,
      ].join(' ')}
      {...props}
    >
      {isLoading && (
        <span
          data-testid="btn-spinner"
          className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
          aria-hidden="true"
        />
      )}
      {children}
    </motion.button>
  )
}

export default GlowButton
