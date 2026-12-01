import { useEffect } from 'react'
import { About } from './components/About'
import { Catalog } from './components/Catalog'
import { Contact } from './components/Contact'
import { Features } from './components/Features'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { WhatsAppFloat } from './components/WhatsAppFloat'

export default function App() {
  // Links diretos (ex.: site.com/#catalogo): rola até a seção depois que o React renderiza
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    // espera as fontes para que o layout não mude depois da rolagem
    document.fonts.ready.then(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior }),
    )
  }, [])

  return (
    <>
      <div aria-hidden="true" className="cloth-backdrop" />
      <Header />
      <main>
        <Hero />
        <Features />
        <Catalog />
        <About />
      </main>
      <Contact />
      <WhatsAppFloat />
    </>
  )
}
