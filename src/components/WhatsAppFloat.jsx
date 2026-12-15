import { MessageCircle } from 'lucide-react'

const WHATSAPP_URL = `https://wa.me/919876543210?text=${encodeURIComponent(
  'Hello Crescent Study Centre Mavoor, I would like to enquire about admissions.'
)}`

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1F5A96] px-4 py-3 text-[13px] font-semibold text-white shadow-lg shadow-[#0B1F3A]/25 transition-all hover:-translate-y-0.5 hover:bg-[#174778]"
    >
      <MessageCircle className="h-4.5 w-4.5" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  )
}
