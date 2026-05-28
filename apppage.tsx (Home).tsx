import { NewsFeed } from '@/components/NewsFeed'
import { BrokerCard } from '@/components/BrokerCard'

export default function Home() {
  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-4xl font-bold text-primary mb-4">THORV TRADER</h1>
        <p className="text-muted-foreground text-lg">
          Calendário econômico, notícias e marketplace de ferramentas para MT5.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">📰 Últimas Notícias</h2>
        <NewsFeed />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">🏦 Corretoras Afiliadas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BrokerCard
            name="Equiti"
            description="Corretora regulada, spreads competitivos."
            link="https://portal.my-equiti.com/sc/register/?clickid=1441564&affid=C02478945"
          />
          <BrokerCard
            name="Exness"
            description="Execução rápida e suporte premium."
            link="https://one.exnessonelink.com/intl/pt/a/pgd2juqvev"
          />
        </div>
      </section>
    </div>
  )
}