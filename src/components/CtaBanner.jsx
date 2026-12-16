import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function CtaBanner() {
  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="glass-panel flex flex-col items-start justify-between gap-6 rounded-[24px] border-[#F59E0B]/25 bg-gradient-to-r from-[#FFF9EE]/90 via-white/85 to-[#EBF3FE]/90 p-8 md:flex-row md:items-center md:p-10">
          <div>
            <span className="eyebrow text-[#3D6898]">Ready to Begin?</span>
            <h2 className="mt-3 font-display text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0B1F3A] sm:text-[34px]">
              Your Child&rsquo;s Next Chapter
              <br className="hidden sm:block" />{' '}
              <span className="logo-gradient-text">Starts Here.</span>
            </h2>
            <p className="mt-2.5 text-[14px] text-[#546478]">
              Give your child the guidance, structure, and encouragement they deserve.
            </p>
          </div>

          <a
            href="#contact"
            className="logo-gradient-btn inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-semibold transition-all hover:-translate-y-0.5"
          >
            Book a Consultation
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
