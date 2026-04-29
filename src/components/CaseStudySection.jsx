import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import Badge from './Badge'

const caseStudies = [
  {
    id: 1,
    title: 'Tăng trưởng 300% doanh thu Mảng F&B sau 3 tháng',
    client: 'Chuỗi Cafe XYZ',
    tags: ['F&B', 'Local Marketing', 'Performance'],
    stats: [
      { label: 'Tăng trưởng', value: '300%' },
      { label: 'CPA giảm', value: '45%' }
    ],
    description: 'Tái cấu trúc toàn bộ phễu bán hàng, tối ưu chi phí quảng cáo và xây dựng chương trình loyalty khách hàng địa phương.'
  },
  {
    id: 2,
    title: 'Xây dựng đội ngũ In-House từ con số 0',
    client: 'Hệ thống Spa ABC',
    tags: ['Đào tạo', 'Tuyển dụng', 'Quy trình'],
    stats: [
      { label: 'Nhân sự', value: '+5' },
      { label: 'Thời gian setup', value: '45 ngày' }
    ],
    description: 'Từ chỗ phụ thuộc hoàn toàn vào Agency, ABC Spa đã tự chủ được toàn bộ các chiến dịch Marketing với đội ngũ 5 nhân sự được đào tạo bài bản.'
  }
]

function CaseStudySection() {
  return (
    <SectionWrapper id="case-study" className="relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Câu chuyện thành công</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Khám phá cách chúng tôi đồng hành cùng các SME Việt Nam bứt phá giới hạn và tự chủ năng lực Marketing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {caseStudies.map((study, index) => (
          <motion.article
            key={study.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="glass rounded-xl3 p-8 border border-white/5 hover:border-kinetic-green/30 transition-colors"
          >
            <div className="flex flex-wrap gap-2 mb-6">
              {study.tags.map(tag => (
                <Badge key={tag} variant="subtle">{tag}</Badge>
              ))}
            </div>
            
            <h3 className="text-2xl font-bold mb-2 text-text-primary">{study.title}</h3>
            <p className="text-kinetic-green font-medium mb-4">{study.client}</p>
            <p className="text-text-secondary mb-8">{study.description}</p>
            
            <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 mt-auto">
              {study.stats.map(stat => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-text-primary">{stat.value}</p>
                  <p className="text-sm text-text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default CaseStudySection
