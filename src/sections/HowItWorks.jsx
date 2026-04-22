import { motion } from 'framer-motion'
import { ClipboardList, Wrench, TrendingUp, DollarSign } from 'lucide-react'

const STEPS = [
  {
    num:   '01',
    icon:  ClipboardList,
    title: 'Free Property Assessment',
    desc:  'We walk through your home and identify every fix that will increase your sale price. You get a prioritized list with projected ROI for each improvement — within 24 hours.',
  },
  {
    num:   '02',
    icon:  Wrench,
    title: 'We Handle Everything',
    desc:  "Our team manages all the trades — kitchen, bathroom, painting, flooring, staging, curb appeal. You don't coordinate a single contractor. We deliver on time, every time.",
  },
  {
    num:   '03',
    icon:  TrendingUp,
    title: 'List Looking Incredible',
    desc:  'Your home hits the market looking its absolute best. Professional photos, staged rooms, fresh finishes. Buyers compete. Offers come in above asking.',
  },
  {
    num:   '04',
    icon:  DollarSign,
    title: 'Sell for More, Pay at Closing',
    desc:  'You sell for 8–11% more than you would have listing as-is. On qualifying homes, renovation costs are deducted at closing — zero out-of-pocket, maximum return.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad bg-white" aria-label="How it works">
      <div className="container-wrap">
        <div className="text-center mb-14">
          <span className="eyebrow">The Process</span>
          <div className="red-rule block mx-auto" />
          <h2 className="section-title">How 416 Fix2Sell works</h2>
          <p className="section-sub mx-auto">
            Four steps. Zero stress. A sale price you'll actually be proud of.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-surface-border z-0" style={{ top: '2.5rem' }} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {STEPS.map(({ num, icon: Icon, title, desc }, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-5 shadow-card-lg">
                  <Icon size={24} className="text-white" />
                </div>
                <span className="font-heading font-black text-xs text-accent tracking-widest mb-2">{num}</span>
                <h3 className="font-heading font-bold text-base text-ink mb-3">{title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 bg-ink rounded-lg p-8 lg:p-12 text-center"
        >
          <h3 className="font-heading font-bold text-2xl text-white mb-3">
            Most projects are listing-ready in <span className="text-accent">14–21 days</span>
          </h3>
          <p className="text-white/60 text-sm max-w-xl mx-auto mb-6">
            We work around your timeline. Whether you need to list in three weeks or three months,
            we build a plan that works for you.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-primary"
          >
            Start My Assessment
          </a>
        </motion.div>
      </div>
    </section>
  )
}
