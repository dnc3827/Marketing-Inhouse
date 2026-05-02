import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import SectionWrapper from './SectionWrapper'
import GlowButton from './GlowButton'

function HeroSection() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const handleNavClick = (e, href) => {
    const id = href.replace('#', '')
    const element = document.getElementById(id)
    
    if (pathname === '/' && element) {
      e.preventDefault()
      element.scrollIntoView({ behavior: 'smooth' })
    } else {
      if (href.startsWith('#')) {
        e.preventDefault()
        navigate('/' + href)
      }
    }
  }

  return (
    <SectionWrapper id="hero" className="min-h-[80vh] flex items-center pt-32 pb-24 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-kinetic-green/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
        >
          Xây dựng đội ngũ <br className="hidden md:block" />
          <span className="text-gradient">Marketing In-House</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto text-balance"
        >
          Tối ưu nguồn lực, làm chủ dữ liệu và tăng trưởng bền vững với dịch vụ tư vấn Marketing In-House chuyên sâu dành riêng cho SME Việt Nam.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <GlowButton
            as="a"
            href="#dich-vu"
            size="lg"
            variant="primary"
            onClick={(e) => handleNavClick(e, '#dich-vu')}
          >
            Đặt lịch tư vấn ngay
          </GlowButton>
          <GlowButton
            as="a"
            href="#case-study"
            size="lg"
            variant="ghost"
            onClick={(e) => handleNavClick(e, '#case-study')}
          >
            Xem Case Study
          </GlowButton>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}

export default HeroSection
