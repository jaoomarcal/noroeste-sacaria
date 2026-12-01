import { formatPrice, formatSize, productLines, products, type Product } from '../data/products'
import { whatsappUrl } from '../lib/contact'
import { WhatsAppIcon } from './WhatsAppIcon'

const sizeOrder: Record<Product['size'], number> = { Médio: 0, Grande: 1, Big: 2 }

const rows = [...products].sort(
  (a, b) => sizeOrder[a.size] - sizeOrder[b.size] || a.line.localeCompare(b.line),
)
const hasPrices = products.some((p) => p.price !== undefined)

export const quoteMessage = (p: Product) =>
  `Olá, Noroeste Sacaria! Gostaria de solicitar um orçamento do pano *${p.name}* (Cód. ${p.code}) — medida ${formatSize(p)}.`

export function Catalog() {
  return (
    <section id="catalogo" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <p className="eyebrow text-emerald">Catálogo</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Nossos Panos</h2>
          <div className="gold-rule mt-6 w-40" />
          <p className="mt-6 max-w-xl text-ink/70">
            Seis modelos oficiais em duas linhas, para varejo e atacado. Escolha o código e a medida, e fale direto com a
            fábrica.
          </p>
        </div>

        {/* Celular: lista */}
        <ul className="mt-10 divide-y divide-navy/5 overflow-hidden rounded-2xl border border-navy/10 bg-white/85 shadow-sm backdrop-blur sm:hidden">
          {rows.map((p) => (
            <li key={p.code} className="flex items-center gap-3 px-4 py-3.5">
              <span className="bg-plaid-soft w-14 shrink-0 rounded-md py-1 text-center text-xs font-bold tracking-wider text-white">
                {p.code}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-navy">{p.name}</p>
                <p className="text-xs text-ink/60 tabular-nums">
                  {formatSize(p)}
                  {p.price !== undefined && <> · {formatPrice(p.price)}</>}
                </p>
              </div>
              <a
                href={whatsappUrl(quoteMessage(p))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Pedir ${p.name} pelo WhatsApp`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald/30 px-3 py-1.5 text-xs font-semibold text-emerald"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" /> Pedir
              </a>
            </li>
          ))}
        </ul>

        {/* Tablet/desktop: tabela */}
        <div className="mt-12 hidden overflow-x-auto rounded-2xl border border-navy/10 bg-white/85 shadow-sm backdrop-blur sm:block">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-plaid text-xs tracking-wider text-white/90 uppercase">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Código</th>
                <th scope="col" className="px-5 py-4 font-semibold">Modelo</th>
                <th scope="col" className="px-5 py-4 font-semibold">Linha</th>
                <th scope="col" className="px-5 py-4 font-semibold">Medida</th>
                {hasPrices && <th scope="col" className="px-5 py-4 font-semibold">Preço</th>}
                <th scope="col" className="px-5 py-4 text-right font-semibold">Pedido</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              {rows.map((p) => (
                <tr key={p.code} className="transition-colors hover:bg-white">
                  <td className="px-5 py-4">
                    <span className="bg-plaid-soft rounded-md px-2.5 py-1 text-xs font-bold tracking-wider text-white">{p.code}</span>
                  </td>
                  <td className="px-5 py-4 font-medium text-navy">{p.name}</td>
                  <td className="px-5 py-4 text-ink/70">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ring-1 ring-navy/20 ${p.line === 'xadrez' ? 'bg-royal' : 'bg-white'}`}
                      />
                      {productLines[p.line].short}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-medium text-ink tabular-nums">{formatSize(p)}</td>
                  {hasPrices && (
                    <td className="px-5 py-4 tabular-nums">{p.price !== undefined ? formatPrice(p.price) : '—'}</td>
                  )}
                  <td className="px-5 py-4 text-right">
                    <a
                      href={whatsappUrl(quoteMessage(p))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald/30 px-3.5 py-1.5 text-xs font-semibold text-emerald transition hover:bg-emerald hover:text-white"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" /> Pedir
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-center text-sm text-ink/60">Informe o código ao fazer seu pedido.</p>
      </div>
    </section>
  )
}
