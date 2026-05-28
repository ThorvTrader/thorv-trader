import Link from "next/link"

export function BrokerCard({ name, description, link }: { name: string; description: string; link: string }) {
  return (
    <Link href={link} target="_blank" className="block bg-card border border-border rounded-lg p-6 hover:border-primary transition">
      <h3 className="text-xl font-bold">{name}</h3>
      <p className="text-muted-foreground mt-2">{description}</p>
      <span className="text-primary text-sm mt-4 inline-block">Abrir conta →</span>
    </Link>
  )
}