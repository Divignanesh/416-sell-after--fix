import { motion } from 'framer-motion'
import { XCircle, CheckCircle2 } from 'lucide-react'

const MANISH_PHOTO = 'https://media.base44.com/images/public/69e2a82e3ba76a81dd34f3a5/9f0a5ba57_SelfPhoto.jpg'

const PAIN_POINTS = [
  'Buyers low-ball homes that look dated or unmaintained',
  "Agents push you to list fast — before you're ready",
  "You don't have time to manage contractors and trades",
  "You don't know which fixes will actually return money",
  'Renovation costs feel too risky when selling',
]

const WINS = [
  'We identify every high-ROI fix for your specific home',
  'We manage every trade — you do nothing',
  'Most homes are listing-ready in 14–21 days',
  '$0 upfront on select homes — settle at closing',
  'Average Toronto client nets $40K–$120K more',
]

export default function Problem() {
  return (
    <>
      {/* ── Quote section (Manish) ──────────────────────────── */}
      <section className="bg-ink overflow-hidden" aria-label="Manish Sachdev — Fix2Sell philosophy">
        <div className="flex flex-col lg:flex-row" style={{ minHeight: '480px' }}>

          {/* Photo — exactly half, desaturated, fully fitted */}
          <div className="relative w-full lg:w-1/2 shrink-0" style={{ minHeight: '320px' }}>
            <img
              src={MANISH_PHOTO}
              alt="Manish Sachdev — Fix2Sell Strategist, MS Realty Toronto"
              className="w-full h-full object-cover object-center"
              style={{
                display: 'block',
                filter: 'grayscale(100%) contrast(1.08) brightness(0.92)',
                position: 'absolute', inset: 0,
              }}
            />
            {/* subtle dark vignette on right edge to blend into black */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(90deg, transparent 60%, rgba(10,10,10,0.7) 100%)' }}
            />
          </div>

          {/* Quote — pure black right half */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="w-full lg:w-1/2 bg-ink flex flex-col justify-center px-8 py-14 lg:px-16"
          >
            <div className="text-accent font-heading font-black leading-none mb-5" style={{ fontSize: '3.5rem' }} aria-hidden="true">
              &ldquo;&ldquo;
            </div>

            <blockquote>
              <p className="font-heading font-black text-white leading-snug mb-8"
                style={{ fontSize: 'clamp(1.15rem, 2.4vw, 1.75rem)' }}>
                Renovation uncertainty scares buyers. Remove the uncertainty, remove the discount.
                {' '}That&apos;s the entire strategy.
              </p>
              <footer>
                <div className="w-10 h-0.5 bg-accent mb-4" />
                <p className="font-heading font-bold text-sm text-white uppercase tracking-widest">
                  Manish Sachdev
                </p>
                <p className="text-xs text-white/50 uppercase tracking-widest mt-1">
                  MS Realty · Toronto
                </p>
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* ── Problem / Solution comparison ──────────────────── */}
      <section className="section-pad bg-white" aria-label="The problem Fix2Sell solves">
        <div className="container-wrap">
          <div className="text-center mb-12">
            <span className="eyebrow">The Real Problem</span>
            <div className="red-rule block mx-auto" />
            <h2 className="section-title max-w-2xl mx-auto">
              Toronto homes leave money on the table — every single day
            </h2>
            <p className="section-sub mx-auto">
              The 416 market is competitive. A move-in-ready home sells for dramatically
              more than one that doesn&apos;t — yet most sellers list before they&apos;re ready.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-surface-alt border border-surface-border rounded-lg p-7"
            >
              <div className="flex items-center gap-2 mb-5">
                <XCircle size={20} className="text-accent" />
                <h3 className="font-heading font-bold text-base text-ink">Without Fix2Sell</h3>
              </div>
              <ul className="space-y-3">
                {PAIN_POINTS.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-ink-muted">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-ink text-white rounded-lg p-7"
            >
              <div className="flex items-center gap-2 mb-5">
                <CheckCircle2 size={20} className="text-accent" />
                <h3 className="font-heading font-bold text-base text-white">With 416 Fix2Sell</h3>
              </div>
              <ul className="space-y-3">
                {WINS.map((win) => (
                  <li key={win} className="flex items-start gap-3 text-sm text-white/75">
                    <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                    {win}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
