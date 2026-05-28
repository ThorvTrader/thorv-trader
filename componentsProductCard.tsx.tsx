import Link from "next/link"

export function ProductCard({ product }: any) {
  return (
    <Link href={`/marketplace/product/${product.id}`} className="bg-card border border-border rounded-lg p-4 hover:border-primary transition">
      <h3 className="font-semibold text-lg">{product.title}</h3>
      <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{product.description}</p>
      <p className="text-primary font-bold mt-2">${product.price}</p>
    </Link>
  )
}