"use client"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"

export function Navbar() {
  const { data: session } = useSession()
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto flex justify-between items-center h-16 px-4">
        <Link href="/" className="text-xl font-bold text-primary">THORV TRADER</Link>
        <nav className="flex gap-4 items-center">
          <Link href="/calendar" className="hover:text-primary">Calendário</Link>
          <Link href="/news" className="hover:text-primary">Notícias</Link>
          <Link href="/marketplace" className="hover:text-primary">Marketplace</Link>
          {session ? (
            <>
              <Link href="/admin" className="text-sm bg-primary/20 px-3 py-1 rounded">Admin</Link>
              <button onClick={() => signOut()} className="text-sm text-muted-foreground hover:text-white">Sair</button>
            </>
          ) : (
            <Link href="/login" className="text-sm">Entrar</Link>
          )}
        </nav>
      </div>
    </header>
  )
}