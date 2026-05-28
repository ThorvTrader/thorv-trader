"use client"
import { useEffect, useState } from "react"
import Link from "next/link"

interface Article {
  title: string
  url: string
  urlToImage: string
  publishedAt: string
  source: { name: string }
}

export function NewsFeed({ full = false }: { full?: boolean }) {
  const [articles, setArticles] = useState<Article[]>([])

  useEffect(() => {
    fetch("/api/news")
      .then(res => res.json())
      .then(data => setArticles(data?.slice(0, full ? 20 : 5) || []))
  }, [full])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {articles.map((a, i) => (
        <Link key={i} href={a.url} target="_blank" className="bg-card rounded-lg p-4 hover:border-primary border border-transparent transition">
          {a.urlToImage && <img src={a.urlToImage} alt="" className="w-full h-32 object-cover rounded mb-2" />}
          <h3 className="font-semibold line-clamp-2">{a.title}</h3>
          <p className="text-xs text-muted-foreground mt-2">{a.source.name} • {new Date(a.publishedAt).toLocaleString()}</p>
        </Link>
      ))}
    </div>
  )
}