import { ArrowUpRight, ArrowUp } from 'lucide-react'
import CrescentLogo from './CrescentLogo'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-white/80 bg-white/70 text-[#0B1F3A] backdrop-blur-xl">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <CrescentLogo variant="dark" />
            <p className="mt-4 max-w-[280px] text-[12.5px] leading-[1.7] text-[#546478]">
              Helping students in Mavoor learn better, build strong fundamentals, and move forward
              with clarity and confidence.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold tracking-wide text-[#0B1F3A]">Explore Crescent</h3>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-[#546478]">
              <li>
                <a href="#about" className="transition-colors hover:text-[#1F5A96]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#courses" className="transition-colors hover:text-[#1F5A96]">
                  Courses
                </a>
              </li>
              <li>
                <a href="#why-us" className="transition-colors hover:text-[#1F5A96]">
                  Why Choose Us
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold tracking-wide text-[#0B1F3A]">
              Your Learning Journey
            </h3>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-[#546478]">
              <li>
                <a href="#courses" className="transition-colors hover:text-[#1F5A96]">
                  Find Your Class
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#1F5A96]">
                  Learning Environment
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#1F5A96]">
                  Admissions Enquiry
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold tracking-wide text-[#0B1F3A]">Get in Touch</h3>
            <p className="mt-4 text-[12.5px] leading-relaxed text-[#546478]">
              2nd Floor, Gwalior Rayons Building, Main Road, Opposite UCO Bank, Mavoor, Kozhikode
              – 673661
            </p>
            <a
              href="#contact"
              className="logo-gradient-btn mt-4 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[12px] font-semibold transition-all hover:-translate-y-0.5"
            >
              Book a Visit
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#DCE7F5] pt-6 text-[11.5px] text-[#5E6E82] sm:flex-row sm:items-center">
          <p>© 2026 Crescent Study Centre, Mavoor. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#contact" className="transition-colors hover:text-[#1F5A96]">
              Privacy Policy
            </a>
            <a href="#contact" className="transition-colors hover:text-[#1F5A96]">
              Terms of Service
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 font-medium text-[#1F5A96] transition-colors hover:text-[#0B1F3A]"
            >
              Back to top
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
