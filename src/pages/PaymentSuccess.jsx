import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SectionWrapper, GlowButton } from '../components'
import supabase from '../lib/supabase'
import { formatVND } from '../lib/payment'

function PaymentSuccessPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const orderCode = searchParams.get('orderCode')
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [countdown, setCountdown] = useState(3)

  useEffect(() => {
    if (!orderCode) {
      setError('Đơn hàng không hợp lệ')
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            navigate('/')
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }

    const fetchOrder = async () => {
      try {
        // Sử dụng RPC function để vượt qua RLS và chỉ lấy thông tin cần thiết
        const { data, error: fetchErr } = await supabase
          .rpc('get_order_info', { p_order_code: orderCode })
          .single()

        if (fetchErr || !data) throw new Error('Không tìm thấy đơn hàng')
        
        if (data.status !== 'paid') {
          throw new Error('Đơn hàng chưa được thanh toán hoặc không hợp lệ')
        }

        setOrder(data)
      } catch (err) {
        console.error('Error fetching order:', err)
        setError(err.message)
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer)
              navigate('/')
            }
            return prev - 1
          })
        }, 1000)
        return () => clearInterval(timer)
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [orderCode, navigate])

  if (loading && !error) {
    return (
      <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-kinetic-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Đang xác nhận đơn hàng...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center p-6">
        <div className="max-w-md w-full glass rounded-xl3 p-8 border border-red-500/20 text-center">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-4">Lỗi đơn hàng</h1>
          <p className="text-text-secondary mb-6">{error}</p>
          <p className="text-sm text-text-muted mb-8">Tự động chuyển về trang chủ sau {countdown} giây...</p>
          <GlowButton as={Link} to="/" variant="outline" className="w-full">
            Về trang chủ ngay
          </GlowButton>
        </div>
      </div>
    )
  }

  const getZaloLink = () => {
    const serviceName = order.service_name || order.services?.name || ''
    if (serviceName.includes('Cafe')) {
      return 'https://zalo.me/sme-consulting-duy' // Placeholder
    }
    return 'https://zalo.me/g/mentor-group' // Placeholder for Tăng Tốc and Đồng Hành
  }

  return (
    <SectionWrapper className="min-h-screen flex items-center justify-center pt-24 pb-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full glass rounded-xl3 p-8 md:p-12 border border-white/5 shadow-card"
      >
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-kinetic-green/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow-subtle">
            <svg className="w-10 h-10 text-kinetic-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Đặt lịch tư vấn thành công!</h1>
          <p className="text-text-secondary">Cảm ơn bạn đã tin tưởng dịch vụ tư vấn của Marketing In-House.</p>
        </div>

        <div className="space-y-4 mb-10 bg-bg-secondary/50 rounded-xl p-6 border border-white/5">
          <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-text-muted">Gói dịch vụ:</span>
            <span className="font-bold text-text-primary">{order.service_name || order.services?.name}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-text-muted">Số tiền:</span>
            <span className="font-bold text-kinetic-green">{formatVND(order.amount)}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-text-muted">Mã giao dịch:</span>
            <span className="text-text-primary font-mono text-sm">#{order.order_code}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-text-muted">Thời gian:</span>
            <span className="text-text-primary">{new Date(order.created_at).toLocaleString('vi-VN')}</span>
          </div>
        </div>

        <div className="text-center">
          <p className="text-text-secondary mb-6">
            Vui lòng nhấn nút dưới đây để kết nối Zalo và bắt đầu buổi tư vấn ngay:
          </p>
          <GlowButton
            as="a"
            href={getZaloLink()}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="w-full mb-4 py-5 text-xl"
          >
            Kết nối Zalo tư vấn
          </GlowButton>
          <Link to="/" className="text-text-muted hover:text-kinetic-green text-sm transition-colors">
            Quay lại trang chủ
          </Link>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

export default PaymentSuccessPage
