import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink, Clock, TrendingUp } from 'lucide-react'
import { PROPERTIES } from '../data/properties'

function PropertyCard({ property }) {
  const { address, neighbourhood, salePrice, uplift, daysOnMarket, bedsBaths, sqft, services, brokerUrl, image } = property

  return (
    <article className="shrink-0 w-72 sm:w-80 bg-white rounded-lg border border-surface-border shadow-card overflow-hidden group hover:shadow-card-lg transition-shadow duration-200 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden h-44">
        <img
          src={image}
          alt={`${address} — sold by 416 Fix2Sell`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />

        {/* Uplift badge */}
        <div className="absolute top-3 left-3 bg-accent text-white text-xs font-black px-2.5 py-1 rounded">
          {uplift} sale uplift
        </div>

        {/* Days badge */}
        <div className="absolute top-3 right-3 bg-white/90 text-ink text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
          <Clock size={10} />
          {daysOnMarket}d on market
        </div>

        {/* Address overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <p className="font-heading font-bold text-sm text-white leading-tight">{address}</p>
          <p className="text-white/75 text-xs">{neighbourhood}</p>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-xs text-ink-muted">Sold for</p>
            <p className="font-heading font-black text-xl text-ink">{salePrice}</p>
          </div>
          <div className="text-right">
            <TrendingUp size={14} className="text-accent ml-auto mb-0.5" />
            <p className="text-xs text-ink-muted">{bedsBaths}</p>
            <p className="text-xs text-ink-muted">{sqft}</p>
          </div>
        </div>

        {/* Services applied */}
        <div className="flex flex-wrap gap-1 mb-4 flex-1 content-start">
          {services.map((s) => (
            <span key={s} className="text-[10px] bg-accent-light text-accent font-semibold px-2 py-0.5 rounded">
              {s}
            </span>
          ))}
        </div>

        <a
          href={brokerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 w-full text-xs font-bold text-accent border border-accent rounded py-2 hover:bg-accent hover:text-white transition-colors duration-200"
        >
          View Listing <ExternalLink size={11} />
        </a>
      </div>
    </article>
  )
}

export default function Properties() {
  const trackRef  = useRef(null)
  const [canLeft,  setCanLeft]  = useState(false)
  const [canRight, setCanRight] = useState(true)

  const CARD_W = 328 // card + gap

  const updateArrows = () => {
    if (!trackRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = trackRef.current
    setCanLeft(scrollLeft > 4)
    setCanRight(scrollLeft < scrollWidth - clientWidth - 4)
  }

  const scroll = (dir) => {
    if (!trackRef.current) return
    trackRef.current.scrollBy({ left: dir * CARD_W, behavior: 'smooth' })
  }

  return (
    <section id="properties" className="section-pad bg-surface-alt" aria-label="Sold homes carousel">
      <div className="container-wrap">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="eyebrow">Sold by 416 Fix2Sell</span>
            <div className="red-rule" />
            <h2 className="section-title">Homes we've transformed & sold</h2>
            <p className="section-sub max-w-xl">
              Every listing below was renovated by our team before going to market.
              Click any card to view the full listing and verified sale price.
            </p>
          </div>

          {/* Arrow controls */}
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => scroll(-1)}
              disabled={!canLeft}
              aria-label="Previous properties"
              className="w-10 h-10 rounded-full border-2 border-ink flex items-center justify-center
                         disabled:opacity-25 hover:bg-ink hover:text-white transition-colors duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll(1)}
              disabled={!canRight}
              aria-label="Next properties"
              className="w-10 h-10 rounded-full border-2 border-ink flex items-center justify-center
                         disabled:opacity-25 hover:bg-ink hover:text-white transition-colors duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Scroll track */}
        <div
          ref={trackRef}
          onScroll={updateArrows}
          className="flex items-stretch gap-4 overflow-x-auto pb-4 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {PROPERTIES.map((p, i) => (
            <motion.div
              key={p.id}
              className="flex"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <PropertyCard property={p} />
            </motion.div>
          ))}
        </div>

        {/* Scroll hint on mobile */}
        <p className="text-center text-xs text-ink-faint mt-3 sm:hidden">
          Swipe to see more →
        </p>
      </div>
    </section>
  )
}
