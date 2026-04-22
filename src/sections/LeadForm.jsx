import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Send } from 'lucide-react'

const INITIAL = { name: '', phone: '', address: '', timeline: '' }

export default function LeadForm() {
  const [form,    setForm]    = useState(INITIAL)
  const [sent,    setSent]    = useState(false)
  const [loading, setLoading] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    // TODO: replace with real API/form submission
    setTimeout(() => { setLoading(false); setSent(true) }, 1000)
  }

  return (
    <section id="get-strategy" className="bg-white border-b border-surface-border" aria-label="Get your Fix Strategy">
      <div className="container-wrap py-10 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 items-center">

          {/* Left — headline */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <span className="eyebrow">Free — No Obligation</span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-ink leading-tight mt-2 mb-4">
              Get your personalised<br />
              <span className="text-accent">Fix Strategy</span> today
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed mb-6 max-w-md">
              Tell us your address and we'll assess exactly which fixes will maximise your
              Toronto sale price — delivered to you within 24 hours.
            </p>

            <ul className="space-y-2.5">
              {[
                'Free property assessment — $0 cost',
                'ROI estimate for every recommended fix',
                'Response within 24 hours',
                '$0 upfront on qualifying homes',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 size={15} className="text-accent shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            {sent ? (
              <div className="flex flex-col items-center text-center py-10 gap-4 bg-surface-alt rounded-lg border border-surface-border">
                <div className="w-14 h-14 bg-accent-light rounded-full flex items-center justify-center">
                  <CheckCircle2 size={28} className="text-accent" />
                </div>
                <h3 className="font-heading font-bold text-lg text-ink">You're on your way to selling for more!</h3>
                <p className="text-sm text-ink-muted max-w-xs">
                  Manish will personally review your property and reach out within 24 hours.
                </p>
                <button
                  onClick={() => { setForm(INITIAL); setSent(false) }}
                  className="text-xs text-accent font-semibold underline"
                >
                  Submit another property
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="bg-surface-alt rounded-lg border border-surface-border p-6 sm:p-7 space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-ink mb-1.5" htmlFor="lf-name">Your Name *</label>
                    <input
                      id="lf-name" name="name" type="text" required
                      value={form.name} onChange={handle}
                      placeholder="Jane Smith"
                      className="w-full bg-white border border-surface-border rounded-lg px-4 py-3 text-sm text-ink placeholder-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink mb-1.5" htmlFor="lf-phone">Phone Number *</label>
                    <input
                      id="lf-phone" name="phone" type="tel" required
                      value={form.phone} onChange={handle}
                      placeholder="416-555-0100"
                      className="w-full bg-white border border-surface-border rounded-lg px-4 py-3 text-sm text-ink placeholder-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5" htmlFor="lf-address">Property Address *</label>
                  <input
                    id="lf-address" name="address" type="text" required
                    value={form.address} onChange={handle}
                    placeholder="123 Danforth Ave, Toronto, ON"
                    className="w-full bg-white border border-surface-border rounded-lg px-4 py-3 text-sm text-ink placeholder-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5" htmlFor="lf-timeline">When are you looking to list?</label>
                  <select
                    id="lf-timeline" name="timeline"
                    value={form.timeline} onChange={handle}
                    className="w-full bg-white border border-surface-border rounded-lg px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                  >
                    <option value="">Select timeline</option>
                    <option value="1month">Within 1 month</option>
                    <option value="3months">1–3 months</option>
                    <option value="6months">3–6 months</option>
                    <option value="exploring">Just exploring</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full gap-2 disabled:opacity-60"
                >
                  {loading ? 'Sending...' : <><Send size={14} /> Get My Fix Strategy <ArrowRight size={14} /></>}
                </button>

                <p className="text-xs text-center text-ink-faint">
                  No spam. Manish responds personally within 24 hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
