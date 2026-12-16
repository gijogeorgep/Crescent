import {
  UserCheck,
  GraduationCap,
  BookMarked,
  ClipboardCheck,
  HeartHandshake,
  TrendingUp,
} from 'lucide-react'
import Reveal from './Reveal'

const FEATURES = [
  {
    icon: UserCheck,
    title: 'Individual Attention',
    description:
      'Small batch sizes ensure every student gets personal feedback and direct doubt-clearing time.',
  },
  {
    icon: GraduationCap,
    title: 'Dedicated Faculty',
    description:
      'Patient, experienced educators committed to simplifying complex concepts with clarity.',
  },
  {
    icon: BookMarked,
    title: 'Structured Curriculum',
    description:
      'Well-paced lesson plans and concise revision notes aligned with school academic calendars.',
  },
  {
    icon: ClipboardCheck,
    title: 'Regular Assessments',
    description:
      'Periodic tests and progress reviews to track improvement and strengthen weak areas early.',
  },
  {
    icon: HeartHandshake,
    title: 'Supportive Environment',
    description:
      'A calm, encouraging atmosphere where students feel comfortable asking questions openly.',
  },
  {
    icon: TrendingUp,
    title: 'Academic Excellence',
    description:
      'Consistent focus on study habits, exam readiness, and measurable year-round progress.',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[580px] text-center">
          <span className="eyebrow text-[#3D6898]">Why Choose Us</span>
          <h2 className="mt-3 font-display text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0B1F3A] sm:text-[36px]">
            The Right Environment
            <br />
            <span className="logo-gradient-text">Makes All the Difference.</span>
          </h2>
          <p className="mt-3.5 text-[14px] leading-relaxed text-[#546478]">
            Everything we do is built around clarity, consistency, and genuine student growth.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }, idx) => (
            <Reveal
              key={title}
              delay={(idx % 3) * 80}
              className="glass-panel flex items-start gap-4 rounded-[18px] p-5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#F59E0B]/25 bg-gradient-to-br from-white to-[#FFFBEB] text-[#D97706] shadow-xs">
                <Icon className="h-[18px] w-[18px]" />
              </div>
              <div>
                <h3 className="font-display text-[15px] font-bold text-[#0B1F3A]">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-[1.65] text-[#546478]">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
