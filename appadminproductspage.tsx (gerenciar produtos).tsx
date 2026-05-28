import { supabaseAdmin } from '@/lib/supabase-admin'
import { Button } from '@/components/ui/button'

export default async function AdminProducts() {
  const { data: products } = await supabaseAdmin.from('products').select('*').order('created_at', { ascending: false })

  const handleDelete = async (formData: FormData) => {
    'use server'
    const id = formData.get('id') as string
    await supabaseAdmin.from('products').delete().eq('id', id)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Gerenciar Produtos</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr>
              <th>Título</th><th>Preço</th><th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((p: any) => (
              <tr key={p.id} className="border-t border-border">
                <td>{p.title}</td>
                <td>${p.price}</td>
                <td>
                  <form action={handleDelete}>
                    <input type="hidden" name="id" value={p.id} />
                    <Button variant="destructive" size="sm" type="submit">Remover</Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}