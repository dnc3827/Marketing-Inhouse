/**
 * SectionWrapper.jsx
 * Layout atomic — wrapper chuẩn cho mỗi section
 * Container 1280px, padding dọc py-24
 */

function SectionWrapper({ id, className = '', children, as: Tag = 'section' }) {
  return (
    <Tag
      id={id}
      className={['w-full py-24 px-6', className].join(' ')}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </Tag>
  )
}

export default SectionWrapper
