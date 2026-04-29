-- ══════════════════════════════════════════════════════════════════════════
-- Migration: 004_align_schema_v1_4.sql
-- Mô tả: Cập nhật schema theo TDD V1.4
--   - orders: thêm payos_order_id, customer_info schema giờ chứa {name, email, phone}
--   - service_purchases: thêm service_name, customer_email cho snapshot
-- ══════════════════════════════════════════════════════════════════════════

-- ── orders: thêm payos_order_id (ID PayOS trả về) ────────────────────────
ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS payos_order_id TEXT DEFAULT NULL;

-- ── service_purchases: thêm snapshot fields ──────────────────────────────
ALTER TABLE public.service_purchases
  ADD COLUMN IF NOT EXISTS service_name TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS customer_email TEXT NOT NULL DEFAULT '';
