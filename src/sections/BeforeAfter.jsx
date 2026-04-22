import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const SLIDES = [
  {
    label: 'Bathroom, Kitchen and Flooring Transformation',
    before: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=70',
    after:  'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=70',
    stats: [
      { value: '$9,800',  label: 'Investment'     },
      { value: '$47,000', label: 'Value Increase'  },
      { value: '14 days', label: 'To Sell'         },
    ],
  },
  {
    label: 'Kitchen Refresh and Staging',
    before: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=70',
    after:  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=70',
    stats: [
      { value: '$18,500',  label: 'Investment'     },
      { value: '$127,000', label: 'Value Increase'  },
      { value: '4 days',   label: 'To Sell'         },
    ],
  },
  {
    label: 'Full Living Room and Floor Renovation',
    before: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=70',
    after:  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=70',
    stats: [
      { value: '$15,000', label: 'Investment'     },
      { value: '$81,000', label: 'Value Increase'  },
      { value: '8 days',  label: 'To Sell'         },
    ],
  },
  {
    label: 'Exterior Curb Appeal and Paint',
    before: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=70',
    after:  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=70',
    stats: [
      { value: '$11,200', label: 'Investment'     },
      { value: '$54,000', label: 'Value Increase'  },
      { value: '6 days',  label: 'To Sell'         },
    ],
  },
]

const AUTO_INTERVAL = 3000

export default function BeforeAfter() {
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1))

  useEffect(() => {
    const id = setInterval(next, AUTO_INTERVAL)
    return () => clearInterval(id)
  }, [])

  const slide = SLIDES[index]

  return (
    <section className="section-pad bg-white" aria-label="Before and after transformations">
      <div className="container-wrap">

        {/* Header */}
        <div className="text-center mb-10">
          <span className="eyebrow">Real Projects, Real People and Real Results</span>
          <div className="red-rule block mx-auto" />
          <h2 className="section-title">Strategic renovations that dramatically increase home value</h2>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
            >
              {/* Before / After images */}
              <div className="grid grid-cols-2 gap-3 rounded-xl overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <img
                    src={slide.before}
                    alt="Before renovation"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-ink text-white text-xs font-bold px-3 py-1 rounded-full">
                    Before
                  </span>
                </div>
                <div className="relative aspect-[4/3]">
                  <img
                    src={slide.after}
                    alt="After renovation"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                    After
                  </span>
                </div>
              </div>

              {/* Label */}
              <p className="text-center font-bold text-sm text-ink mt-5 mb-4">{slide.label}</p>

              {/* Stats */}
              <div className="flex justify-center gap-12">
                {slide.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-heading font-black text-2xl text-accent leading-none">{stat.value}</p>
                    <p className="text-xs text-ink-faint mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Arrow buttons — overlaid on image area */}
          <button
            onClick={prev}
            aria-label="Previous transformation"
            className="absolute top-[calc(50%-60px)] -left-5 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-surface-border shadow-card flex items-center justify-center hover:bg-ink hover:text-white transition-colors duration-200 z-10"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label="Next transformation"
            className="absolute top-[calc(50%-60px)] -right-5 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-surface-border shadow-card flex items-center justify-center hover:bg-ink hover:text-white transition-colors duration-200 z-10"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`rounded-full transition-all duration-200 ${
                index === i ? 'w-6 h-2 bg-accent' : 'w-2 h-2 bg-surface-border'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
