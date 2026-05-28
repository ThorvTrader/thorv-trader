import { NextResponse } from 'next/server'

export async function GET() {
  const res = await fetch(`https://newsapi.org/v2/top-headlines?category=business&language=en&apiKey=${process.env.NEWSAPI_KEY}`)
  const data = await res.json()
  return NextResponse.json(data.articles)
}