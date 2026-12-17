import { Header } from '../../components/Header/Header'
import { Hero } from '../../components/Hero/Hero'
import { Features } from '../../components/Features/Features'
import { Services } from '../../components/Services/Services'
import { About } from '../../components/About/About'
import { Projects } from '../../components/Projects/Projects'
import { ContactBanner } from '../../components/ContactBanner/ContactBanner'
import { Footer } from '../../components/Footer/Footer'
import { FloatingWhatsApp } from '../../components/FloatingWhatsApp/FloatingWhatsApp'

export function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Services />
        <About />
        <Projects />
        <ContactBanner />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
