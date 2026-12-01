import { Droplets, Scissors, Sparkles, Store } from 'lucide-react'
import { SLOGAN } from '../lib/contact'

const features = [
  {
    icon: Droplets,
    title: '100% Algodão · Alta Absorção',
    text: 'Trama encorpada que absorve de verdade e seca sem soltar fiapos na louça.',
  },
  {
    icon: Sparkles,
    title: 'Alvejamento Puro & Cores Firmes',
    text: 'Branco impecável e xadrez azul resistente às lavagens frequentes.',
  },
  {
    icon: Scissors,
    title: 'Acabamento Reforçado',
    text: 'Bainhas costuradas com precisão para uso doméstico ou profissional.',
  },
  {
    icon: Store,
    title: 'Venda Direta & Atacado',
    text: 'Condições especiais por código e tamanho para comércios e revendedores.',
  },
]

export function Features() {
  return (
    <section id="diferenciais" className="relative pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-emerald">Diferenciais</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Por que escolher a Noroeste Sacaria</h2>
          <div className="gold-rule mx-auto mt-6 w-40" />
          <p className="mt-6 text-ink/70">
            Somos fabricantes de panos de prato e limpeza. Do fio à embalagem, cada peça passa pelo nosso cuidado —
            porque acreditamos em <em className="font-serif text-lg text-royal">“{SLOGAN}”</em>.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group rounded-2xl border border-gold/40 bg-white/80 p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-emerald/40 hover:shadow-xl hover:shadow-navy/5"
            >
              <span className="bg-plaid inline-flex h-12 w-12 items-center justify-center rounded-full text-white ring-2 ring-gold/40 transition group-hover:ring-gold">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-serif text-2xl leading-tight font-semibold text-navy">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{text}</p>
            </article>
          ))}
        </div>
      </div>

    </section>
  )
}
