import { motion } from 'framer-motion'

const STATS = [
  { value: '+11.4%', label: 'Avg. Sale Uplift',         note: 'vs. listing as-is' },
  { value: '$0',     label: 'Upfront (Select Homes)',   note: 'pay at closing'    },
  { value: '14',     label: 'Avg. Days on Market',      note: 'after renovation'  },
  { value: '200+',   label: 'Toronto Homes Sold',       note: 'in the 416'        },
]

export default function StatsBar() {
  return (
    <section
      id="stats"
      className="bg-surface-alt border-y border-surface-border"
      aria-label="Key statistics"
    >
      <div className="container-wrap py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-surface-border">
          {STATS.map(({ value, label, note }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col items-center text-center px-4"
            >
              <span className="font-heading font-black text-3xl sm:text-4xl text-accent leading-none">
                {value}
              </span>
              <span className="font-semibold text-sm text-ink mt-1">{label}</span>
              <span className="text-xs text-ink-faint mt-0.5">{note}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
