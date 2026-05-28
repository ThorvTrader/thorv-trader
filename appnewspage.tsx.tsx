import { NewsFeed } from '@/components/NewsFeed'

export default function NewsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">📰 Notícias do Mercado</h1>
      <NewsFeed full />
    </div>
  )
}