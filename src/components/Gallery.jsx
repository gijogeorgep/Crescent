import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, Sparkles, X } from 'lucide-react'
import Reveal from './Reveal'

const GALLERY_ITEMS = [
  {
    id: 'learning-together',
    src: `${import.meta.env.BASE_URL}images/learning-together.jpg`,
    label: 'Learning Together',
    tag: 'Classroom Coaching',
    alt: 'Small batch classroom session with interactive teaching at Crescent Tuition',
    caption: 'Interactive small-batch sessions focused on deep understanding and active participation.',
    featured: true,
  },
  {
    id: 'student-exams',
    src: `${import.meta.env.BASE_URL}images/student-exams.jpg`,
    label: 'Student Exams',
    tag: 'Mock Assessments',
    alt: 'Students writing an exam in a focused classroom session at Crescent Study Centre',
    caption: 'Regular mock tests and exam sessions that build speed, accuracy, and board-exam confidence.',
  },
  {
    id: 'parents-meeting',
    src: `${import.meta.env.BASE_URL}images/parents-meeting.jpg`,
    label: 'Parents Meeting',
    tag: 'Parent Connect',
    alt: 'Parents and mentors attending a progress review meeting at Crescent Study Centre',
    caption: 'Regular parent-mentor meetings to share student progress, attendance, and study plans.',
  },
]

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const featured = GALLERY_ITEMS[0]
  const stacked = GALLERY_ITEMS.slice(1)
  const selected = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null

  const showPrev = () =>
    setSelectedIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
  const showNext = () =>
    setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)

  useEffect(() => {
    if (selectedIndex === null) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex])

  return (
    <section id="gallery" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow text-[#3D6898]">Our Learning Space</span>
            <h2 className="mt-3 font-display text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0B1F3A] sm:text-[36px]">
              A Place to Learn,
              <br />
              <span className="logo-gradient-text">Explore and Grow.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <span className="glass-subtle inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-[#1F5A96]">
              <Sparkles className="h-3 w-3" />
              Life at Crescent · Mavoor
            </span>
            <p className="max-w-[320px] text-[13.5px] leading-relaxed text-[#546478] md:text-right">
              A calm, well-lit environment thoughtfully arranged for focused study, exams, and parent mentorship.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {/* Featured Left Card */}
          <Reveal delay={80} className="md:col-span-7">
            <button
              type="button"
              onClick={() => setSelectedIndex(0)}
              className="glass-panel group relative block h-full w-full overflow-hidden rounded-[22px] p-2 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#95C6FA]/85 hover:shadow-[0_26px_52px_-16px_rgba(15,55,110,0.24)] focus:outline-none focus:ring-2 focus:ring-[#1F5A96]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[16px]">
                <img
                  src={featured.src}
                  alt={featured.alt}
                  className="animate-ken-burns aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] md:min-h-[450px]"
                />
                {/* Soft sheen sweep on hover */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />
                {/* Bottom readability gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07162B]/80 via-[#07162B]/20 to-transparent transition-opacity duration-500 group-hover:from-[#07162B]/90" />

                {/* Top badges */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span className="rounded-full border border-white/30 bg-[#0B1F3A]/45 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
                    {featured.tag}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#0B1F3A] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Bottom glass caption */}
                <div className="absolute inset-x-4 bottom-4 translate-y-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                  <div className="rounded-[14px] border border-white/20 bg-[#0B1F3A]/45 px-4 py-3 text-white backdrop-blur-md">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-[17px] font-bold tracking-tight sm:text-[19px]">
                        {featured.label}
                      </h3>
                      <span className="shrink-0 text-[11px] font-medium text-[#B9DAFD] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        Click to expand
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-white/85">
                      {featured.caption}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          </Reveal>

          {/* Right Stacked Cards */}
          <div className="grid gap-5 md:col-span-5">
            {stacked.map((item, idx) => (
              <Reveal key={item.id} delay={160 + idx * 100}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx + 1)}
                  className="glass-panel group relative block w-full overflow-hidden rounded-[20px] p-2 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#95C6FA]/85 hover:shadow-[0_22px_44px_-14px_rgba(15,55,110,0.22)] focus:outline-none focus:ring-2 focus:ring-[#1F5A96]"
                >
                  <div className="relative overflow-hidden rounded-[14px]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      style={{ animationDelay: `${(idx + 1) * 3}s` }}
                      className="animate-ken-burns aspect-[16/10] h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                    />
                    <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07162B]/80 via-[#07162B]/15 to-transparent transition-opacity duration-500 group-hover:from-[#07162B]/90" />

                    <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                      <span className="rounded-full border border-white/30 bg-[#0B1F3A]/45 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-white backdrop-blur-md">
                        {item.tag}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#0B1F3A] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div className="absolute inset-x-3.5 bottom-3.5 translate-y-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                      <div className="rounded-[12px] border border-white/20 bg-[#0B1F3A]/45 px-3.5 py-2.5 text-white backdrop-blur-md">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-[15px] font-bold tracking-tight">
                            {item.label}
                          </h3>
                          <span className="shrink-0 text-[10.5px] font-medium text-[#B9DAFD] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                            View
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-[11.5px] text-white/85 transition-all duration-300 group-hover:line-clamp-2">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mt-5 text-[12px] text-[#6E7F94]">
          Click any photo to view full screen and browse through our classrooms, exam sessions, and parent meets.
        </p>
      </div>

      {/* Interactive Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07162B]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.label}
        >
          <div
            className="animate-modal-pop relative w-full max-w-4xl overflow-hidden rounded-[20px] border border-white/20 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#0B1F3A]">
              <img
                key={selected.id}
                src={selected.src}
                alt={selected.alt}
                className="animate-photo-fade max-h-[72vh] w-full object-contain sm:object-cover"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0B1F3A] shadow-md transition-transform hover:scale-105 hover:bg-white"
                aria-label="Close image preview"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <button
                type="button"
                onClick={showPrev}
                className="absolute left-3.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0B1F3A] shadow-md transition-all hover:scale-105 hover:bg-white"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                className="absolute right-3.5 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0B1F3A] shadow-md transition-all hover:scale-105 hover:bg-white"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-[#EEF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1F5A96]">
                    {selected.tag}
                  </span>
                  <span className="text-[11.5px] font-medium text-[#6E7F94]">
                    {selectedIndex + 1} / {GALLERY_ITEMS.length}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-[17px] font-bold text-[#0B1F3A]">
                  {selected.label}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-[#546478]">{selected.caption}</p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {GALLERY_ITEMS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`View ${item.label}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === selectedIndex
                        ? 'w-6 bg-[#1F5A96]'
                        : 'w-2 bg-[#DCE7F5] hover:bg-[#95C6FA]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
