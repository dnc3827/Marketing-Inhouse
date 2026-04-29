TECHNICAL DESIGN DOCUMENT (TDD) - VERSION 1.4
Dự án: SME Consulting Landing Page (Kinetic Dark)

Mục tiêu: Hoàn thiện logic thanh toán, thông báo và cấu trúc hạ tầng.

1. CHI TIẾT DATABASE SCHEMA (SUPABASE)
1.1. Bảng services (Danh mục gói dịch vụ)

Field,Data Type,Default,Constraints
id,UUID,uuid_generate_v4(),PRIMARY KEY
name,TEXT,-,NOT NULL
price,"NUMERIC(12,0)",0,"NOT NULL, CHECK (price >= 0)"
description,TEXT,'',NOT NULL
features,JSONB,'[]',NOT NULL (Lưu mảng string)
is_featured,BOOLEAN,false,NOT NULL
created_at,TIMESTAMPTZ,now(),NOT NULL
updated_at,TIMESTAMPTZ,now(),NOT NULL (Auto-trigger)

1.2. Bảng orders (Quản lý giao dịch)
Field,Data Type,Default,Constraints
id,UUID,uuid_generate_v4(),PRIMARY KEY
order_code,TEXT,-,"UNIQUE, NOT NULL (Khớp PayOS)"
service_id,UUID,-,FOREIGN KEY (services.id)
amount,"NUMERIC(12,0)",-,NOT NULL
status,TEXT,'pending',"CHECK (status IN ('pending', 'paid', 'failed', 'expired'))"
customer_info,JSONB,'{}',"Lưu {name, email, phone}"
payos_order_id,TEXT,-,Lưu ID trả về từ PayOS
created_at,TIMESTAMPTZ,now(),NOT NULL

1.3. Bảng service_purchases (Khách hàng thực tế)
Field,Data Type,Default,Constraints
id,UUID,uuid_generate_v4(),PRIMARY KEY
order_id,UUID,-,FOREIGN KEY (orders.id)
service_name,TEXT,-,NOT NULL (Lưu snapshot tên gói)
customer_email,TEXT,-,NOT NULL
process_status,TEXT,'new',"CHECK (process_status IN ('new', 'consulting', 'completed'))"
created_at,TIMESTAMPTZ,now(),NOT NULL

2. CHIẾN THUẬT THANH TOÁN (PAYOS) - "ĐIỂM DỄ SAI"
Để tránh lỗi logic, khi triển khai Module 4, cần tuân thủ tuyệt đối:

Truy xuất Order Code: Phải dùng body.data.orderCode (PayOS bọc dữ liệu trong object data).

Xác thực HMAC: - Sắp xếp keys theo alphabet: Object.keys(body.data).sort().

Tạo chuỗi string từ các giá trị đã sắp xếp.

So sánh với body.signature. Tuyệt đối không hardcode danh sách fields.

Webhook Response: Luôn trả về HTTP 200 sớm nhất có thể. Nếu xử lý lỗi, hãy ghi log nội bộ thay vì trả lỗi cho PayOS.

Proxy Trust: Nếu deploy lên Railway, phải thêm cấu hình: app.set('trust proxy', 1) để lấy đúng IP/Protocol.

Mô tả: Trường description gửi lên PayOS phải dùng hàm .substring(0, 25) để tránh lỗi 400.

3. HỆ THỐNG THÔNG BÁO (TELEGRAM BOT)
Thứ tự xử lý (Pipeline): 1. Nhận Webhook -> 2. Verify HMAC -> 3. Update DB (status='paid') -> 4. Gửi Telegram Notification.

Xử lý lỗi: Nếu gửi Telegram thất bại, hệ thống không được rollback Database (vì tiền khách đã trừ thật). Ghi log lỗi Telegram và vẫn trả 200 cho PayOS.

Format tin nhắn:

Plaintext
🚀 CÓ ĐƠN HÀNG MỚI!
------------------
📦 Gói: [Tên Gói]
💰 Số tiền: [Số tiền] VND
📧 Khách: [Email]
🆔 Mã ĐH: #[OrderCode]
------------------
Check dashboard ngay!
Cách lấy Chat ID: Chat với @userinfobot hoặc lấy từ trường message.chat.id trong kết quả của getUpdates.

4. SUPABASE EDGE FUNCTIONS WORKFLOW
Cấu trúc thư mục:

Plaintext
/supabase
  /functions
    /payos-webhook
      index.ts
    /create-payment
      index.ts
Test Local: Dùng lệnh supabase functions serve --no-verify-jwt.

Deploy: Dùng lệnh supabase functions deploy [function-name].

5. LUỒNG HOÀN TẤT (PAYMENT SUCCESS FLOW)
Lựa chọn: Option A (Return URL + Query Params).

Lý do: Đơn giản, phù hợp với Landing Page, giảm tải cho server so với Polling.

Chi tiết: 1. PayOS redirect về: /payment-success?orderCode=xxx&status=PAID.
2. Frontend bắt orderCode từ URL.
3. Frontend gọi một API nhanh đến DB để kiểm tra trạng thái cuối cùng và hiển thị thông tin.

6. SPEC TRANG /PAYMENT-SUCCESS
Hiển thị: Tên gói dịch vụ, Số tiền đã thanh toán, Mã giao dịch, Thời gian thanh toán.

Link Zalo: - Nếu là gói "Café": Link Zalo cá nhân Duy.

Nếu là gói "Đồng hành": Link Zalo Group/Mentor.

(Dùng logic switch-case dựa trên service_id).

Bảo vệ Route: Nếu user truy cập trực tiếp mà không có orderCode hoặc mã đó chưa thanh toán -> Tự động redirect về trang chủ sau 3 giây kèm thông báo "Đơn hàng không hợp lệ".

7. CHIẾN LƯỢC THỰC THI THEO MODULE (V1.4)
Dự án được chia thành 5 Module độc lập nhưng có tính kế thừa. AI cần đọc kỹ từng Module trước khi thực thi.

MODULE 1: FOUNDATIONS & DATABASE (COMPLETED)
Phạm vi: Khởi tạo Project Vite/React, Tailwind config, Setup Supabase Database (Bảng services, orders, service_purchases và RLS).

Trạng thái: Đã hoàn thành (Done).

MODULE 2: DESIGN SYSTEM & ATOMIC COMPONENTS (COMPLETED)
Phạm vi: Tạo các Component nguyên tử: Buttons (Glow effect), Glassmorphic Cards, Navbar, Footer theo chủ đề Kinetic Dark.

Trạng thái: Đã hoàn thành (Done).

MODULE 3: LANDING PAGE UI & DYNAMIC FETCHING (NEXT STEP)
Phạm vi: * Lắp ghép các Section: Hero (Visual mạnh), Pricing (Fetch dữ liệu động từ Supabase bảng services), Case Studies.

Sử dụng Framer Motion cho hiệu ứng cuộn và xuất hiện.

Xây dựng logic chọn gói dịch vụ và điều hướng sang trang thanh toán.

Model Đề xuất: Gemini 3.1 Pro (High).

MODULE 4: PAYMENT, SECURITY & NOTIFICATION (CORE LOGIC)
Phạm vi: * Tích hợp PayOS API (tạo link thanh toán).

Viết Supabase Edge Functions cho Webhook (Xử lý body.data.orderCode, Verify HMAC theo alphabet key sorting).

Gửi thông báo Telegram Bot khi thanh toán thành công.

Cập nhật trạng thái orders và service_purchases.

Model Đề xuất: Claude Opus 4.6 (Thinking).

MODULE 5: POST-PURCHASE & QA
Phạm vi: * Xây dựng trang /payment-success theo Spec (đọc query params, hiển thị nút Zalo dynamic).

Bảo vệ Route (Redirect nếu đơn hàng không hợp lệ).

Kiểm tra Responsive trên di động và tối ưu SEO (JSON-LD).

Model Đề xuất: Gemini 3 Flash.