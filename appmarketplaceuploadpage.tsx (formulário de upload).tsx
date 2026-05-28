"use client"
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function UploadPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  if (!session) return <p className="text-center mt-10">Faça login para vender.</p>

  const handleUpload = async () => {
    if (!file || !title || !price) return alert('Preencha todos os campos.')
    setLoading(true)
    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}.${fileExt}`
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('products')
      .upload(fileName, file)
    if (uploadError) {
      setLoading(false)
      return alert('Erro ao enviar arquivo.')
    }
    const fileUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/products/${fileName}`
    const { error } = await supabase.from('products').insert({
      user_id: session.user.id,
      title,
      description,
      price: parseFloat(price),
      file_url: fileUrl,
    })
    setLoading(false)
    if (error) return alert('Erro ao salvar produto.')
    router.push('/marketplace')
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Publicar Produto</h1>
      <input className="w-full p-2 mb-2 bg-card border border-border rounded" placeholder="Título" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="w-full p-2 mb-2 bg-card border border-border rounded" placeholder="Descrição" value={description} onChange={e => setDescription(e.target.value)} />
      <input className="w-full p-2 mb-2 bg-card border border-border rounded" placeholder="Preço (USD)" type="number" value={price} onChange={e => setPrice(e.target.value)} />
      <input type="file" accept=".ex5,.mq5,.zip" className="mb-4" onChange={e => setFile(e.target.files?.[0] || null)} />
      <button onClick={handleUpload} disabled={loading} className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90">
        {loading ? 'Enviando...' : 'Publicar'}
      </button>
    </div>
  )
}