-- ══════════════════════════════════════════════════════════════════════════
-- Migration: 003_create_service_purchases_table.sql
-- Mô tả: Tạo bảng service_purchases (quản lý thực thi tư vấn)
-- ══════════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS public.service_purchases (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id       UUID NOT NULL UNIQUE REFERENCES public.orders(id) ON DELETE RESTRICT,
  process_status TEXT NOT NULL DEFAULT 'new'
                   CHECK (process_status IN ('new', 'consulting', 'completed')),
  notes          TEXT DEFAULT NULL, -- Ghi chú nội bộ của admin
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS service_purchases_order_id_idx ON public.service_purchases(order_id);
CREATE INDEX IF NOT EXISTS service_purchases_status_idx ON public.service_purchases(process_status);

-- ── Row Level Security ────────────────────────────────────────────────────
ALTER TABLE public.service_purchases ENABLE ROW LEVEL SECURITY;

-- Chỉ Admin mới xem và cập nhật tiến trình tư vấn
CREATE POLICY "service_purchases_admin_all"
  ON public.service_purchases
  FOR ALL
  USING (
    auth.role() = 'authenticated'
    AND (auth.jwt() ->> 'role') = 'admin'
  )
  WITH CHECK (
    auth.role() = 'authenticated'
    AND (auth.jwt() ->> 'role') = 'admin'
  );

-- NOTE: Record được tạo tự động bởi Webhook Edge Function (service_role)
-- khi orders.status được cập nhật thành 'paid'.

-- ── Auto-update updated_at ────────────────────────────────────────────────
CREATE TRIGGER service_purchases_updated_at
  BEFORE UPDATE ON public.service_purchases
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
