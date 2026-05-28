import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const res = await fetch(process.env.JBLANKED_CALENDAR_URL!)
    const data = await res.json()
    return NextResponse.json(data)
  } catch (error) {
    // fallback: Finnhub economic calendar (simplified)
    const finnRes = await fetch(`https://finnhub.io/api/v1/calendar/economic?token=${process.env.FINNHUB_API_KEY}`)
    const finnData = await finnRes.json()
    return NextResponse.json(finnData)
  }
}