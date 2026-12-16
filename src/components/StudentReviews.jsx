import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Quote, Star } from 'lucide-react'
import Reveal from './Reveal'

const REVIEWS = [
  {
    name: 'Akshith',
    batch: 'Class 10',
    initials: 'AK',
    avatar: '/Akshith.jpeg',
    quote:
      'The tuition classes have been a very valuable part of my Class 10 preparation. The lessons are explained in a clear and systematic manner, which makes even difficult topics easier to understand. The regular practice, revision, and guidance have helped me strengthen my concepts and improve my confidence in the subjects. I also appreciate the patience and dedication shown in clearing our doubts and ensuring that everyone understands the topics properly. Overall, the classes have provided me with a positive and supportive learning environment, and I am grateful for the continuous guidance and encouragement.',
  },
  {
    name: 'Aswin',
    batch: 'Student',
    initials: 'AS',
    avatar: '/Aswin.jpeg',
    quote:
      'I had a great experience studying at Synapse and Crescent recently. The classes were highly effective, and the teachers have a way of breaking down complex topics so that they actually make sense and feel easy to understand. What really stood out to me was the support at the end of the academic year. Their revision classes were incredibly well-structured, and the revision materials they provided made studying much more interesting and far less stressful. I highly recommend them to anyone looking to build strong concepts and boost their confidence!',
  },
  {
    name: 'Liya',
    batch: 'Online & Offline',
    initials: 'LI',
    avatar: '/Liya.jpeg',
    quote:
      'I have participated in both the online and offline classes of this tuition centre, and it has been a very good experience for me. The topics are explained clearly, and the teachers also cover related concepts beyond the syllabus, helping to build a strong foundation. The teachers are friendly and approachable, and the WhatsApp channel allows flexible learning anytime. The free online classes are especially helpful during exams for quick revision. Overall, I am very satisfied with my learning experience here.',
  },
  {
    name: 'Badhra',
    batch: 'Student',
    initials: 'BA',
    avatar: '/Badhra.jpeg',
    quote:
      'My time at Synapse and Crescent was truly valuable. Teachers explain each chapter in a very simple way with good examples. They clear doubts patiently. The regular tests helped me. I am thankful to all teachers for their guidance and support.',
  },
]

const SLIDES = [...REVIEWS, ...REVIEWS.slice(0, 3)]
const AUTOPLAY_MS = 4500

function ReviewCard({ name, batch, initials, avatar, quote, expanded, onToggle }) {
  const [isTruncated, setIsTruncated] = useState(false)
  const [imgError, setImgError] = useState(false)
  const textRef = useRef(null)

  useEffect(() => {
    const el = textRef.current
    if (!el) return

    const checkTruncation = () => {
      if (!expanded) {
        setIsTruncated(el.scrollHeight > el.clientHeight + 1)
      }
    }

    checkTruncation()
    const observer = new ResizeObserver(checkTruncation)
    observer.observe(el)
    return () => observer.disconnect()
  }, [expanded, quote])

  return (
    <article className="glass-panel flex h-full flex-col justify-between rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#95C6FA]/85">
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-[#F59E0B]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]"
              />
            ))}
          </div>
          <Quote className="h-4 w-4 text-[#F59E0B]/45" />
        </div>

        <p
          ref={textRef}
          className={`mt-4 text-[14px] leading-[1.7] text-[#3B4E66] ${
            expanded ? '' : 'line-clamp-5'
          }`}
        >
          “{quote}”
        </p>

        {(isTruncated || expanded) && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={expanded}
            className="mt-2.5 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1F5A96] transition-colors hover:text-[#174778] focus:outline-none focus-visible:underline"
          >
            {expanded ? (
              <>
                Read less
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                Read more
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-[#DCE7F5]/80 pt-4">
        {avatar && !imgError ? (
          <img
            src={avatar}
            alt={name}
            onError={() => setImgError(true)}
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-[#DCE7F5]"
          />
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF6FF] font-display text-[12px] font-bold text-[#1F5A96]">
            {initials}
          </div>
        )}
        <div>
          <div className="font-display text-[13.5px] font-bold text-[#0B1F3A]">
            {name}
          </div>
          <div className="text-[11.5px] font-medium text-[#6E7F94]">{batch}</div>
        </div>
      </div>
    </article>
  )
}

export default function StudentReviews() {
  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [expandedMap, setExpandedMap] = useState({})

  const hasExpanded = Object.values(expandedMap).some(Boolean)
  const activeDot = index % REVIEWS.length

  const goNext = useCallback(() => {
    setAnimate(true)
    setIndex((prev) => (prev >= REVIEWS.length ? REVIEWS.length : prev + 1))
  }, [])

  const goPrev = useCallback(() => {
    if (index === 0) {
      setAnimate(false)
      setIndex(REVIEWS.length)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true)
          setIndex(REVIEWS.length - 1)
        })
      })
    } else {
      setAnimate(true)
      setIndex((prev) => prev - 1)
    }
  }, [index])

  const handleTransitionEnd = () => {
    if (index >= REVIEWS.length) {
      setAnimate(false)
      setIndex(0)
    }
  }

  useEffect(() => {
    if (isHovered || hasExpanded) return
    const timer = setInterval(goNext, AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [isHovered, hasExpanded, goNext])

  const toggleExpand = (name) => {
    setExpandedMap((prev) => ({ ...prev, [name]: !prev[name] }))
  }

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

        <Reveal
          delay={100}
          className="mt-10"
        >
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="-mx-2.5 overflow-hidden py-4 -my-4">
              <div
                onTransitionEnd={handleTransitionEnd}
                style={{
                  transform: `translateX(calc(-${index} * var(--slide-step)))`,
                }}
                className={`flex [--slide-step:100%] md:[--slide-step:50%] lg:[--slide-step:33.333333%] ${
                  animate ? 'transition-transform duration-500 ease-out' : ''
                }`}
              >
                {SLIDES.map((review, idx) => (
                  <div
                    key={`${review.name}-${idx}`}
                    className="w-full shrink-0 px-2.5 md:w-1/2 lg:w-1/3"
                  >
                    <ReviewCard
                      {...review}
                      expanded={Boolean(expandedMap[review.name])}
                      onToggle={() => toggleExpand(review.name)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
                {REVIEWS.map((review, dotIdx) => (
                  <button
                    key={review.name}
                    type="button"
                    aria-label={`Show reviews starting from ${review.name}`}
                    aria-selected={activeDot === dotIdx}
                    onClick={() => {
                      setAnimate(true)
                      setIndex(dotIdx)
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeDot === dotIdx
                        ? 'w-6 bg-gradient-to-r from-[#062451] to-[#F59E0B]'
                        : 'w-2 bg-[#C8DAF0] hover:bg-[#F59E0B]/60'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous review"
                  className="glass-subtle flex h-9 w-9 items-center justify-center rounded-full text-[#1F5A96] transition-colors hover:border-[#95C6FA] hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next review"
                  className="glass-subtle flex h-9 w-9 items-center justify-center rounded-full text-[#1F5A96] transition-colors hover:border-[#95C6FA] hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
