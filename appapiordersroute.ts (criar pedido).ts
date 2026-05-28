import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { stripe } from '@/lib/stripe'
import { getPayPalAccessToken } from '@/lib/paypal'

export async function POST(req: Request) {
  const { productId, paymentMethod } = await req.json()
  const { data: product } = await supabase.from('products').select('*').eq('id', productId).single()
  if (!product) return NextResponse.json({ error: 'Produto não encontrado' }, { status: 404 })

  const { data: order, error } = await supabase.from('orders').insert({
    user_id: (await supabase.auth.getUser()).data.user?.id,
    product_id: productId,
    amount: product.price,
    status: 'pending',
    payment_method: paymentMethod,
  }).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  if (paymentMethod === 'stripe') {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{ price_data: { currency: 'usd', product_data: { name: product.title }, unit_amount: Math.round(product.price * 100) }, quantity: 1 }],
      mode: 'payment',
      success_url: `${process.env.NEXTAUTH_URL}/marketplace/product/${productId}?paid=1`,
      cancel_url: `${process.env.NEXTAUTH_URL}/marketplace/product/${productId}`,
      metadata: { orderId: order.id },
    })
    return NextResponse.json({ redirect: session.url })
  } else if (paymentMethod === 'paypal') {
    const token = await getPayPalAccessToken()
    const paypalOrder = await fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{ amount: { currency_code: 'USD', value: product.price.toString() }, custom_id: order.id }],
        application_context: { return_url: `${process.env.NEXTAUTH_URL}/marketplace/product/${productId}?paid=1`, cancel_url: `${process.env.NEXTAUTH_URL}/marketplace/product/${productId}` }
      })
    }).then(r => r.json())
    return NextResponse.json({ redirect: paypalOrder.links.find((l: any) => l.rel === 'approve').href })
  } else {
    // PIX / transferência: retornar instruções (apenas pendente)
    return NextResponse.json({ orderId: order.id, message: 'Pedido criado. Aguardando pagamento.' })
  }
}