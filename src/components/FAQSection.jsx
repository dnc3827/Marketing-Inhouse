import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionWrapper from './SectionWrapper'

const faqs = [
  {
    question: 'Doanh nghiệp quy mô nhỏ có phù hợp không?',
    answer: 'Các gói tư vấn được thiết kế đặc biệt để tối ưu chi phí cho SME, quán cafe, và shop thời trang. Chúng tôi tập trung vào việc tạo ra kết quả thực tế với ngân sách tinh gọn nhất.'
  },
  {
    question: 'Sau bao lâu thì thấy hiệu quả?',
    answer: 'Lộ trình được thiết kế rõ ràng, thường bắt đầu thấy sự tối ưu dòng tiền và chuyển đổi ngay trong tháng đầu tiên áp dụng chiến lược marketing thực chiến.'
  },
  {
    question: 'Tôi có được hỗ trợ sau khi bàn giao không?',
    answer: 'Có, chúng tôi luôn đồng hành cùng bạn. Sau khi bàn giao, bạn sẽ được hướng dẫn chi tiết cách vận hành và hỗ trợ giải đáp thắc mắc 24/7 để đảm bảo mọi thứ chạy trơn tru.'
  },
  {
    question: 'Chi phí có phát sinh thêm gì không?',
    answer: 'Không, mức phí được minh bạch ngay từ đầu theo gói dịch vụ bạn chọn. Chúng tôi cam kết không phát sinh bất kỳ khoản phí ẩn nào trong suốt quá trình triển khai.'
  },
  {
    question: 'Dữ liệu khách hàng của tôi có được bảo mật không?',
    answer: 'Tuyệt đối bảo mật. Bạn là người duy nhất sở hữu và làm chủ toàn bộ dữ liệu khách hàng. Chúng tôi chỉ tư vấn giải pháp và công cụ để bạn tự quản lý một cách an toàn nhất.'
  }
]

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div 
      className={`border rounded-xl2 transition-all duration-300 ${
        isOpen ? 'border-kinetic-green bg-bg-card/50' : 'border-border-subtle bg-bg-card hover:border-white/20'
      }`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
      >
        <span className={`font-semibold text-lg transition-colors ${isOpen ? 'text-kinetic-green' : 'text-text-primary'}`}>
          {question}
        </span>
        <svg 
          className={`w-5 h-5 text-kinetic-green transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-text-secondary text-base leading-relaxed border-t border-white/5 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FAQSection() {
  return (
    <SectionWrapper id="faq" className="bg-bg-primary">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Câu hỏi thường gặp</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Giải đáp những thắc mắc phổ biến nhất về dịch vụ tư vấn Marketing In-House.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <FAQItem key={index} {...faq} />
        ))}
      </div>
    </SectionWrapper>
  )
}

export default FAQSection
