import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'

const steps = [
  {
    number: '01',
    title: 'Đăng ký & Khảo sát',
    description: 'Chúng tôi tiếp nhận thông tin và thực hiện khảo sát hiện trạng marketing thực tế của doanh nghiệp.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
  {
    number: '02',
    title: 'Xây dựng chiến lược',
    description: 'Thiết kế lộ trình thực chiến, tối ưu dòng tiền và phễu bán hàng dành riêng cho SME.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    number: '03',
    title: 'Chuyển giao & Vận hành',
    description: 'Đào tạo nhân sự In-House, bàn giao quy trình và công cụ để doanh nghiệp tự chủ vận hành.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    )
  }
]

function WorkflowSection() {
  return (
    <SectionWrapper id="workflow" className="bg-bg-secondary border-t border-white/5">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Quy trình làm việc</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Lộ trình 3 bước chuyên nghiệp giúp doanh nghiệp chuyển mình từ phụ thuộc sang tự chủ Marketing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative p-8 rounded-xl3 bg-bg-card border border-border-subtle hover:border-kinetic-green/30 transition-all duration-300 hover:-translate-y-2 shadow-card"
          >
            {/* Number Background */}
            <span className="absolute -top-4 -left-4 text-6xl font-black text-kinetic-green/10 group-hover:text-kinetic-green/20 transition-colors pointer-events-none">
              {step.number}
            </span>

            <div className="w-12 h-12 rounded-lg bg-kinetic-green/10 flex items-center justify-center text-kinetic-green mb-6 group-hover:shadow-glow-subtle transition-shadow">
              {step.icon}
            </div>

            <h3 className="text-xl font-bold mb-3 text-text-primary flex items-center gap-2">
              <span className="text-kinetic-green font-mono">{step.number}.</span>
              {step.title}
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default WorkflowSection
