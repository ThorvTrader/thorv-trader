import { supabaseAdmin } from '@/lib/supabase-admin'

export default async function AdminDashboard() {
  const { count: products } = await supabaseAdmin.from('products').select('*', { count: 'exact', head: true })
  const { count: orders } = await supabaseAdmin.from('orders').select('*', { count: 'exact', head: true })
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Painel Administrativo</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card p-4 rounded-lg">Produtos: {products || 0}</div>
        <div className="bg-card p-4 rounded-lg">Pedidos: {orders || 0}</div>
      </div>
    </div>
  )
}