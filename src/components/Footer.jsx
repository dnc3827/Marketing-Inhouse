import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { LoginModal, Toast, LegalModal } from '../components'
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
  
  // Legal Modals State
  const [legalModal, setLegalModal] = useState({ isOpen: false, title: '', content: null })

  const openLegal = (title, type) => {
    const content = type === 'privacy' ? (
      <>
        <p>Chào mừng bạn đến với <strong>Marketing In-House</strong>. Chúng tôi cam kết bảo vệ thông tin cá nhân của khách hàng một cách tuyệt đối.</p>
        <h4>1. Thu thập thông tin</h4>
        <p>Chúng tôi chỉ thu thập các thông tin cần thiết để phục vụ việc tư vấn bao gồm: Tên, Email, Số điện thoại và thông tin cơ bản về doanh nghiệp của bạn.</p>
        <h4>2. Sử dụng thông tin</h4>
        <p>Thông tin của bạn được sử dụng để liên hệ tư vấn, gửi báo cáo chiến lược và hỗ trợ kỹ thuật trong suốt quá trình đồng hành.</p>
        <h4>3. Bảo mật dữ liệu</h4>
        <p>Dữ liệu được lưu trữ trên hệ thống bảo mật của Supabase với mã hóa đầu cuối. Chúng tôi cam kết không chia sẻ thông tin cho bên thứ ba khi chưa có sự đồng ý của bạn.</p>
      </>
    ) : (
      <>
        <p>Bằng việc sử dụng dịch vụ của chúng tôi, bạn đồng ý với các điều khoản sau:</p>
        <h4>1. Phạm vi dịch vụ</h4>
        <p>Chúng tôi cung cấp giải pháp tư vấn chiến lược marketing, đào tạo nhân sự và chuyển giao quy trình vận hành in-house.</p>
        <h4>2. Trách nhiệm của khách hàng</h4>
        <p>Khách hàng cần cung cấp thông tin trung thực về hiện trạng doanh nghiệp để chúng tôi có thể đưa ra giải pháp tối ưu nhất.</p>
        <h4>3. Thanh toán & Hoàn tiền</h4>
        <p>Phí dịch vụ được thanh toán theo gói đã chọn. Trong trường hợp không thể triển khai do lỗi từ phía chúng tôi, khách hàng sẽ được hoàn tiền theo thỏa thuận trong hợp đồng.</p>
      </>
    )
    setLegalModal({ isOpen: true, title, content })
  }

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
            <li>
              <button 
                onClick={() => openLegal('Chính sách bảo mật', 'privacy')}
                className="hover:text-kinetic-green transition-colors"
              >
                Chính sách bảo mật
              </button>
            </li>
            <li>
              <button 
                onClick={() => openLegal('Điều khoản dịch vụ', 'terms')}
                className="hover:text-kinetic-green transition-colors"
              >
                Điều khoản dịch vụ
              </button>
            </li>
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

      <LegalModal 
        isOpen={legalModal.isOpen}
        title={legalModal.title}
        content={legalModal.content}
        onClose={() => setLegalModal({ ...legalModal, isOpen: false })}
      />
    </footer>
  )
}

export default Footer
