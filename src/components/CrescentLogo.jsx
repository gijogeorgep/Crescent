export default function CrescentLogo({ variant = 'dark' }) {
  const isLight = variant === 'light'

  if (!isLight) {
    return (
      <a
        href="#home"
        className="inline-flex h-14 items-center overflow-hidden focus:outline-none sm:h-16"
      >
        <img
          src={`${import.meta.env.BASE_URL}crescent_logo.png`}
          alt="Crescent Study Centre Mavoor"
          className="h-40 w-40 max-w-none shrink-0 object-contain mix-blend-multiply sm:h-48 sm:w-48"
        />
      </a>
    )
  }

  return (
    <a href="#home" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
          isLight
            ? 'border-white/30 text-white group-hover:border-white/60'
            : 'border-[#0B1F3A]/20 text-[#0B1F3A] group-hover:border-[#1F5A96]'
        }`}
      >
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M17.8 6.5A8 8 0 1 0 21.5 18.8 6.5 6.5 0 1 1 17.8 6.5Z"
            fill="currentColor"
          />
          <circle cx="19.2" cy="9.4" r="1.4" fill="currentColor" />
        </svg>
      </span>
      <div className="leading-none">
        <div
          className={`font-display text-[19px] font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-[#0B1F3A]'
          }`}
        >
          Crescent<span className={isLight ? 'text-[#7DA2CC]' : 'text-[#1F5A96]'}>.</span>
        </div>
        <div
          className={`mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.18em] ${
            isLight ? 'text-[#94A8BF]' : 'text-[#5E6E82]'
          }`}
        >
          Tuition Centre
        </div>
      </div>
    </a>
  )
}
