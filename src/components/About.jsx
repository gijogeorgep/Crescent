import { ArrowUpRight, Eye, MapPin, Quote, Target } from 'lucide-react'
import Reveal from './Reveal'

const CAMPUS_ADDRESS =
  '2nd Floor, Gwalior Rayons Building, Main Road, Opposite UCO Bank, Mavoor, Kozhikode, Kerala – 673661'

const MAPS_URL = 'https://www.google.com/maps?cid=18216515739874825774'

export default function About() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Main Story Glass Card */}
          <Reveal className="glass-panel flex flex-col justify-between rounded-[26px] p-7 sm:p-10 lg:col-span-7">
            <div>
              <span className="eyebrow text-[#3D6898]">About Us</span>
              <h2 className="mt-3.5 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1F3A] sm:text-[38px]">
                More Than Tuition.
                <br />
                <span className="logo-gradient-text">A Foundation for Success.</span>
              </h2>

              <p className="mt-5 text-[15px] leading-[1.78] text-[#475569]">
                Crescent Study Centre is committed to making quality education accessible and affordable to every student. Our focus is on creating a supportive learning environment where students can strengthen their fundamentals, develop confidence, and achieve their academic goals.

                Through student-centred teaching, dedicated academic support, and structured learning programmes, we strive to make learning more meaningful, effective, and accessible.
              </p>
              <p className="mt-4 text-[15px] leading-[1.78] text-[#475569]">
                With experienced educators and thoughtfully sized batches, every learner receives
                the attention, feedback, and encouragement needed to excel in school and future
                exams.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="#courses"
                className="logo-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold transition-all hover:-translate-y-0.5"
              >
                Discover Our Approach
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          {/* Right Column: Belief Accent Card + Centre Address */}
          <Reveal delay={120} className="flex flex-col gap-6 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0B2A5B] via-[#1F5A96] to-[#3495E6] p-7 text-white shadow-xl shadow-[#1F5A96]/20 sm:p-8">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15 blur-2xl"
              />
              <div className="relative z-10">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-white/15 text-white backdrop-blur-sm">
                  <Quote className="h-5 w-5 rotate-180" />
                </div>
                <div className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8D8FA]">
                  Our Belief
                </div>
                <p className="mt-2 font-display text-[22px] font-bold leading-snug text-white sm:text-[25px]">
                  &ldquo;The right guidance changes everything.&rdquo;
                </p>
              </div>
            </div>

            <div className="glass-panel flex flex-1 items-start gap-4 rounded-[24px] p-6 sm:p-7">
              <div className="logo-gradient-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3D6898]">
                  Our Centre Address
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#0B1F3A]">
                  {CAMPUS_ADDRESS}
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1F5A96] transition-colors hover:text-[#0B1F3A]"
                >
                  View on Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Bento Row: Vision & Mission */}
        <Reveal delay={180} className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="glass-panel flex items-start gap-4 rounded-[22px] p-6 sm:p-7">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#F59E0B]/25 bg-gradient-to-br from-white to-[#FFFBEB] text-[#D97706] shadow-xs">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-[17px] font-bold text-[#0B1F3A]">Our Vision</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#546478]">
                To become a trusted centre of learning that empowers every student to achieve their
                potential.
              </p>
            </div>
          </div>

          <div className="glass-panel flex items-start gap-4 rounded-[22px] p-6 sm:p-7">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#F59E0B]/25 bg-gradient-to-br from-white to-[#FFFBEB] text-[#D97706] shadow-xs">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-[17px] font-bold text-[#0B1F3A]">Our Mission</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#546478]">
                To make quality education affordable and accessible to every student through strong
                foundations and meaningful learning.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
