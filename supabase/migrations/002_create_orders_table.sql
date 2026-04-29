-- ══════════════════════════════════════════════════════════════════════════
-- Migration: 002_create_orders_table.sql
-- Mô tả: Tạo bảng orders (quản lý giao dịch PayOS)
-- ══════════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS public.orders (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_code    TEXT UNIQUE NOT NULL, -- Mã đơn gửi PayOS (timestamp-based)
  service_id    UUID NOT NULL REFERENCES public.services(id) ON DELETE RESTRICT,
  amount        NUMERIC(12, 0) NOT NULL CHECK (amount > 0),
  status        TEXT NOT NULL DEFAULT 'pending'
                  CHECK (status IN ('pending', 'paid', 'failed', 'expired')),
  customer_info JSONB NOT NULL DEFAULT '{}',
  -- customer_info schema: { "email": "...", "phone": "..." }
  payos_data    JSONB DEFAULT NULL, -- Raw response từ PayOS (checkoutUrl, etc.)
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS orders_order_code_idx ON public.orders(order_code);
CREATE INDEX IF NOT EXISTS orders_status_idx ON public.orders(status);
CREATE INDEX IF NOT EXISTS orders_service_id_idx ON public.orders(service_id);

-- ── Row Level Security ────────────────────────────────────────────────────
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Khách vãng lai KHÔNG được đọc orders (thông tin cá nhân)
-- Chỉ Edge Function (service_role) và Admin mới được thao tác

CREATE POLICY "orders_admin_all"
  ON public.orders
  FOR ALL
  USING (
    auth.role() = 'authenticated'
    AND (auth.jwt() ->> 'role') = 'admin'
  )
  WITH CHECK (
    auth.role() = 'authenticated'
    AND (auth.jwt() ->> 'role') = 'admin'
  );

-- NOTE: Edge Functions sẽ dùng service_role key (bypass RLS) để tạo và cập nhật orders.

-- ── Auto-update updated_at ────────────────────────────────────────────────
CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
