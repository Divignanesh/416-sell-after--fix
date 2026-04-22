import { ArrowRight, ChevronDown } from 'lucide-react'

const TICKER_WORDS = [
  'FIX2SELL TORONTO', 'STRATEGIC UPGRADES', 'PREMIUM SALE PRICE',
  'MS REALTY', '416 REGION', 'PRE-SALE RENOVATION', 'SELL FOR MORE',
  'NO UPFRONT COST', 'FIX2SELL TORONTO', 'STRATEGIC UPGRADES',
  'PREMIUM SALE PRICE', 'MS REALTY', '416 REGION', 'PRE-SALE RENOVATION',
  'SELL FOR MORE', 'NO UPFRONT COST',
]

const STATS = [
  { value: '+11.4%', label: 'Avg. Sale Uplift',      sub: 'vs. listing as-is' },
  { value: '$0',     label: 'Upfront (Select Homes)', sub: 'pay at closing'    },
  { value: '14',     label: 'Avg. Days on Market',    sub: 'after renovation'  },
  { value: '200+',   label: 'Toronto Homes Sold',     sub: 'in the 416'        },
]

const scrollTo = (e, href) => {
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/* Minimal Toronto skyline silhouette */
const Skyline = () => (
  <svg viewBox="0 0 1000 80" fill="none" xmlns="http://www.w3.org/2000/svg"
    className="w-full" aria-hidden="true" preserveAspectRatio="none">
    <path
      d="M0 80 L0 60 L40 60 L40 50 L55 50 L55 35 L60 35 L60 15 L62 15 L62 0
         L64 0 L64 15 L66 15 L66 35 L71 35 L71 50 L86 50 L86 60
         L110 60 L110 52 L125 52 L125 42 L135 42 L135 52 L150 52 L150 60
         L180 60 L180 50 L192 50 L192 40 L202 40 L202 50 L214 50 L214 60
         L240 60 L240 54 L252 54 L252 44 L262 44 L262 54 L274 54 L274 60
         L300 60 L300 52 L312 52 L312 42 L322 42 L322 52 L334 52 L334 60
         L360 60 L360 50 L375 50 L375 38 L385 38 L385 50 L400 50 L400 60
         L430 60 L430 54 L442 54 L442 44 L452 44 L452 54 L464 54 L464 60
         L490 60 L490 50 L505 50 L505 40 L515 40 L515 50 L530 50 L530 60
         L555 60 L555 52 L568 52 L568 42 L578 42 L578 52 L591 52 L591 60
         L620 60 L620 54 L632 54 L632 44 L642 44 L642 54 L654 54 L654 60
         L680 60 L680 50 L695 50 L695 38 L705 38 L705 50 L720 50 L720 60
         L748 60 L748 52 L760 52 L760 42 L770 42 L770 52 L782 52 L782 60
         L810 60 L810 54 L822 54 L822 44 L832 44 L832 54 L844 54 L844 60
         L870 60 L870 50 L885 50 L885 40 L895 40 L895 50 L910 50 L910 60
         L940 60 L940 54 L952 54 L952 44 L962 44 L962 54 L974 54 L974 60
         L1000 60 L1000 80 Z"
      fill="currentColor" className="text-surface-border"
    />
  </svg>
)

export default function Hero() {
  return (
    <section id="hero" className="relative flex flex-col bg-white" aria-label="416 Fix2Sell — Sell After You Fix Toronto">

      {/* Thin red top accent line */}
      <div className="h-1 bg-accent w-full" />

      {/* ── Main content ────────────────────────────────── */}
      <div className="relative flex flex-col items-center justify-center text-center flex-1 px-4 pt-20 pb-0" style={{ minHeight: 'calc(100svh - 4rem)' }}>

        {/* Eyebrow */}
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-accent" />
          <span className="text-ink-muted text-xs uppercase tracking-[0.25em] font-semibold">Toronto Pre-Sale Renovation</span>
          <span className="h-px w-8 bg-accent" />
        </div>

        {/* 416 + Fix2Sell badge */}
        <div className="relative inline-block mb-2">
          <span
            className="font-heading font-black leading-none text-ink select-none"
            style={{ fontSize: 'clamp(5.5rem, 22vw, 14rem)' }}
            aria-hidden="true"
          >
            416
          </span>
          <div
            className="absolute top-2 right-0 translate-x-1/2 bg-accent text-white rounded-full flex flex-col items-center justify-center shadow-card-lg"
            style={{ width: 'clamp(3rem, 7vw, 4.2rem)', height: 'clamp(3rem, 7vw, 4.2rem)' }}
          >
            <span className="font-heading font-black leading-none" style={{ fontSize: 'clamp(7px, 1.5vw, 11px)' }}>Fix2</span>
            <span className="font-heading font-black leading-none" style={{ fontSize: 'clamp(7px, 1.5vw, 11px)' }}>Sell</span>
          </div>
        </div>

        {/* Tagline */}
        <div className="flex items-center gap-3 sm:gap-5 mb-1">
          <span className="h-px w-8 sm:w-14 bg-accent" />
          <h1 className="font-heading font-black uppercase tracking-[0.22em] text-ink"
            style={{ fontSize: 'clamp(0.85rem, 3.2vw, 1.5rem)' }}>
            Sell After You Fix
          </h1>
          <span className="h-px w-8 sm:w-14 bg-accent" />
        </div>
        <p className="font-heading font-semibold uppercase tracking-[0.35em] text-ink-muted mb-8 text-xs sm:text-sm">
          — Toronto —
        </p>

        {/* Headline */}
        <p className="text-ink-muted max-w-xl mx-auto mb-8 leading-relaxed"
          style={{ fontSize: 'clamp(0.9rem, 2.2vw, 1.1rem)' }}>
          Most Toronto homes sell{' '}
          <strong className="text-ink font-bold">$40K–$120K below their real value</strong>
          {' '}— not because of the market, but because they were listed{' '}
          <em>before</em> they were ready.{' '}
          <span className="text-accent font-semibold">We fix that. Literally.</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <a href="#get-strategy" onClick={(e) => scrollTo(e, '#get-strategy')} className="btn-primary gap-2">
            Get My Fix Strategy <ArrowRight size={15} />
          </a>
          <a href="#how-it-works" onClick={(e) => scrollTo(e, '#how-it-works')} className="btn-outline gap-2">
            See How It Works
          </a>
        </div>

        {/* ── Stats — inside hero ────────────────────────── */}
        <div className="w-full max-w-2xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-surface-border border border-surface-border rounded-lg overflow-hidden bg-surface-alt mb-10">
          {STATS.map(({ value, label, sub }) => (
            <div key={label} className="flex flex-col items-center text-center px-3 py-5">
              <span className="font-heading font-black text-2xl sm:text-3xl text-accent leading-none">{value}</span>
              <span className="text-ink font-semibold text-[11px] sm:text-xs mt-1.5 leading-tight">{label}</span>
              <span className="text-ink-faint text-[10px] mt-0.5">{sub}</span>
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <a href="#get-strategy" onClick={(e) => scrollTo(e, '#get-strategy')}
          aria-label="Scroll down" className="text-ink-faint hover:text-accent transition-colors mb-6">
          <ChevronDown size={22} className="animate-bounce" />
        </a>

        {/* Skyline at bottom */}
        <div className="absolute bottom-0 inset-x-0 pointer-events-none">
          <Skyline />
        </div>
      </div>

      {/* ── Scrolling ticker ──────────────────────────────── */}
      <div className="bg-accent overflow-hidden py-3 select-none relative z-10" aria-hidden="true">
        <div className="ticker-track flex whitespace-nowrap">
          {TICKER_WORDS.map((word, i) => (
            <span key={i} className="inline-flex items-center gap-4 font-heading font-black text-white text-xs sm:text-sm uppercase tracking-widest px-6">
              {word}
              <span className="w-1.5 h-1.5 rounded-full bg-white/50 shrink-0" />
            </span>
          ))}
        </div>
      </div>

    </section>
  )
}
