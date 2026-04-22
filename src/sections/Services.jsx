import { motion } from 'framer-motion'
import { SERVICES } from '../data/services'

const scrollTo = (e, href) => {
  e.preventDefault()
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Services() {
  return (
    <section id="services" className="section-pad bg-surface-alt" aria-label="Our services">
      <div className="container-wrap">
        <div className="text-center mb-12">
          <span className="eyebrow">What We Fix</span>
          <div className="red-rule block mx-auto" />
          <h2 className="section-title">
            Every service that adds value — nothing that doesn't
          </h2>
          <p className="section-sub mx-auto">
            We only recommend work that moves the needle on your sale price.
            No fluff, no unnecessary renovations — just targeted, high-ROI improvements.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map(({ icon: Icon, title, roi, desc }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="card group flex flex-col"
            >
              <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center mb-4 group-hover:bg-accent transition-colors duration-200">
                <Icon size={18} className="text-accent group-hover:text-white transition-colors duration-200" />
              </div>
              <h3 className="font-heading font-bold text-base text-ink mb-1">{title}</h3>
              <span className="text-xs font-bold text-accent mb-3">{roi}</span>
              <p className="text-sm text-ink-muted leading-relaxed flex-1">{desc}</p>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            onClick={(e) => scrollTo(e, '#contact')}
            className="btn-primary"
          >
            Get My Free Assessment
          </a>
        </div>
      </div>
    </section>
  )
}
