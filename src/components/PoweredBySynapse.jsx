import { ArrowUpRight, BookOpenCheck, Laptop } from 'lucide-react'
import Reveal from './Reveal'

const COLLAB_CARDS = [
  {
    icon: BookOpenCheck,
    title: 'Structured CBSE Curriculum',
    desc: 'Curated study materials, NCERT line-by-line breakdowns, and exam-focused question banks for Class 9 & 10.',
  },
  {
    icon: Laptop,
    title: 'Offline + Digital Learning',
    desc: 'In-person classroom mentoring at our Mavoor centre backed by Synapse Edu Hub academic resources.',
  },
]

export default function PoweredBySynapse() {
  return (
    <section id="synapse-collab" className="py-14 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Top Frosted Glass Partnership Header */}
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[28px] px-6 py-9 text-center sm:px-12 sm:py-11">
            <div
              className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full opacity-45 blur-3xl"
              style={{ background: 'radial-gradient(circle, #CBE3FF 0%, transparent 70%)' }}
            />
            <div
              className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full opacity-40 blur-3xl"
              style={{ background: 'radial-gradient(circle, #D4EAFF 0%, transparent 70%)' }}
            />

            <div className="relative z-10 mx-auto max-w-[700px]">
              <span className="eyebrow text-[#3D6898]">Academic Collaboration</span>

              <div className="mt-5 flex justify-center">
                <img
                  src={`${import.meta.env.BASE_URL}crescent_logo_synapse.png`}
                  alt="Crescent Study Centre powered by Synapse Edu Hub"
                  className="h-16 w-auto object-contain mix-blend-multiply sm:h-20"
                />
              </div>

              <h2 className="mt-5 font-display text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0B1F3A] sm:text-[36px]">
                Offline Tuition in Mavoor,{' '}
                <span className="logo-gradient-text">Powered by Synapse Edu Hub.</span>
              </h2>

              <p className="mt-3.5 text-[14.5px] leading-[1.75] text-[#475569] sm:text-[15px]">
                Crescent Study Centre collaborates with{' '}
                <a
                  href="https://synapseeduhub.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#1F5A96] underline-offset-4 hover:underline"
                >
                  synapseeduhub.com
                </a>{' '}
                to combine personal offline mentoring with structured CBSE academic planning and
                digital learning support.
              </p>

              <div className="mt-7 flex justify-center">
                <a
                  href="https://synapseeduhub.com"
                  target="_blank"
                  rel="noreferrer"
                  className="logo-gradient-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[13.5px] font-semibold transition-all hover:-translate-y-0.5"
                >
                  Visit synapseeduhub.com
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom 3-Column Bento Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {COLLAB_CARDS.map(({ icon: Icon, title, desc }, idx) => (
            <Reveal key={title} delay={idx * 100} className="flex">
              <div className="glass-panel flex w-full flex-col justify-between rounded-[22px] p-6 sm:p-7">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white text-[#1F5A96] shadow-xs">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-bold text-[#0B1F3A]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.68] text-[#546478]">{desc}</p>
                </div>
              </div>
            </Reveal>
          ))}

          {/* 3rd Card: Logo-Blue Gradient Partner Card with White Synapse Y Logo */}
          <Reveal delay={200} className="flex">
            <a
              href="https://synapseeduhub.com"
              target="_blank"
              rel="noreferrer"
              className="group relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0B2A5B] via-[#1F5A96] to-[#3495E6] p-6 text-white shadow-xl shadow-[#1F5A96]/20 transition-transform duration-200 hover:-translate-y-1 sm:p-7"
            >
              <img
                src={`${import.meta.env.BASE_URL}synapse_y_logo.png`}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -right-6 h-40 w-auto opacity-15 brightness-0 invert transition-transform duration-300 group-hover:scale-105"
              />

              <div className="relative z-10 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-white/25 bg-white/15 backdrop-blur-sm">
                  <img
                    src={`${import.meta.env.BASE_URL}synapse_y_logo.png`}
                    alt="Synapse Edu Hub logo"
                    className="h-6 w-auto object-contain brightness-0 invert"
                  />
                </div>
                <div>
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#B8D8FA]">
                    Academic Partner
                  </div>
                  <div className="font-display text-[16px] font-bold text-white">
                    Synapse Edu Hub
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between text-[13px] font-semibold text-white">
                <span>Explore synapseeduhub.com</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
