import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { FAQS } from '../data/faqs'

function FAQItem({ q, a, isOpen, toggle }) {
  return (
    <div className="border-b border-surface-border last:border-0">
      <button
        onClick={toggle}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className={`font-semibold text-sm sm:text-base leading-snug transition-colors duration-150 ${isOpen ? 'text-accent' : 'text-ink group-hover:text-accent'}`}>
          {q}
        </span>
        <span className="shrink-0 mt-0.5">
          {isOpen
            ? <Minus size={16} className="text-accent" />
            : <Plus  size={16} className="text-ink-muted group-hover:text-accent transition-colors" />
          }
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="text-sm text-ink-muted leading-relaxed pb-5">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className="section-pad bg-white" aria-label="Frequently asked questions">
      <div className="container-wrap">
        <div className="text-center mb-12">
          <span className="eyebrow">FAQ</span>
          <div className="red-rule block mx-auto" />
          <h2 className="section-title">Common questions about 416 Fix2Sell</h2>
          <p className="section-sub mx-auto">
            Everything Toronto homeowners ask us before booking an assessment.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {FAQS.map(({ q, a }, i) => (
            <FAQItem
              key={i}
              q={q}
              a={a}
              isOpen={openIdx === i}
              toggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-ink-muted mb-4">Still have questions? We're happy to talk.</p>
          <a
            href="tel:+14161234567"
            className="btn-outline"
          >
            Call 416-123-4567
          </a>
        </div>
      </div>
    </section>
  )
}
