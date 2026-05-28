import { supabase } from '@/lib/supabase'
import { PaymentButton } from '@/components/PaymentButton'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function ProductPage({ params }: { params: { id: string } }) {
  const { data: product } = await supabase.from('products').select('*').eq('id', params.id).single()
  if (!product) return notFound()

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
      <p className="text-muted-foreground mb-4">{product.description}</p>
      <p className="text-2xl font-semibold text-primary mb-6">${product.price}</p>
      <PaymentButton product={product} />
    </div>
  )
}