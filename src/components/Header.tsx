import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { DEFAULT_MESSAGE, SLOGAN, whatsappUrl } from '../lib/contact'
import { WhatsAppIcon } from './WhatsAppIcon'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#sobre', label: 'Sobre Nós' },
  { href: '#contato', label: 'Contato' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-plaid text-white/90">
        <p className="mx-auto max-w-7xl truncate px-4 py-2 text-center text-[11px] tracking-wide sm:text-xs">
          <span className="sm:hidden">Direto de fábrica</span>
          <span className="hidden sm:inline">Atendimento direto de fábrica</span>
          <span className="mx-2 text-gold">•</span>
          Envio para todo o Brasil
          <span className="mx-2 hidden text-gold sm:inline">•</span>
          <span className="hidden sm:inline">{SLOGAN}</span>
        </p>
      </div>

      <nav
        className={`border-b bg-white/90 backdrop-blur-md transition-shadow ${
          scrolled ? 'border-navy/10 shadow-[0_6px_24px_-12px_rgb(16_42_84/0.25)]' : 'border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
          <a href="#inicio" className="flex shrink-0 items-center" aria-label="Noroeste Sacaria — início">
            <img src="/media/logo.png" alt="Noroeste Sacaria" className="h-12 w-auto" width={923} height={624} />
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group relative text-sm font-medium text-navy/70 transition-colors hover:text-navy">
                  {l.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl(DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-emerald px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-light sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-mist md:hidden"
              aria-expanded={open}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-navy/10 bg-white md:hidden">
            <ul className="mx-auto max-w-7xl px-4 py-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 font-medium text-navy hover:bg-mist"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={whatsappUrl(DEFAULT_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-emerald px-5 py-3 font-semibold text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Falar no WhatsApp
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
