import { motion } from 'framer-motion'

function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {/* Zalo Button */}
      <motion.a
        href="https://zalo.me/84919456400"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="relative w-14 h-14 bg-bg-card rounded-full flex items-center justify-center border border-kinetic-green/30 shadow-glow-subtle group"
      >
        <span className="absolute inset-0 rounded-full bg-kinetic-green/20 animate-ping" />

        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg" 
          alt="Zalo" 
          className="w-10 h-10 group-hover:scale-110 transition-transform duration-300"
        />
      </motion.a>
    </div>
  )
}

export default FloatingContact
