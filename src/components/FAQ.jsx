import { useState } from 'react'
import { ChevronDown, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

const FAQS = [
  {
    q: 'Which classes and subjects are taught at Crescent Study Centre?',
    a: 'We specialize in Class 9 and Class 10 CBSE coaching, covering Mathematics, Science (Physics, Chemistry & Biology), Social Science, and English with complete NCERT and Exemplar focus.',
  },
  {
    q: 'What are the batch sizes and class timings?',
    a: 'Batches are kept intentionally small so every student receives individual attention. Morning, after-school, and weekend batches are available Monday through Saturday.',
  },
  {
    q: 'How do you track student progress and clear doubts?',
    a: 'Students take regular chapter-wise and weekly assessments. Dedicated doubt-clearing sessions are scheduled after topics, and parents receive periodic progress updates.',
  },
  {
    q: 'Can we book a consultation or demo session before joining?',
    a: 'Yes. Parents and students are welcome to visit our Mavoor centre or submit an enquiry below to schedule an academic consultation and demo class.',
  },
  {
    q: 'Where is Crescent Study Centre located?',
    a: 'We are located on the 2nd Floor, Gwalior Rayons Building, Main Road, Opposite UCO Bank, Mavoor, Kozhikode, Kerala – 673661.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow text-[#3D6898]">Common Questions</span>
            <h2 className="mt-3 font-display text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0B1F3A] sm:text-[34px]">
              Answers for Parents
              <br />
              <span className="logo-gradient-text">&amp; Students.</span>
            </h2>
            <p className="mt-4 text-[14px] leading-[1.7] text-[#546478]">
              Everything you need to know about our batches, syllabus coverage, and admissions at
              our Mavoor centre.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1F5A96] transition-colors hover:text-[#0B1F3A]"
            >
              Still have questions? Ask us
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={100} className="space-y-3 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div
                  key={item.q}
                  className="glass-panel overflow-hidden rounded-[16px] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-[14.5px] font-semibold text-[#0B1F3A]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#1F5A96] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#EDF2F7] px-5 py-4 text-[13.5px] leading-[1.7] text-[#546478]">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
