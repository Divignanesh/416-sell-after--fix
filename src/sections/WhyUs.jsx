import { motion } from 'framer-motion'
import { ShieldCheck, Clock, Banknote, Users, BarChart3, Star } from 'lucide-react' // Star kept for icon only

const REASONS = [
  {
    icon:  ShieldCheck,
    title: 'Fully Managed, Zero Stress',
    desc:  'We handle every trade, every permit, every inspection. You don\'t talk to a single contractor — that\'s our job.',
  },
  {
    icon:  Banknote,
    title: '$0 Upfront on Select Homes',
    desc:  'Qualifying homeowners pay nothing until closing. Renovation costs come out of sale proceeds — not your pocket.',
  },
  {
    icon:  Clock,
    title: 'Ready in 14–21 Days',
    desc:  'We work fast without cutting corners. Most projects are market-ready in under three weeks.',
  },
  {
    icon:  BarChart3,
    title: 'Data-Driven ROI Focus',
    desc:  'We use current 416 MLS data to select only the renovations that return more than they cost in your specific neighbourhood.',
  },
  {
    icon:  Users,
    title: 'Real Estate Agent Partners',
    desc:  'We work seamlessly with your existing agent or connect you with our trusted Toronto agent network.',
  },
  {
    icon:  Star,
    title: 'Proven 416 Results',
    desc:  'Over 200 Toronto homes sold with an average 11.4% uplift. Our track record is your guarantee.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="section-pad bg-ink" aria-label="Why choose 416 Fix2Sell">
      <div className="container-wrap">
        <div className="text-center mb-12">
          <span className="eyebrow text-accent">Why Fix2Sell</span>
          <div className="red-rule block mx-auto" />
          <h2 className="section-title text-white">Why Toronto sellers choose us</h2>
          <p className="section-sub text-white/60 mx-auto">
            There are other renovation companies in the 416. Here's why homeowners consistently
            choose 416 Fix2Sell when it matters most.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="border border-white/10 rounded-lg p-6 hover:border-accent/50 transition-colors duration-200 group"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors duration-200">
                <Icon size={18} className="text-accent group-hover:text-white transition-colors duration-200" />
              </div>
              <h3 className="font-heading font-bold text-base text-white mb-2">{title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
