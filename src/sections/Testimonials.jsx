import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:  'We got $127,000 more than the agent expected. The kitchen refresh and staging made the whole difference. Manish knew exactly what buyers in Leslieville want.',
    name:   'Sarah M.',
    area:   'Leslieville, Toronto',
    uplift: '+10.8%',
  },
  {
    quote:  'I was skeptical about spending money before selling. Ended up netting $94K more than my neighbour who listed as-is the same week. The numbers speak for themselves.',
    name:   'James T.',
    area:   'North York, Toronto',
    uplift: '+11.2%',
  },
  {
    quote:  "They finished in 17 days and I didn't have to do anything. Listed on Thursday, sold by Monday at 12% over asking. Best decision I made in the whole selling process.",
    name:   'Priya K.',
    area:   'East York, Toronto',
    uplift: '+12.0%',
  },
  {
    quote:  "Manish assessed our place in 45 minutes and had a plan that same day. The $0 upfront option made it a no-brainer. We sold for $81K over our original ask.",
    name:   'David & Lisa R.',
    area:   'Roncesvalles, Toronto',
    uplift: '+9.6%',
  },
  {
    quote:  'Other agents told us to just list it. Manish convinced us to do the bathroom and floors first. Sold in 8 days, way above what anyone predicted.',
    name:   'Chen W.',
    area:   'Scarborough, Toronto',
    uplift: '+11.9%',
  },
  {
    quote:  "The staging alone got us three competing offers. When you're in the 416, presentation is everything. Fix2Sell understood that better than anyone.",
    name:   'Amanda F.',
    area:   'The Annex, Toronto',
    uplift: '+10.4%',
  },
]

function TestimonialCard({ quote, name, area, uplift }) {
  return (
    <article className="shrink-0 w-[min(88vw,380px)] bg-white border border-surface-border rounded-lg p-7 flex flex-col shadow-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={13} className="text-accent fill-accent" />
          ))}
        </div>
        <Quote size={22} className="text-accent/20 shrink-0" />
      </div>

      <p className="text-sm text-ink-muted leading-relaxed flex-1 mb-6 italic">
        &ldquo;{quote}&rdquo;
      </p>

      <footer className="flex items-end justify-between border-t border-surface-border pt-4">
        <div>
          <p className="font-bold text-sm text-ink">{name}</p>
          <p className="text-xs text-ink-faint mt-0.5">{area}</p>
        </div>
        <span className="font-heading font-black text-xl text-accent">{uplift}</span>
      </footer>
    </article>
  )
}

export default function Testimonials() {
  const trackRef  = useRef(null)
  const [canLeft,  setCanLeft]  = useState(false)
  const [canRight, setCanRight] = useState(true)
  const [active,   setActive]   = useState(0)

  const CARD_W = 400

  const updateState = () => {
    const el = trackRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
    // estimate active index
    setActive(Math.round(el.scrollLeft / CARD_W))
  }

  const scroll = (dir) => {
    trackRef.current?.scrollBy({ left: dir * CARD_W, behavior: 'smooth' })
  }

  // Auto-advance every 5 s
  useEffect(() => {
    const id = setInterval(() => {
      const el = trackRef.current
      if (!el) return
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4
      el.scrollBy({ left: atEnd ? -el.scrollWidth : CARD_W, behavior: 'smooth' })
    }, 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="testimonials" className="section-pad bg-surface-alt overflow-hidden" aria-label="Client testimonials">
      <div className="container-wrap">

        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="eyebrow">What Clients Say</span>
            <div className="red-rule" />
            <h2 className="section-title">Real Toronto homeowners. Real results.</h2>
            <p className="section-sub max-w-xl">
              Every review is from a 416-area homeowner who fixed before they listed.
            </p>
          </div>

          {/* Arrow controls */}
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => scroll(-1)}
              disabled={!canLeft}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border-2 border-ink flex items-center justify-center disabled:opacity-25 hover:bg-ink hover:text-white transition-colors duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll(1)}
              disabled={!canRight}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border-2 border-ink flex items-center justify-center disabled:opacity-25 hover:bg-ink hover:text-white transition-colors duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel track */}
        <div
          ref={trackRef}
          onScroll={updateState}
          className="flex gap-5 overflow-x-auto pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <TestimonialCard {...t} />
            </motion.div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => trackRef.current?.scrollTo({ left: i * CARD_W, behavior: 'smooth' })}
              className={`rounded-full transition-all duration-200 ${
                active === i ? 'w-6 h-2 bg-accent' : 'w-2 h-2 bg-surface-border'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
