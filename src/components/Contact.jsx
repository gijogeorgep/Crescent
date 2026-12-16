import { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Lock,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react'
import Reveal from './Reveal'

const WHATSAPP_NUMBER = '918157930567'

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    label: 'Visit Campus',
    value:
      '2nd Floor, Gwalior Rayons Building, Main Road, Opposite UCO Bank, Mavoor, Kozhikode, Kerala – 673661',
  },
  {
    icon: Phone,
    label: 'Call Admissions',
    value: '+91 81579 30567  ·  9 AM to 9 PM',
    href: 'tel:+918157930567',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'crescentstudycenter@gmail.com',
    href: 'mailto:crescentstudycenter@gmail.com',
  },
  {
    icon: Clock,
    label: 'Visiting Hours',
    value: 'Monday – Saturday, 9:00 AM – 7:30 PM',
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    grade: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const buildWhatsAppUrl = () => {
    const text = [
      'Hello Crescent Study Centre Mavoor,',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Class/Course: ${form.grade}`,
      `Message: ${form.message || 'Admission enquiry'}`,
    ].join('\n')
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="glass-panel grid gap-12 rounded-[26px] p-6 sm:p-10 lg:grid-cols-12 lg:gap-0 lg:p-12">
          <div className="lg:col-span-5 lg:border-r lg:border-[#DCE7F5] lg:pr-12">
            <span className="eyebrow text-[#3D6898]">Get in Touch</span>
            <h2 className="mt-3 font-display text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0B1F3A] sm:text-[34px]">
              Let&rsquo;s Start Your
              <br />
              <span className="logo-gradient-text">Learning Journey.</span>
            </h2>
            <p className="mt-3.5 text-[14px] leading-[1.7] text-[#546478]">
              Have questions about batches, timings, or admissions? Reach out to our team and
              we&rsquo;ll be happy to guide you.
            </p>

            <div className="mt-7 space-y-5">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] border border-[#F59E0B]/25 bg-gradient-to-br from-white to-[#FFFBEB] text-[#D97706]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[12.5px] font-semibold text-[#0B1F3A]">{label}</div>
                    {href ? (
                      <a
                        href={href}
                        className="mt-0.5 block text-[12.5px] text-[#1F5A96] transition-colors hover:text-[#0B1F3A] hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <div className="mt-0.5 text-[12.5px] text-[#5E6E82]">{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hello Crescent Study Centre Mavoor, I would like to enquire about admissions.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex h-[54px] items-center justify-center gap-2 rounded-[6px] bg-[#1F5A96] px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#174778]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <a
                href="https://www.google.com/maps?cid=18216515739874825774"
                target="_blank"
                rel="noreferrer"
                className="flex h-[54px] items-center justify-center gap-2 rounded-[6px] border border-[#DCE7F5] bg-[#EEF4FB] px-4 text-[12.5px] font-medium text-[#3D6898] transition-colors hover:bg-[#E2ECF8]"
              >
                <MapPin className="h-4 w-4" />
                Google Maps
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <h3 className="font-display text-[22px] font-bold text-[#0B1F3A]">
              Enquire about admissions
            </h3>
            <p className="mt-1 text-[13.5px] text-[#5E6E82]">
              Fill in your details and our academic coordinator will get back to you shortly.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-[6px] border border-[#C6E0D0] bg-[#F2FBF6] p-6 text-[#185233]">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-[#1F8A4D]" />
                  <h4 className="font-display text-[16px] font-bold">Enquiry Received!</h4>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#2F6445]">
                  Thank you, <span className="font-semibold">{form.name}</span>. Our admissions
                  team will contact you on <span className="font-semibold">{form.phone}</span>{' '}
                  within 1 business day.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#1F5A96] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#174778]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Open WhatsApp Again
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setForm({ name: '', phone: '', email: '', grade: '', message: '' })
                    }}
                    className="text-[13px] font-semibold text-[#1F5A96] underline-offset-4 hover:underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[12px] font-semibold text-[#0B1F3A]"
                    >
                      Parent / Student Name <span className="text-[#D97706]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      className="mt-1.5 w-full rounded-[5px] border border-[#D8E2EC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0B1F3A] placeholder:text-[#8E9EAF] focus:border-[#1F5A96] focus:outline-none focus:ring-2 focus:ring-[#1F5A96]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[12px] font-semibold text-[#0B1F3A]"
                    >
                      Phone Number <span className="text-[#D97706]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 81579 30567"
                      className="mt-1.5 w-full rounded-[5px] border border-[#D8E2EC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0B1F3A] placeholder:text-[#8E9EAF] focus:border-[#1F5A96] focus:outline-none focus:ring-2 focus:ring-[#1F5A96]/15"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[12px] font-semibold text-[#0B1F3A]"
                    >
                      Email Address <span className="text-[#D97706]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="mt-1.5 w-full rounded-[5px] border border-[#D8E2EC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0B1F3A] placeholder:text-[#8E9EAF] focus:border-[#1F5A96] focus:outline-none focus:ring-2 focus:ring-[#1F5A96]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="grade"
                      className="block text-[12px] font-semibold text-[#0B1F3A]"
                    >
                      Class / Grade / Course <span className="text-[#D97706]">*</span>
                    </label>
                    <select
                      id="grade"
                      name="grade"
                      required
                      value={form.grade}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-[5px] border border-[#D8E2EC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0B1F3A] focus:border-[#1F5A96] focus:outline-none focus:ring-2 focus:ring-[#1F5A96]/15"
                    >
                      <option value="">Select class or program</option>
                      <option value="Class 9 CBSE">Class 9 – CBSE</option>
                      <option value="Class 10 CBSE">Class 10 – CBSE Board Batch</option>
                      <option value="Class 9 & 10 CBSE Revision">
                        Class 9 &amp; 10 – Test &amp; Revision Batch
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[12px] font-semibold text-[#0B1F3A]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about the student's current grade, subjects, or goals..."
                    className="mt-1.5 w-full resize-none rounded-[5px] border border-[#D8E2EC] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0B1F3A] placeholder:text-[#8E9EAF] focus:border-[#1F5A96] focus:outline-none focus:ring-2 focus:ring-[#1F5A96]/15"
                  />
                </div>

                <button
                  type="submit"
                  className="logo-gradient-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-semibold transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Enquiry on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-[#6E7F94]">
                  <Lock className="h-3 w-3" />
                  Your information is kept private and used only for admissions guidance.
                </p>
              </form>
            )}
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <div className="glass-panel overflow-hidden rounded-[22px] p-2">
            <iframe
              title="Crescent Study Centre Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.010120629123!2d75.9531011!3d11.260665399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba645c5d46c52df%3A0xfcce108cd88d162e!2sCRESCENT%20STUDY%20CENTRE!5e0!3m2!1sen!2sin!4v1797344862466!5m2!1sen!2sin"
              className="h-[300px] w-full rounded-[16px] border-0 sm:h-[380px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
