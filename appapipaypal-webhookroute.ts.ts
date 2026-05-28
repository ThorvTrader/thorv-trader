import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export async function POST(req: Request) {
  const body = await req.json()
  // Verificar assinatura do webhook com PayPal (opcional em produção)
  if (body.event_type === 'PAYMENT.CAPTURE.COMPLETED') {
    const customId = body.resource.custom_id // passamos orderId aqui
    if (customId) {
      const token = crypto.randomUUID()
      await supabaseAdmin.from('orders').update({ status: 'paid', download_token: token }).eq('id', customId)
    }
  }
  return NextResponse.json({ received: true })
}