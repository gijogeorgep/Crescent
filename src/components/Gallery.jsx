import { useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import Reveal from './Reveal'

const GALLERY_ITEMS = [
  {
    id: 'learning-together',
    src: `${import.meta.env.BASE_URL}images/hero-classroom.jpg`,
    label: 'Learning Together',
    alt: 'Small batch classroom session with interactive teaching at Crescent Tuition',
    caption: 'Interactive small-batch sessions focused on deep understanding and active participation.',
    featured: true,
  },
  {
    id: 'self-study',
    src: `${import.meta.env.BASE_URL}images/library-aisle.jpg`,
    label: 'Focused Self-Study',
    alt: 'Student walking through the quiet library aisle lined with reference books',
    caption: 'Quiet reference library encouraging independent reading and concentrated revision.',
  },
  {
    id: 'study-spaces',
    src: `${import.meta.env.BASE_URL}images/empty-classroom.jpg`,
    label: 'Study Spaces',
    alt: 'Clean, sunlit classroom prepared for focused academic coaching',
    caption: 'Bright, well-organized classrooms designed for distraction-free learning.',
  },
]

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  const featured = GALLERY_ITEMS[0]
  const stacked = GALLERY_ITEMS.slice(1)

  return (
    <section id="gallery" className="py-16 lg:py-24">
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
          <p className="max-w-[300px] text-[13.5px] leading-relaxed text-[#546478] md:text-right">
            A calm, well-lit environment thoughtfully arranged for focused study every day.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10 grid gap-4 md:grid-cols-12 md:gap-5">
          <button
            type="button"
            onClick={() => setSelected(featured)}
            className="glass-panel group relative overflow-hidden rounded-[20px] p-1.5 text-left focus:outline-none focus:ring-2 focus:ring-[#1F5A96] md:col-span-7"
          >
            <img
              src={featured.src}
              alt={featured.alt}
              className="aspect-[4/3] h-full w-full rounded-[15px] object-cover transition-transform duration-500 group-hover:scale-[1.03] md:min-h-[420px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/45 via-transparent to-transparent" />
            <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-[5px] bg-white/90 text-[#0B1F3A] shadow-xs transition-transform group-hover:scale-105">
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
            <span className="absolute bottom-3.5 left-3.5 rounded-[4px] bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#0B1F3A] shadow-xs">
              {featured.label}
            </span>
          </button>

          <div className="grid gap-4 md:col-span-5 md:gap-5">
            {stacked.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="glass-panel group relative overflow-hidden rounded-[18px] p-1.5 text-left focus:outline-none focus:ring-2 focus:ring-[#1F5A96]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[16/10] h-full w-full rounded-[13px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/45 via-transparent to-transparent" />
                <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-[5px] bg-white/90 text-[#0B1F3A] shadow-xs transition-transform group-hover:scale-105">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
                <span className="absolute bottom-3 left-3 rounded-[4px] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B1F3A] shadow-xs">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <p className="mt-4 text-[11.5px] text-[#6E7F94]">
          Every corner of Crescent Tuition Centre is designed to keep students comfortable,
          motivated, and ready to learn.
        </p>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07162B]/85 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.label}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-[8px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0B1F3A] shadow-md hover:bg-white"
              aria-label="Close image preview"
            >
              <X className="h-4.5 w-4.5" />
            </button>
            <img
              src={selected.src}
              alt={selected.alt}
              className="max-h-[70vh] w-full object-cover"
            />
            <div className="px-6 py-4">
              <h3 className="font-display text-[16px] font-bold text-[#0B1F3A]">
                {selected.label}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#546478]">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
