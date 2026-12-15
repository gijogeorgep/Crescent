import { ArrowUpRight, GraduationCap } from 'lucide-react'
import Reveal from './Reveal'

export default function FacultyBanner() {
  return (
    <section id="faculty" className="py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="glass-panel grid items-center gap-8 rounded-[24px] p-8 md:grid-cols-12 md:gap-12 md:p-10">
          <div className="md:col-span-5">
            <span className="eyebrow text-[#3D6898]">Faculty & Mentorship</span>
            <h2 className="mt-3 font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B1F3A] sm:text-[32px]">
              Guidance That
              <br />
              <span className="logo-gradient-text">Makes a Difference.</span>
            </h2>
          </div>

          <div className="md:col-span-7 md:border-l md:border-[#D4E2F2] md:pl-10">
            <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-white text-[#1F5A96] shadow-xs">
              <GraduationCap className="h-5 w-5" />
            </div>
            <p className="mt-3.5 text-[14px] leading-[1.75] text-[#546478]">
              Behind every confident student is a mentor who listens, explains patiently, and
              believes in their potential. Our faculty brings subject mastery together with
              personal care to turn daily lessons into lasting progress.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F5A96] transition-colors hover:text-[#0B1F3A]"
            >
              Meet Our Faculty
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
