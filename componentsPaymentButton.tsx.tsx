"use client"
import { useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

export function PaymentButton({ product }: any) {
  const { data: session } = useSession()
  const router = useRouter()
  const [method, setMethod] = useState<string>("stripe")
  const [loading, setLoading] = useState(false)

  const handleBuy = async () => {
    if (!session) return router.push("/login")
    setLoading(true)
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id, paymentMethod: method }),
    })
    const data = await res.json()
    setLoading(false)
    if (data.redirect) {
      window.location.href = data.redirect
    } else if (data.orderId) {
      alert("Pedido criado! Siga as instruções de pagamento via PIX/Transferência e aguarde aprovação.")
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        {["stripe", "paypal", "pix", "transfer"].map(m => (
          <label key={m} className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="method" value={m} checked={method === m} onChange={() => setMethod(m)} />
            {m.toUpperCase()}
          </label>
        ))}
      </div>
      <button
        onClick={handleBuy}
        disabled={loading}
        className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50"
      >
        {loading ? "Processando..." : `Comprar com ${method.toUpperCase()}`}
      </button>
      {(method === "pix" || method === "transfer") && (
        <div className="text-sm text-muted-foreground">
          <p>Após clicar, você receberá as instruções para pagamento. O download será liberado após confirmação manual.</p>
        </div>
      )}
    </div>
  )
}