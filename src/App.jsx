import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import PoweredBySynapse from './components/PoweredBySynapse'
import Programs from './components/Programs'
import WhyChooseUs from './components/WhyChooseUs'
import FacultyBanner from './components/FacultyBanner'
import Gallery from './components/Gallery'
import StudentReviews from './components/StudentReviews'
import CtaBanner from './components/CtaBanner'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  useEffect(() => {
    const handleAnchorClick = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const target = document.getElementById(hash.slice(1))
      if (!target) return

      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })

      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }
    }

    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-b from-[#F5F9FF] via-[#EEF5FE] to-[#F6FAFF] text-[#0B1F3A]">
      {/* Soft ambient sky-blue mesh glows for frosted glass depth */}
      <div
        className="pointer-events-none fixed -left-40 top-16 h-[520px] w-[520px] rounded-full opacity-45 blur-3xl"
        style={{ background: 'radial-gradient(circle, #CBE2FF 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none fixed -right-40 top-[35%] h-[560px] w-[560px] rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D4EAFF 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none fixed bottom-0 left-1/3 h-[460px] w-[460px] rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #DCEEFF 0%, transparent 70%)' }}
      />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <PoweredBySynapse />
          <Programs />
          <WhyChooseUs />
          <FacultyBanner />
          <Gallery />
          <StudentReviews />
          <CtaBanner />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </div>
  )
}
