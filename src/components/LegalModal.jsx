import { motion, AnimatePresence } from 'framer-motion'

function LegalModal({ isOpen, onClose, title, content }) {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-bg-card border border-border-subtle rounded-xl3 shadow-card overflow-hidden z-10"
        >
          <div className="flex items-center justify-between px-8 py-6 border-b border-white/5">
            <h3 className="text-xl font-bold text-text-primary">{title}</h3>
            <button
              onClick={onClose}
              className="p-2 text-text-muted hover:text-text-primary transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="px-8 py-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
            <div className="prose prose-invert max-w-none space-y-6 text-text-secondary leading-relaxed">
              {content}
            </div>
          </div>

          <div className="px-8 py-6 border-t border-white/5 bg-bg-secondary/50 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-lg bg-border-subtle text-text-primary hover:bg-kinetic-green hover:text-bg-primary font-medium transition-all"
            >
              Tôi đã hiểu
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

export default LegalModal
