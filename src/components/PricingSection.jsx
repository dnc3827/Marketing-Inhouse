import { useState, useEffect } from 'react'
import SectionWrapper from './SectionWrapper'
import PricingCard from './PricingCard'
import { CheckoutModal, EditServiceModal, Toast } from '../components'
import supabase from '../lib/supabase'

function PricingSection() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedService, setSelectedService] = useState(null)
  
  // Admin Editing State
  const [editingService, setEditingService] = useState(null)
  const [toastConfig, setToastConfig] = useState({ visible: false, message: '' })

  const showToast = (message) => {
    setToastConfig({ visible: true, message })
    setTimeout(() => {
      setToastConfig({ visible: false, message: '' })
    }, 3000)
  }

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .order('price', { ascending: true })

        if (error) throw error
        setServices(data || [])
      } catch (err) {
        console.error('Lỗi khi fetch dịch vụ:', err)
        setError('Không thể tải dữ liệu gói dịch vụ. Vui lòng thử lại sau.')
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  const handleSelectService = (service) => {
    setSelectedService(service)
  }

  const handleUpdateService = async (id, updatedData) => {
    // 1. Lưu state cũ để Rollback nếu lỗi
    const previousServices = [...services]

    // 2. Optimistic Update: Cập nhật giao diện ngay lập tức
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updatedData } : s))
    )
    setEditingService(null) // Đóng modal ngay

    // 3. Gọi API cập nhật Database
    try {
      const { error } = await supabase
        .from('services')
        .update(updatedData)
        .eq('id', id)

      if (error) throw error

      // Thành công
      showToast('Cập nhật dịch vụ thành công!')
    } catch (err) {
      console.error('Lỗi khi cập nhật dịch vụ:', err)
      // Rollback lại dữ liệu cũ
      setServices(previousServices)
      alert('Không thể cập nhật dịch vụ. Vui lòng thử lại.')
    }
  }

  return (
    <>
      <SectionWrapper id="pricing" className="bg-bg-secondary relative">
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Các gói tư vấn</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Chọn gói dịch vụ phù hợp với quy mô và mục tiêu hiện tại của doanh nghiệp. Chi phí minh bạch, cam kết đồng hành dài hạn.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-text-muted">Đang tải các gói dịch vụ...</p>
          </div>
        ) : error ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-red-400">{error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {services.map((service) => (
              <PricingCard
                key={service.id}
                service={service}
                onSelect={handleSelectService}
                onEdit={setEditingService}
              />
            ))}
          </div>
        )}
      </SectionWrapper>

      {/* Checkout Modal */}
      {selectedService && (
        <CheckoutModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}

      {/* Admin Edit Modal */}
      <EditServiceModal
        service={editingService}
        isOpen={!!editingService}
        onClose={() => setEditingService(null)}
        onSave={handleUpdateService}
      />

      {/* Toast Notification */}
      <Toast 
        message={toastConfig.message} 
        isVisible={toastConfig.visible} 
        onClose={() => setToastConfig({ ...toastConfig, visible: false })} 
      />
    </>
  )
}

export default PricingSection
