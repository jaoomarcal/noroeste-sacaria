import { useEffect, useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { DEFAULT_MESSAGE, WHATSAPP_DISPLAY, whatsappUrl } from '../lib/contact'
import { WhatsAppIcon } from './WhatsAppIcon'

/**
 * Garante o autoplay no celular:
 * - o React não escreve o atributo `muted` no DOM, e o iOS exige o atributo para autoplay;
 * - em modo economia de bateria/dados o navegador recusa play() — tentamos de novo
 *   no primeiro toque/rolagem do usuário.
 */
function useMobileAutoplay() {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    video.muted = true
    video.defaultMuted = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')

    const events = ['touchstart', 'pointerdown', 'scroll', 'keydown'] as const
    const removeListeners = () => events.forEach((e) => window.removeEventListener(e, resume))
    function resume() {
      video!.play().then(removeListeners, () => {})
    }

    video.play().catch(() => {
      events.forEach((e) => window.addEventListener(e, resume, { passive: true }))
    })
    return removeListeners
  }, [])

  return ref
}

export function Hero() {
  const videoRef = useMobileAutoplay()

  return (
    <section id="inicio" className="wave-bottom relative isolate overflow-hidden bg-offwhite">
      <div className="absolute inset-0 -z-10">
        <video
          ref={videoRef}
          className="hero-video pointer-events-none h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          poster="/media/textura-xadrez.jpg"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/media/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Overlay claro: preserva a luminosidade da cena e garante contraste para o texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-white/30" />
      </div>

      <div className="mx-auto flex min-h-[calc(100svh-104px)] max-w-7xl items-center px-4 pt-12 pb-28 sm:pt-16 sm:pb-32 sm:px-6 lg:pb-40">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow text-navy">Noroeste Sacaria</span>
            <span className="h-px w-10 bg-gold" />
          </div>

          <h1 className="mt-6 font-serif text-[2.2rem] leading-[1.08] min-[400px]:text-[2.5rem] font-semibold text-navy sm:text-6xl lg:text-7xl">
            Tradição em cada fio.
            <span className="mt-2 block font-medium text-royal italic">Resistência e absorção para o seu dia a dia.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Panos de prato e limpeza em xadrez azul e branco alvejado, fabricados em 100% algodão para durar lavagem
            após lavagem. Direto da fábrica para sua casa, seu comércio ou sua revenda.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#catalogo"
              className="inline-flex items-center justify-center gap-2 bg-plaid rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy/25 ring-1 ring-gold/40 transition hover:ring-gold"
            >
              Explorar Catálogo
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl(DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/20 bg-white/80 px-7 py-3.5 text-sm font-semibold text-navy backdrop-blur transition hover:border-emerald hover:text-emerald"
            >
              <WhatsAppIcon className="h-4 w-4 text-emerald" />
              Falar no WhatsApp
              <span className="hidden font-normal text-ink/50 sm:inline">· {WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  )
}
