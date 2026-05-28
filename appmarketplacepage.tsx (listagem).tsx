import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { ProductCard } from '@/components/ProductCard'

export const dynamic = 'force-dynamic'

export default async function MarketplacePage() {
  const { data: products } = await supabase.from('products').select('*').order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Marketplace MT5</h1>
        <Link
          href="/marketplace/upload"
          className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90"
        >
          Vender Produto
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products?.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {(!products || products.length === 0) && (
          <p className="text-muted-foreground col-span-full">Nenhum produto disponível ainda.</p>
        )}
      </div>
    </div>
  )
}