import { useState, useEffect } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import CrescentLogo from './CrescentLogo'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C8DFF8]/70 bg-[#E6F1FE]/85 shadow-sm shadow-[#0B1F3A]/5 backdrop-blur-xl'
          : 'border-b border-transparent bg-gradient-to-r from-[#EEF6FF]/90 via-[#E6F1FE]/90 to-[#DCEBFD]/90 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <CrescentLogo variant="dark" />

        {/* Centered Frosted Glass Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="glass-subtle hidden items-center gap-1 rounded-full p-1.5 shadow-xs lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-[#1F5A96] shadow-xs'
                    : 'text-[#334863] hover:bg-white/60 hover:text-[#0B1F3A]'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            className="logo-gradient-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all hover:-translate-y-0.5"
          >
            Enquire Now
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0B1F3A] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#C8DFF8]/70 bg-[#EAF3FF]/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href)
                    setMobileOpen(false)
                  }}
                  className={`rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-white text-[#1F5A96] shadow-xs'
                      : 'text-[#2A3B50] hover:bg-white/70 hover:text-[#0B1F3A]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="logo-gradient-btn mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-3 text-[13.5px] font-semibold"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  )
}
