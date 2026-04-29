/**
 * Badge.jsx
 * Atomic component — nhãn nhỏ (label chip)
 * Variants: 'green' | 'subtle' | 'outline'
 */

const variantMap = {
  green:   'bg-kinetic-green/15 text-kinetic-green border border-kinetic-green/30',
  subtle:  'bg-border-subtle text-text-secondary border border-transparent',
  outline: 'bg-transparent text-text-secondary border border-border-subtle',
}

function Badge({ children, variant = 'green', className = '' }) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide',
        variantMap[variant] ?? variantMap.green,
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}

export default Badge
