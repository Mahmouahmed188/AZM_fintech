import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import TargetSectors from '@/components/TargetSectors'
import Services from '@/components/Services'
import Projects from '@/components/Projects'
import Partners from '@/components/Partners'
import CallToAction from '@/components/CallToAction'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <div className="min-h-screen">
        <About />
        <TargetSectors />
        <Services />
        <Projects />
        <Partners />
        <CallToAction />
        <Footer />
      </div>
    </main>
  )
}