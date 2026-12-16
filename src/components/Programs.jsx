import { ArrowUpRight, BookOpen, GraduationCap, Compass } from 'lucide-react'
import Reveal from './Reveal'

const BOARDS = ['Kerala State (SSLC)', 'CBSE', 'ICSE', '+1 & +2 Science / Commerce']

const PROGRAMS = [
  {
    number: '01',
    icon: BookOpen,
    tag: 'Classes 6 – 8 · Foundation',
    title: 'Middle School Foundation',
    description:
      'Strong conceptual foundations in Mathematics, Science, and English aligned with school curriculum and individual pace.',
    highlights: ['Concept-first teaching', 'Homework & study habit support'],
    cta: 'Enquire for Foundation',
  },
  {
    number: '02',
    icon: GraduationCap,
    tag: 'Classes 9 – 10 · SSLC & CBSE',
    title: 'High School Board Prep',
    description:
      'Focused coaching in Mathematics, Physics, Chemistry, Biology, and Social Science with step-by-step problem solving and clarity.',
    highlights: ['Chapter-wise revision', 'Previous paper practice'],
    cta: 'Enquire for High School',
  },
  {
    number: '03',
    icon: Compass,
    tag: 'Classes 11 – 12 · +1 & +2',
    title: 'Senior Secondary & Exam Prep',
    description:
      'Structured Science & Commerce coaching with weekly mock tests, doubt-clearing sessions, and personalized mentor feedback.',
    highlights: ['Weekly test series', '1-on-1 doubt clearing'],
    cta: 'Enquire for +1 / +2',
  },
]

export default function Programs() {
  return (
    <section id="courses" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="eyebrow text-[#3D6898]">Programs & Courses</span>
            <h2 className="mt-3 font-display text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0B1F3A] sm:text-[36px]">
              Learning Designed
              <br />
              <span className="logo-gradient-text">for Every Stage.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <p className="max-w-[360px] text-[13.5px] leading-relaxed text-[#546478] md:text-right">
              Thoughtfully structured batches tailored to support students from foundational
              classes through board preparation.
            </p>
            <div className="flex flex-wrap gap-1.5 md:justify-end">
              {BOARDS.map((board) => (
                <span
                  key={board}
                  className="rounded-full border border-[#F59E0B]/30 bg-[#FFF9EE] px-2.5 py-1 text-[11px] font-semibold text-[#062451]"
                >
                  {board}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROGRAMS.map(({ number, icon: Icon, tag, title, description, highlights, cta }, idx) => (
            <Reveal key={number} delay={idx * 100} className="flex">
              <article className="glass-panel group flex w-full flex-col overflow-hidden rounded-[20px] transition-all duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between border-b border-white/80 bg-white/45 px-6 py-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#F59E0B]/25 bg-gradient-to-br from-white to-[#FFFBEB] text-[#D97706] shadow-xs">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="logo-gradient-text font-display text-[28px] font-bold tracking-tight opacity-75">
                    {number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#3D6898]">
                    {tag}
                  </div>
                  <h3 className="mt-2 font-display text-[20px] font-bold text-[#0B1F3A]">{title}</h3>
                  <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.68] text-[#546478]">
                    {description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#F1F5F9] pt-3.5 text-[12px] font-medium text-[#3D4E63]">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 border-t border-[#EDF2F7] pt-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1F5A96] transition-colors group-hover:text-[#0B1F3A]"
                    >
                      {cta}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
