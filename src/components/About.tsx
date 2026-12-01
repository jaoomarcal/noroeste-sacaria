import { Factory, HeartHandshake, Truck } from 'lucide-react'
import { SLOGAN } from '../lib/contact'

const story = [
  {
    icon: Factory,
    text: (
      <>
        A <strong className="font-semibold text-navy">Noroeste Sacaria</strong> nasceu da tradição têxtil do interior
        paulista: fabricamos panos de prato e de limpeza com algodão selecionado, em xadrez azul e branco alvejado.
      </>
    ),
  },
  {
    icon: HeartHandshake,
    text: (
      <>
        Acompanhamos cada etapa — da trama ao acabamento das bainhas — para entregar um pano que absorve bem, não solta
        fiapos e aguenta a rotina de casas, restaurantes e comércios.
      </>
    ),
  },
  {
    icon: Truck,
    text: (
      <>
        Vendemos direto da fábrica, no varejo e no atacado, com envio para todo o Brasil. Nosso compromisso cabe em
        uma frase: <em className="font-serif text-lg text-royal">{SLOGAN}.</em>
      </>
    ),
  },
]

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden pt-12 pb-24 sm:pt-16 sm:pb-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <p className="eyebrow text-emerald">Sobre nós</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">
            Feito com tradição,
            <span className="block text-royal italic">entregue com confiança.</span>
          </h2>
          <div className="gold-rule mt-6 w-40 bg-gradient-to-r from-gold via-gold to-transparent" />

          <div className="mt-10 space-y-4">
            {story.map(({ icon: Icon, text }, i) => (
              <div
                key={i}
                className={`flex gap-4 rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-navy/5 backdrop-blur-sm sm:p-6 ${i === 1 ? 'lg:ml-10' : ''}`}
              >
                <span className="bg-plaid flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white ring-2 ring-gold/40">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
                <p className="leading-relaxed text-ink/75">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Composição visual */}
        <div className="relative mx-auto w-full max-w-xl pb-16 lg:pb-0">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-navy/15">
            <img
              src="/media/lifestyle-mix.jpg"
              alt="Pilhas de panos de prato xadrez azul e branco alvejado"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -left-1 w-[52%] overflow-hidden rounded-3xl border-[6px] border-white shadow-xl shadow-navy/20 sm:-left-10 lg:-bottom-16">
            <img
              src="/media/lifestyle-xadrez.jpg"
              alt="Panos xadrez azul dobrados sobre a bancada"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -top-8 -right-1 flex h-28 w-28 items-center justify-center rounded-full bg-white p-4 shadow-xl ring-1 ring-gold/50 sm:-right-8 sm:h-40 sm:w-40">
            <img src="/media/logo.png" alt="Emblema Noroeste Sacaria" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
