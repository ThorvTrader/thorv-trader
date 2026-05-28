import { supabaseAdmin } from '@/lib/supabase-admin'
import { revalidatePath } from 'next/cache'
import { Button } from '@/components/ui/button'

export default async function AdminOrders() {
  const { data: orders } = await supabaseAdmin.from('orders').select('*, products(title)').order('created_at', { ascending: false })

  const approveOrder = async (formData: FormData) => {
    'use server'
    const id = formData.get('id') as string
    const token = crypto.randomUUID()
    await supabaseAdmin.from('orders').update({ status: 'paid', download_token: token }).eq('id', id)
    revalidatePath('/admin/orders')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Pedidos</h1>
      <table className="w-full text-left">
        <thead>
          <tr><th>Produto</th><th>Valor</th><th>Método</th><th>Status</th><th>Ações</th></tr>
        </thead>
        <tbody>
          {orders?.map((o: any) => (
            <tr key={o.id} className="border-t border-border">
              <td>{o.products?.title}</td>
              <td>${o.amount}</td>
              <td>{o.payment_method}</td>
              <td>{o.status}</td>
              <td>
                {o.status === 'pending' && (o.payment_method === 'pix' || o.payment_method === 'transfer') && (
                  <form action={approveOrder}>
                    <input type="hidden" name="id" value={o.id} />
                    <Button type="submit" size="sm">Aprovar pagamento</Button>
                  </form>
                )}
                {o.status === 'paid' && o.download_token && (
                  <a href={`/api/download?token=${o.download_token}`} className="text-primary underline">Download</a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}