/**
 * SEO.jsx
 * Thành phần quản lý Metadata và JSON-LD cho Landing Page
 */

function SEO() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ConsultingService",
    "name": "Marketing In-House Consulting",
    "description": "Giải pháp tư vấn chiến lược và xây dựng đội ngũ Marketing nội bộ tối ưu cho doanh nghiệp vừa và nhỏ (SME).",
    "provider": {
      "@type": "Organization",
      "name": "Marketing In-House",
      "url": "https://marketing-inhouse.vn"
    },
    "serviceType": "Marketing Consulting",
    "areaServed": "VN",
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "VND",
      "lowPrice": "3500000",
      "highPrice": "18000000"
    }
  }

  return (
    <script type="application/ld+json">
      {JSON.stringify(jsonLd)}
    </script>
  )
}

export default SEO
