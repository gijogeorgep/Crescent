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

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#F59E0B]/20 bg-gradient-to-r from-[#FFF9EE]/90 via-[#EEF5FE]/90 to-[#E2EEFC]/90 shadow-sm shadow-[#0B1F3A]/5 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-r from-[#FFF9EE]/95 via-[#F4F7FC]/92 to-[#E4EFFD]/92 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[78px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <CrescentLogo variant="dark" />

          {/* Centered Frosted Glass Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="glass-subtle hidden items-center gap-1 rounded-full border-[#F59E0B]/25 bg-white/65 p-1.5 shadow-xs lg:flex"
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
                      ? 'bg-white text-[#062451] shadow-xs ring-1 ring-[#F59E0B]/45'
                      : 'text-[#334863] hover:bg-[#FFF9EE]/80 hover:text-[#062451]'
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
            className="glass-panel relative inline-flex h-10 w-10 items-center justify-center rounded-full border-[#F59E0B]/30 text-[#062451] transition-transform duration-200 active:scale-95 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu
              className={`absolute h-5 w-5 transition-all duration-300 ${
                mobileOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
              }`}
            />
            <X
              className={`absolute h-5 w-5 transition-all duration-300 ${
                mobileOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Floating Elastic Pills Overlay */}
      <div
        aria-hidden={!mobileOpen}
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 flex flex-col items-end justify-start bg-[#0B1F3A]/20 px-5 pt-[98px] backdrop-blur-md transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          onClick={(e) => e.stopPropagation()}
          className="flex w-full max-w-[270px] flex-col items-end gap-3"
        >
          {NAV_LINKS.map((link, index) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => {
                  setActiveHref(link.href)
                  setMobileOpen(false)
                }}
                style={{
                  transitionDelay: mobileOpen ? `${index * 55}ms` : '0ms',
                  transitionTimingFunction: mobileOpen
                    ? 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                    : 'cubic-bezier(0.4, 0, 1, 1)',
                }}
                className={`flex w-full items-center justify-between rounded-full border px-5 py-3.5 text-[15px] font-semibold shadow-lg shadow-[#0B1F3A]/10 backdrop-blur-xl transition-all duration-400 ${
                  mobileOpen
                    ? 'translate-x-0 scale-100 opacity-100'
                    : 'translate-x-12 scale-95 opacity-0'
                } ${
                  isActive
                    ? 'border-[#F59E0B]/60 bg-gradient-to-r from-[#FFF9EE] to-white text-[#062451]'
                    : 'border-[#F59E0B]/20 bg-white/90 text-[#062451] hover:border-[#F59E0B]/45 hover:bg-[#FFF9EE]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${
                    isActive ? 'bg-[#F59E0B]' : 'bg-[#062451]/25'
                  }`}
                />
              </a>
            )
          })}

          <a
            href="#contact"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => setMobileOpen(false)}
            style={{
              transitionDelay: mobileOpen ? `${NAV_LINKS.length * 55}ms` : '0ms',
              transitionTimingFunction: mobileOpen
                ? 'cubic-bezier(0.34, 1.56, 0.64, 1)'
                : 'cubic-bezier(0.4, 0, 1, 1)',
            }}
            className={`logo-gradient-btn mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-semibold transition-all duration-400 ${
              mobileOpen
                ? 'translate-x-0 scale-100 opacity-100'
                : 'translate-x-12 scale-95 opacity-0'
            }`}
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </>
  )
}
