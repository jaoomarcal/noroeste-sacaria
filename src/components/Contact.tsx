import { useState, type FormEvent } from 'react'
import { MapPin, Send, Truck } from 'lucide-react'
import { formatSize, products } from '../data/products'
import { DEFAULT_MESSAGE, SLOGAN, WHATSAPP_DISPLAY, whatsappUrl } from '../lib/contact'
import { WhatsAppIcon } from './WhatsAppIcon'

const inputClass =
  'mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-gold focus:bg-white/15 focus:ring-2 focus:ring-gold/30'

export function Contact() {
  const [name, setName] = useState('')
  const [code, setCode] = useState(products[0].code)
  const [qty, setQty] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const p = products.find((x) => x.code === code)!
    const msg = [
      'Olá, Noroeste Sacaria! Gostaria de uma cotação:',
      '',
      `*Nome:* ${name.trim()}`,
      `*Modelo:* ${p.name} (Cód. ${p.code}) — ${formatSize(p)}`,
      `*Quantidade estimada:* ${qty.trim()}`,
    ].join('\n')
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer')
  }

  return (
    <footer id="contato" className="wave-top relative isolate overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/media/textura-xadrez.jpg')" }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[rgba(16,42,84,0.88)]" />

      <div className="mx-auto grid max-w-7xl gap-14 px-4 pt-32 pb-16 sm:px-6 sm:pt-40 lg:grid-cols-2 lg:gap-20">
        <div>
          <img
            src="/media/logo.png"
            alt="Noroeste Sacaria — Qualidade que tece confiança"
            className="w-64 drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:w-80"
            loading="lazy"
          />
          <p className="eyebrow mt-10 text-gold">Contato</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Vamos fechar seu pedido?</h2>
          <p className="mt-5 max-w-md leading-relaxed text-white/75">
            Atendimento direto de fábrica para varejo, atacado e revenda. Fale com a gente e receba sua cotação em
            minutos.
          </p>

          <a
            href={whatsappUrl(DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-4 rounded-2xl bg-white/5 p-4 pr-6 ring-1 ring-white/15 transition hover:bg-white/10"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald text-white transition group-hover:bg-emerald-light">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-xs tracking-wider text-white/60 uppercase">WhatsApp</span>
              <span className="block text-xl font-semibold tracking-wide">{WHATSAPP_DISPLAY}</span>
            </span>
          </a>

          <ul className="mt-8 space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-3">
              <Truck className="h-4 w-4 text-gold" /> Envio para todo o Brasil
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-gold" /> Fábrica no Noroeste Paulista
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          className="self-start rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/15 backdrop-blur-md sm:p-9"
        >
          <h3 className="font-serif text-3xl font-semibold">Cotação rápida</h3>
          <p className="mt-2 text-sm text-white/65">Preencha e enviaremos seu pedido pronto para o WhatsApp.</p>
          <div className="gold-rule mt-5 bg-gradient-to-r from-gold to-transparent" />

          <div className="mt-6 space-y-5">
            <label className="block text-sm font-medium text-white/85">
              Nome
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome ou empresa"
                autoComplete="name"
                className={inputClass}
              />
            </label>

            <label className="block text-sm font-medium text-white/85">
              Modelo desejado
              <select value={code} onChange={(e) => setCode(e.target.value)} className={`${inputClass} appearance-none`}>
                {products.map((p) => (
                  <option key={p.code} value={p.code} className="text-ink">
                    {p.code} — {p.name} ({formatSize(p)})
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-medium text-white/85">
              Quantidade estimada
              <input
                required
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                placeholder="Ex.: 50 unidades, 10 dúzias…"
                className={inputClass}
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald px-6 py-4 text-sm font-semibold sm:text-base text-white shadow-lg shadow-black/20 transition hover:bg-emerald-light"
          >
            <Send className="h-4 w-4" />
            Enviar pedido pelo WhatsApp
          </button>
        </form>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 pt-6 pb-24 text-center text-xs sm:pb-6 sm:text-left text-white/50 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Noroeste Sacaria. Todos os direitos reservados.</p>
          <p className="font-serif text-sm text-gold/80 italic">{SLOGAN}</p>
        </div>
      </div>
    </footer>
  )
}
