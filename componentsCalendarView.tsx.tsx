"use client"
import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"

interface Event {
  date: string
  time: string
  currency: string
  impact: string
  event: string
  actual: string
  forecast: string
  previous: string
}

export function CalendarView() {
  const [events, setEvents] = useState<Event[]>([])
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/calendar")
      const data = await res.json()
      // Ajuste conforme estrutura da API jblanked (esperamos array de eventos)
      setEvents(data.events || data)
    }
    fetchData()
    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [])

  const impactColor = (impact: string) => {
    switch (impact?.toLowerCase()) {
      case "high": return "bg-red-600"
      case "medium": return "bg-yellow-500"
      case "low": return "bg-green-500"
      default: return "bg-gray-500"
    }
  }

  const filtered = events.filter(e => {
    if (filter !== "all" && e.impact?.toLowerCase() !== filter) return false
    if (search && !e.event.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div>
      <div className="flex flex-wrap gap-4 mb-4">
        <input
          type="text"
          placeholder="Buscar evento..."
          className="bg-card border border-border rounded px-3 py-2 text-sm"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="bg-card border border-border rounded px-3 py-2 text-sm"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="all">Todos os impactos</option>
          <option value="high">Alto</option>
          <option value="medium">Médio</option>
          <option value="low">Baixo</option>
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-muted-foreground">
              <th className="p-2 text-left">Data</th>
              <th className="p-2 text-left">Moeda</th>
              <th className="p-2 text-center">Impacto</th>
              <th className="p-2 text-left">Evento</th>
              <th className="p-2 text-right">Atual</th>
              <th className="p-2 text-right">Previsão</th>
              <th className="p-2 text-right">Anterior</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((e, i) => (
              <tr key={i} className="border-t border-border hover:bg-card/50">
                <td className="p-2">{e.date} {e.time}</td>
                <td className="p-2 font-semibold">{e.currency}</td>
                <td className="p-2 text-center"><Badge className={impactColor(e.impact)}>{e.impact}</Badge></td>
                <td className="p-2">{e.event}</td>
                <td className="p-2 text-right">{e.actual || '-'}</td>
                <td className="p-2 text-right">{e.forecast || '-'}</td>
                <td className="p-2 text-right">{e.previous || '-'}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="p-4 text-center text-muted-foreground">Nenhum evento encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}