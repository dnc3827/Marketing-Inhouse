/**
 * Navbar.jsx
 * Glassmorphic Navbar — sticky, backdrop-blur 12px
 * Hiệu ứng: Glass surface với border mờ, logo sáng, CTA glow
 */

import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import GlowButton from './GlowButton'

const NAV_LINKS = [
  { label: 'Dịch vụ', href: '#dich-vu' },
  { label: 'Case Study', href: '#case-study' },
  { label: 'Liên hệ', href: '#lien-he' },
]

function Navbar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (e, href) => {
    const id = href.replace('#', '')
    const element = document.getElementById(id)
    
    if (pathname === '/' && element) {
      e.preventDefault()
      element.scrollIntoView({ behavior: 'smooth' })
    } else {
      // Nếu không phải trang chủ hoặc không tìm thấy element, chuyển hướng
      if (href.startsWith('#')) {
        e.preventDefault()
        navigate('/' + href)
        // Sau khi navigate, element có thể chưa mount ngay, nhưng URL sẽ là /#id
        // và trình duyệt/logic khác có thể tự scroll (hoặc thêm useEffect xử lý sau)
      }
    }
    setMobileOpen(false)
  }

  // Thêm shadow khi scroll qua 40px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      role="banner"
      className={[
        'sticky top-0 z-50 w-full glass',
        'border-b border-white/5',
        scrolled ? 'shadow-card' : '',
        'transition-shadow duration-300',
      ].join(' ')}
    >
      <nav
        className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
        role="navigation"
        aria-label="Menu chính"
      >
        {/* Logo / Brand */}
        <a
          href="/"
          className="flex items-center gap-2 no-underline group"
          aria-label="Trang chủ Marketing In-House"
        >
          {/* Icon */}
          <span className="w-8 h-8 rounded-lg bg-kinetic-green flex items-center justify-center shadow-glow-subtle group-hover:shadow-glow-green transition-shadow duration-200">
            <svg className="w-4 h-4 text-bg-primary" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
          </span>
          <span className="text-text-primary font-semibold text-base tracking-tight">
            Marketing In-House
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-6 list-none m-0 p-0" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className="text-text-secondary text-sm font-medium hover:text-text-primary transition-colors duration-150 no-underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <GlowButton
            as="a"
            href="#dich-vu"
            size="sm"
            variant="primary"
            onClick={(e) => handleNavClick(e, '#dich-vu')}
          >
            Đặt lịch tư vấn
          </GlowButton>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors duration-150 rounded-lg hover:bg-border-subtle"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label="Mở menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
            {mobileOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden glass border-t border-white/5 md:hidden"
          >
            <ul className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3 list-none m-0" role="list">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="block text-text-secondary text-sm font-medium hover:text-text-primary transition-colors py-1.5 no-underline"
                    onClick={(e) => handleNavClick(e, href)}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <GlowButton 
                  size="sm" 
                  className="w-full" 
                  onClick={(e) => handleNavClick(e, '#dich-vu')}
                >
                  Đặt lịch tư vấn
                </GlowButton>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
