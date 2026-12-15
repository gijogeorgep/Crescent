import { ArrowUpRight, BookOpenCheck, CalendarClock, GraduationCap, Users } from 'lucide-react'

const HERO_DOCK_ITEMS = [
  { icon: Users, value: '100+', label: 'Students Guided' },
  { icon: GraduationCap, value: '15+', label: 'Expert Mentors' },
  { icon: BookOpenCheck, value: 'Class 9 & 10', label: 'CBSE & NCERT Focus' },
  { icon: CalendarClock, value: 'Regular & Holiday Batch', label: 'Flexible Batch Timings' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#EEF6FF] via-[#E1EEFD] to-[#D2E6FC] pb-10 pt-10 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-16"
    >
      {/* Blended classroom sketch artwork directly in the hero background (all screen sizes) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[66%]"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 96% 92% at 55% 42%, rgba(0,0,0,0.95) 45%, transparent 98%)',
          maskImage:
            'radial-gradient(ellipse 96% 92% at 55% 42%, rgba(0,0,0,0.95) 45%, transparent 98%)',
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg-vector.jpg`}
          alt=""
          aria-hidden="true"
          className="h-[340px] w-full object-cover object-[68%_32%] opacity-65 mix-blend-multiply sm:h-[400px] sm:opacity-75 lg:h-full lg:object-center lg:opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#EEF6FF]/65 via-[#E1EEFD]/30 to-[#D2E6FC]/95 lg:bg-gradient-to-r lg:from-[#E8F2FE] lg:via-[#E1EEFD]/40 lg:to-transparent" />
      </div>

      {/* Soft ambient sky-blue glows */}
      <div
        className="animate-float-slow pointer-events-none absolute -top-28 right-[12%] h-[460px] w-[460px] rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #95C6FA 0%, transparent 70%)' }}
      />
      <div
        className="animate-float-slow pointer-events-none absolute bottom-10 left-[4%] h-[340px] w-[340px] rounded-full opacity-45 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #B9DAFD 0%, transparent 70%)',
          animationDelay: '2.5s',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Editorial Content */}
          <div className="lg:col-span-6">
            <h1 className="animate-hero-1 font-display text-[42px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0B1F3A] sm:text-[54px] lg:text-[62px]">
              Quality Education.
              <br />
              Within Everyone&apos;s{' '}
              <span className="logo-gradient-text">Reach.</span>
            </h1>

            <p className="animate-hero-2 mt-5 max-w-[470px] text-[15.5px] leading-[1.75] text-[#3B4E66]">
              At{' '}
              <span className="font-semibold text-[#0B1F3A]">
                Crescent Study Centre, Mavoor
              </span>
              , focused small-batch coaching for{' '}
              <span className="font-semibold text-[#1F5A96]">Class 9 &amp; 10 CBSE</span>{' '}
              helps every student master NCERT concepts and excel in board exams.
            </p>

            <div className="animate-hero-3 mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#courses"
                className="logo-gradient-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold transition-all hover:-translate-y-0.5"
              >
                Explore Courses
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold text-[#0B1F3A] transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                Book Free Demo Class
              </a>
            </div>
          </div>
        </div>

        {/* Full-width Frosted Glass Highlight Dock */}
        <div className="glass-panel animate-hero-4 mt-10 grid grid-cols-2 divide-y divide-[#DCE7F5]/80 rounded-[22px] p-2 sm:mt-12 md:grid-cols-4 md:divide-x md:divide-y-0">
          {HERO_DOCK_ITEMS.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex items-center gap-3.5 px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#1F5A96] shadow-xs">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <div className="logo-gradient-text font-display text-[15.5px] font-extrabold leading-snug sm:text-[18px]">
                  {value}
                </div>
                <div className="mt-0.5 text-[11.5px] font-medium leading-snug text-[#475569]">
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Smooth bottom fade into page background */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F5F9FF] to-transparent" />
    </section>
  )
}
