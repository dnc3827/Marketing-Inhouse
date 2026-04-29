# Supabase SQL Migrations

## Thứ tự chạy

Chạy lần lượt theo thứ tự số thứ tự trong SQL Editor của Supabase Dashboard:

```
1. migrations/001_create_services_table.sql
2. migrations/002_create_orders_table.sql
3. migrations/003_create_service_purchases_table.sql
4. seed.sql   ← chỉ chạy ở môi trường development
```

## Hướng dẫn

1. Vào **Supabase Dashboard** → Project của bạn → **SQL Editor**
2. Nhấn **New query**
3. Paste nội dung từng file theo đúng thứ tự và nhấn **Run**
4. Kiểm tra tab **Table Editor** để xác nhận bảng đã được tạo

## Lưu ý RLS

| Bảng | Khách vãng lai | Admin | Edge Function |
|------|---------------|-------|---------------|
| `services` | SELECT ✅ | ALL ✅ | N/A |
| `orders` | ❌ | ALL ✅ | service_role ✅ |
| `service_purchases` | ❌ | ALL ✅ | service_role ✅ |

Edge Functions dùng `service_role` key (không bị RLS giới hạn) để tạo orders và service_purchases.
