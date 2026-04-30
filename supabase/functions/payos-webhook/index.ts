/**
 * Supabase Edge Function: payos-webhook
 *
 * Pipeline (TDD V1.4):
 *   1. Nhận Webhook từ PayOS
 *   2. Verify HMAC (sort keys alphabet → concat values → compare signature)
 *   3. Update DB: orders.status = 'paid', tạo service_purchases record
 *   4. Gửi Telegram Notification
 *   5. Luôn trả 200 cho PayOS (kể cả khi Telegram lỗi)
 *
 * "ĐIỂM DỄ SAI":
 *   - body.data.orderCode (PayOS bọc trong object data)
 *   - Object.keys(body.data).sort() — KHÔNG hardcode fields
 *   - Telegram lỗi → KHÔNG rollback DB
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'

// ── HMAC Verification ──────────────────────────────────────────────────
async function verifyHmacSignature(
  data: Record<string, unknown>,
  signature: string,
  checksumKey: string
): Promise<boolean> {
  // TDD: Sắp xếp keys theo alphabet
  const sortedKeys = Object.keys(data).sort()

  // TDD: Tạo chuỗi string từ các giá trị đã sắp xếp
  const signatureString = sortedKeys
    .map((key) => `${key}=${data[key]}`)
    .join('&')

  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(checksumKey),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const signatureBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(signatureString))
  const computedSignature = Array.from(new Uint8Array(signatureBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')

  return computedSignature === signature
}

// ── Telegram Notification ──────────────────────────────────────────────
async function sendTelegramNotification(
  serviceName: string,
  amount: number,
  customerEmail: string,
  customerPhone: string,
  orderCode: string
): Promise<void> {
  const BOT_TOKEN = Deno.env.get('TELEGRAM_BOT_TOKEN')
  const CHAT_ID = Deno.env.get('TELEGRAM_CHAT_ID')

  if (!BOT_TOKEN || !CHAT_ID) {
    console.warn('⚠️ Telegram credentials not configured. Skipping notification.')
    return
  }

  // Format theo TDD V1.4
  const formattedAmount = new Intl.NumberFormat('vi-VN').format(amount)
  const message = [
    '🚀 CÓ ĐƠN HÀNG MỚI!',
    '------------------',
    `📦 Gói: ${serviceName}`,
    `💰 Số tiền: ${formattedAmount} VND`,
    `📧 Email: ${customerEmail}`,
    `📱 SĐT: ${customerPhone}`,
    `🆔 Mã ĐH: #${orderCode}`,
    '------------------',
    'Check dashboard ngay!',
  ].join('\n')

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
      }
    )
    if (!res.ok) {
      const errText = await res.text()
      console.error('Telegram API error:', errText)
    }
  } catch (err) {
    // TDD: Telegram lỗi → KHÔNG rollback DB, chỉ log
    console.error('Telegram send failed:', err)
  }
}

// ── Main Handler ───────────────────────────────────────────────────────
serve(async (req: Request) => {
  // Luôn trả 200 (TDD: trả sớm nhất có thể)
  const ok = () =>
    new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })

  try {
    const body = await req.json()

    // ── 1. Validate cấu trúc ────────────────────────────────────────────
    if (!body?.data || !body?.signature) {
      console.error('Invalid webhook payload: missing data or signature')
      return ok() // Vẫn trả 200
    }

    // ── 2. Verify HMAC ─────────────────────────────────────────────────
    const PAYOS_CHECKSUM_KEY = Deno.env.get('PAYOS_CHECKSUM_KEY')!
    const isValid = await verifyHmacSignature(body.data, body.signature, PAYOS_CHECKSUM_KEY)

    if (!isValid) {
      console.error('HMAC verification failed for orderCode:', body.data.orderCode)
      return ok()
    }

    // ── 3. Extract order data ──────────────────────────────────────────
    // TDD: body.data.orderCode (PayOS bọc dữ liệu trong object data)
    const orderCode = String(body.data.orderCode)
    const payosStatus = body.data.code // '00' = success

    if (payosStatus !== '00') {
      console.log(`Payment not successful for #${orderCode}: code=${payosStatus}`)
      return ok()
    }

    // ── 4. Update DB ────────────────────────────────────────────────────
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    // 4a. Cập nhật orders.status = 'paid'
    const { data: order, error: updateErr } = await supabaseAdmin
      .from('orders')
      .update({ status: 'paid' })
      .eq('order_code', orderCode)
      .eq('status', 'pending') // Chỉ update nếu đang pending (idempotent)
      .select('id, service_id, amount, customer_info')
      .single()

    if (updateErr || !order) {
      console.error('Failed to update order:', updateErr || 'Order not found or already processed')
      return ok()
    }

    // 4b. Lookup tên gói dịch vụ (snapshot)
    const { data: service } = await supabaseAdmin
      .from('services')
      .select('name')
      .eq('id', order.service_id)
      .single()

    const serviceName = service?.name || 'Không xác định'
    const customerEmail = order.customer_info?.email || ''
    const customerPhone = order.customer_info?.phone || ''

    // 4c. Tạo bản ghi service_purchases
    const { error: purchaseErr } = await supabaseAdmin
      .from('service_purchases')
      .insert({
        order_id: order.id,
        service_name: serviceName,
        customer_email: customerEmail,
        process_status: 'new',
      })

    if (purchaseErr) {
      console.error('Failed to create service_purchase:', purchaseErr)
      // Không rollback order — tiền đã trừ thật
    }

    // ── 5. Telegram Notification ────────────────────────────────────────
    // TDD: Nếu Telegram lỗi → KHÔNG rollback, vẫn trả 200
    await sendTelegramNotification(serviceName, Number(order.amount), customerEmail, customerPhone, orderCode)

    return ok()
  } catch (err) {
    console.error('Webhook unexpected error:', err)
    return ok() // Luôn trả 200
  }
})
