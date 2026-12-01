import { DEFAULT_MESSAGE, whatsappUrl } from '../lib/contact'
import { WhatsAppIcon } from './WhatsAppIcon'

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale com a Noroeste Sacaria pelo WhatsApp"
      className="group fixed right-4 bottom-4 z-50 flex items-center sm:right-7 sm:bottom-7"
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-navy opacity-0 shadow-lg ring-1 ring-navy/10 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Fale com a Noroeste Sacaria
      </span>
      <span className="relative flex h-12 w-12 items-center sm:h-14 sm:w-14 justify-center rounded-full bg-emerald text-white shadow-xl shadow-emerald/30 ring-2 ring-white transition group-hover:scale-105 group-hover:bg-emerald-light">
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald/30 [animation-duration:2.5s]" />
        <WhatsAppIcon className="relative h-6 w-6 sm:h-7 sm:w-7" />
      </span>
    </a>
  )
}
