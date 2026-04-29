import { motion, AnimatePresence } from 'framer-motion'

/**
 * Toast Component
 * @param {string} message - Nội dung thông báo
 * @param {boolean} isVisible - Trạng thái hiển thị
 * @param {function} onClose - Hàm đóng toast
 */
function Toast({ message, isVisible, onClose }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-[200] flex items-center gap-3 bg-bg-card border border-kinetic-green/30 px-4 py-3 rounded-lg shadow-glow-subtle"
        >
          <div className="w-6 h-6 rounded-full bg-kinetic-green/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-kinetic-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-text-primary text-sm font-medium">{message}</p>
          <button 
            onClick={onClose}
            className="ml-2 text-text-muted hover:text-text-primary transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Toast
