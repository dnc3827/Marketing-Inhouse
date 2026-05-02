import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { LoginModal, Toast } from '../components'
import { useAuth } from '../context/AuthContext'
import supabase from '../lib/supabase'

function Footer() {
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
  const currentYear = new Date().getFullYear()
  const { isAdmin } = useAuth()
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [toastConfig, setToastConfig] = useState({ visible: false, message: '' })

  const showToast = (message) => {
    setToastConfig({ visible: true, message })
    setTimeout(() => {
      setToastConfig({ visible: false, message: '' })
    }, 3000)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    showToast('Đã đăng xuất thành công')
  }

  return (
    <footer id="lien-he" className="w-full py-12 px-6 border-t border-white/5 bg-bg-secondary mt-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
             <span className="w-6 h-6 rounded bg-kinetic-green flex items-center justify-center shadow-glow-subtle">
              <svg className="w-3 h-3 text-bg-primary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </span>
            Marketing In-House
          </h2>
          <p className="text-text-secondary text-sm">
            Giải pháp tư vấn chiến lược và xây dựng đội ngũ Marketing nội bộ tối ưu cho doanh nghiệp vừa và nhỏ.
          </p>
        </div>
        
        <div>
          <h3 className="text-text-primary font-semibold mb-4">Thông tin liên hệ</h3>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>Email: <a href="mailto:contact@marketing-inhouse.vn" className="hover:text-kinetic-green">contact@marketing-inhouse.vn</a></li>
            <li>Hotline: <a href="tel:0900000000" className="hover:text-kinetic-green">0900 000 000</a></li>
            <li>Địa chỉ: TP. Hồ Chí Minh, Việt Nam</li>
          </ul>
        </div>

        <div>
          <h3 className="text-text-primary font-semibold mb-4">Liên kết</h3>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li><a href="#dich-vu" onClick={(e) => handleNavClick(e, '#dich-vu')} className="hover:text-kinetic-green transition-colors">Dịch vụ tư vấn</a></li>
            <li><a href="#case-study" onClick={(e) => handleNavClick(e, '#case-study')} className="hover:text-kinetic-green transition-colors">Case Study</a></li>
            <li><a href="#" className="hover:text-kinetic-green transition-colors">Chính sách bảo mật</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-sm text-text-muted flex flex-col items-center justify-center gap-2">
        <div>
          <span 
            onDoubleClick={() => !isAdmin && setIsLoginModalOpen(true)}
            className="cursor-text select-none"
          >
            &copy; {currentYear}
          </span> Marketing In-House. All rights reserved.
        </div>
        
        {isAdmin && (
          <button
            onClick={handleLogout}
            className="text-xs text-text-muted hover:text-red-400 transition-colors flex items-center gap-1 mt-2"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Đăng xuất Admin
          </button>
        )}
      </div>

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onSuccess={() => showToast('Đăng nhập thành công với quyền Admin')}
      />

      <Toast 
        message={toastConfig.message} 
        isVisible={toastConfig.visible} 
        onClose={() => setToastConfig({ ...toastConfig, visible: false })} 
      />
    </footer>
  )
}

export default Footer
