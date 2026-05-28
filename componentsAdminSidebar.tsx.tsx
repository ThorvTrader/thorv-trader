import Link from "next/link"

export function AdminSidebar() {
  return (
    <aside className="w-48 min-h-screen border-r border-border p-4 space-y-2">
      <h2 className="text-lg font-bold mb-4">Admin</h2>
      <Link href="/admin" className="block hover:text-primary">Dashboard</Link>
      <Link href="/admin/products" className="block hover:text-primary">Produtos</Link>
      <Link href="/admin/orders" className="block hover:text-primary">Pedidos</Link>
      <Link href="/admin/affiliates" className="block hover:text-primary">Afiliados</Link>
    </aside>
  )
}