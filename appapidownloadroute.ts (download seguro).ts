import { supabaseAdmin } from '@/lib/supabase-admin'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const token = searchParams.get('token')
  if (!token) return new Response('Token ausente', { status: 400 })
  const { data: order } = await supabaseAdmin.from('orders').select('*, products(file_url)').eq('download_token', token).single()
  if (!order || order.status !== 'paid') return new Response('Acesso inválido', { status: 403 })
  return NextResponse.redirect(order.products.file_url)
}