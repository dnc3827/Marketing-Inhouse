/**
 * Supabase Edge Function: create-payment
 * 
 * Luồng:
 * 1. Frontend gửi { service_id, customer_info: { name, email, phone } }
 * 2. Lookup giá từ bảng services (không tin giá từ client)
 * 3. Tạo order trong DB với status='pending'
 * 4. Gọi PayOS API để lấy checkoutUrl
 * 5. Trả checkoutUrl về cho frontend
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

serve(async (req: Request) => {
  // ── CORS Preflight ──────────────────────────────────────────────────
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders })
  }

  try {
    // ── 1. Parse request ────────────────────────────────────────────────
    const { service_id, customer_info } = await req.json()

    if (!service_id || !customer_info?.email || !customer_info?.phone) {
      return new Response(
        JSON.stringify({ error: 'Thiếu thông tin: service_id, email, phone' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // ── 2. Supabase client (service_role — bypass RLS) ──────────────────
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    // ── 3. Lookup service từ DB (KHÔNG tin giá từ client) ────────────────
    const { data: service, error: svcErr } = await supabaseAdmin
      .from('services')
      .select('id, name, price')
      .eq('id', service_id)
      .single()

    if (svcErr || !service) {
      return new Response(
        JSON.stringify({ error: 'Gói dịch vụ không tồn tại' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // ── 4. Generate order_code (timestamp-based, unique) ────────────────
    const orderCode = Date.now()

    // ── 5. Tạo order trong DB ──────────────────────────────────────────
    const { data: order, error: orderErr } = await supabaseAdmin
      .from('orders')
      .insert({
        order_code: String(orderCode),
        service_id: service.id,
        amount: service.price,
        status: 'pending',
        customer_info: {
          name: customer_info.name || '',
          email: customer_info.email,
          phone: customer_info.phone,
        },
      })
      .select('id, order_code')
      .single()

    if (orderErr) {
      console.error('Lỗi tạo order:', orderErr)
      return new Response(
        JSON.stringify({ error: 'Không thể tạo đơn hàng' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // ── 6. Gọi PayOS API ────────────────────────────────────────────────
    const PAYOS_CLIENT_ID = Deno.env.get('PAYOS_CLIENT_ID')!
    const PAYOS_API_KEY = Deno.env.get('PAYOS_API_KEY')!
    const PAYOS_CHECKSUM_KEY = Deno.env.get('PAYOS_CHECKSUM_KEY')!
    const FRONTEND_URL = Deno.env.get('FRONTEND_URL') || 'https://marketing-inhouse.vn'

    // Description: MAX 25 ký tự (TDD spec)
    const description = `Thanh toan ${service.name}`.substring(0, 25)

    // Tạo HMAC signature cho PayOS request
    const signatureData = `amount=${service.price}&cancelUrl=${FRONTEND_URL}&description=${description}&orderCode=${orderCode}&returnUrl=${FRONTEND_URL}/payment-success`
    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(PAYOS_CHECKSUM_KEY),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    )
    const signatureBuffer = await crypto.subtle.sign('HMAC', key, encoder.encode(signatureData))
    const signature = Array.from(new Uint8Array(signatureBuffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')

    const payosPayload = {
      orderCode,
      amount: Number(service.price),
      description,
      cancelUrl: FRONTEND_URL,
      returnUrl: `${FRONTEND_URL}/payment-success`,
      signature,
    }

    const payosRes = await fetch('https://api-merchant.payos.vn/v2/payment-requests', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-client-id': PAYOS_CLIENT_ID,
        'x-api-key': PAYOS_API_KEY,
      },
      body: JSON.stringify(payosPayload),
    })

    const payosData = await payosRes.json()

    if (payosData.code !== '00' || !payosData.data?.checkoutUrl) {
      console.error('PayOS error:', payosData)
      // Cập nhật order thành failed
      await supabaseAdmin
        .from('orders')
        .update({ status: 'failed' })
        .eq('id', order.id)

      return new Response(
        JSON.stringify({ error: 'Lỗi khi tạo link thanh toán', detail: payosData.desc }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // ── 7. Lưu payos_order_id vào DB ────────────────────────────────────
    await supabaseAdmin
      .from('orders')
      .update({ payos_order_id: String(payosData.data.paymentLinkId || '') })
      .eq('id', order.id)

    // ── 8. Trả checkoutUrl ──────────────────────────────────────────────
    return new Response(
      JSON.stringify({
        checkoutUrl: payosData.data.checkoutUrl,
        orderCode: String(orderCode),
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (err) {
    console.error('Unexpected error:', err)
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
