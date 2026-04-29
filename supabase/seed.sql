-- ══════════════════════════════════════════════════════════════════════════
-- Seed Data: seed.sql
-- Mô tả: Chèn 3 gói tư vấn Marketing In-House mẫu
-- Chạy file này SAU khi đã chạy các migrations 001-003
-- ══════════════════════════════════════════════════════════════════════════

-- Xóa dữ liệu cũ (để idempotent khi chạy lại)
TRUNCATE TABLE public.service_purchases, public.orders, public.services RESTART IDENTITY CASCADE;

INSERT INTO public.services (name, price, description, features, is_featured) VALUES

-- ── GÓI 1: GÓI CAFE ────────────────────────────────────────────────────
(
  'Gói Cafe',
  3500000,
  'Khởi đầu hành trình Marketing với chi phí tối ưu. Phù hợp cho doanh nghiệp mới muốn xây nền tảng.',
  '[
    "01 buổi tư vấn chiến lược (90 phút)",
    "Phân tích thực trạng Marketing hiện tại",
    "Roadmap Marketing 30 ngày đầu",
    "Bộ checklist setup kênh Social Media",
    "Hỗ trợ qua Zalo 7 ngày sau tư vấn"
  ]'::jsonb,
  false
),

-- ── GÓI 2: GÓI TĂNG TỐC ───────────────────────────────────────────────
(
  'Gói Tăng Tốc',
  8500000,
  'Tăng tốc toàn bộ hệ thống Marketing. Phù hợp cho doanh nghiệp đang tăng trưởng, muốn chiếm lĩnh thị phần.',
  '[
    "03 buổi tư vấn chuyên sâu (90 phút/buổi)",
    "Xây dựng chiến lược Marketing 90 ngày",
    "Tối ưu kênh Paid Ads (Meta / Google)",
    "Xây dựng Content Calendar 1 tháng",
    "Review và tối ưu Landing Page / Website",
    "Hỗ trợ qua Zalo 30 ngày sau tư vấn",
    "1 báo cáo hiệu suất cuối kỳ"
  ]'::jsonb,
  true  -- Gói nổi bật (Kinetic Glow)
),

-- ── GÓI 3: GÓI ĐỒNG HÀNH ─────────────────────────────────────────────
(
  'Gói Đồng Hành',
  18000000,
  'Đối tác Marketing chiến lược dài hạn. Dành cho doanh nghiệp muốn xây dựng đội ngũ Marketing In-House từ A-Z.',
  '[
    "Không giới hạn buổi tư vấn (trong 3 tháng)",
    "Xây dựng chiến lược Marketing 6 tháng",
    "Tuyển dụng & đào tạo nhân sự Marketing",
    "Quản lý toàn bộ ngân sách Paid Media",
    "Xây dựng SOP Marketing nội bộ",
    "Dashboard theo dõi KPIs thời gian thực",
    "Hỗ trợ 24/7 qua Zalo trong suốt hợp đồng",
    "Báo cáo hiệu suất hàng tuần"
  ]'::jsonb,
  false
);
