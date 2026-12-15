import { Quote, Star } from 'lucide-react'
import Reveal from './Reveal'

const REVIEWS = [
  {
    name: 'Fathima N.',
    batch: 'Class 10 CBSE',
    initials: 'FN',
    quote:
      'Small batches made it easy to ask doubts right away. Regular mock exams helped me stay calm and finish my board papers on time.',
  },
  {
    name: 'Muhammed R.',
    batch: 'Class 10 CBSE',
    initials: 'MR',
    quote:
      'Science and Maths concepts were explained step by step from NCERT. The weekly tests showed me exactly which chapters needed more revision.',
  },
  {
    name: 'Ananya S.',
    batch: 'Class 9 CBSE',
    initials: 'AS',
    quote:
      'The mentors are approachable and patient. Parent meetings also kept my family updated on my progress throughout the term.',
  },
]

export default function StudentReviews() {
  return (
    <section id="reviews" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow text-[#3D6898]">Student Voices</span>
            <h2 className="mt-3 font-display text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0B1F3A] sm:text-[36px]">
              Hear From Our
              <br />
              <span className="logo-gradient-text">Students.</span>
            </h2>
          </div>
          <p className="max-w-[300px] text-[13.5px] leading-relaxed text-[#546478] md:text-right">
            Honest reflections from learners building confidence in our Mavoor classrooms.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {REVIEWS.map(({ name, batch, initials, quote }, idx) => (
            <Reveal key={name} delay={idx * 90}>
              <article className="glass-panel flex h-full flex-col justify-between rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#95C6FA]/85">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#1F5A96]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-3.5 w-3.5 fill-[#1F5A96] text-[#1F5A96]"
                        />
                      ))}
                    </div>
                    <Quote className="h-4 w-4 text-[#95C6FA]" />
                  </div>

                  <p className="mt-4 text-[14px] leading-[1.7] text-[#3B4E66]">
                    “{quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#DCE7F5]/80 pt-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF6FF] font-display text-[12px] font-bold text-[#1F5A96]">
                    {initials}
                  </div>
                  <div>
                    <div className="font-display text-[13.5px] font-bold text-[#0B1F3A]">
                      {name}
                    </div>
                    <div className="text-[11.5px] font-medium text-[#6E7F94]">{batch}</div>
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
