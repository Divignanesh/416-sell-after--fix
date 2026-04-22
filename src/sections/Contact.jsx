import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'

const INITIAL = { name: '', email: '', phone: '', address: '', message: '', timeline: '' }

export default function Contact() {
  const [form,    setForm]    = useState(INITIAL)
  const [sent,    setSent]    = useState(false)
  const [loading, setLoading] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Replace this timeout with your actual form submission / API call
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 1200)
  }

  return (
    <section id="contact" className="section-pad bg-surface-alt" aria-label="Contact 416 Fix2Sell">
      <div className="container-wrap">
        <div className="text-center mb-12">
          <span className="eyebrow">Get Started</span>
          <div className="red-rule block mx-auto" />
          <h2 className="section-title">Book your free property assessment</h2>
          <p className="section-sub mx-auto">
            Tell us about your home and we'll come back within 24 hours with your personalized
            Fix Strategy — at no cost and no obligation.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">

          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <h3 className="font-heading font-bold text-lg text-ink mb-5">Get in touch</h3>

              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-accent-light rounded-lg flex items-center justify-center shrink-0">
                    <Phone size={15} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted mb-0.5">Call us</p>
                    <a href="tel:+14161234567" className="font-semibold text-sm text-ink hover:text-accent transition-colors">
                      416-123-4567
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-accent-light rounded-lg flex items-center justify-center shrink-0">
                    <Mail size={15} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted mb-0.5">Email us</p>
                    <a href="mailto:info@416fix2sell.ca" className="font-semibold text-sm text-ink hover:text-accent transition-colors">
                      info@416fix2sell.ca
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-accent-light rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={15} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-muted mb-0.5">Service area</p>
                    <p className="font-semibold text-sm text-ink">All Toronto 416 Neighbourhoods</p>
                    <p className="text-xs text-ink-muted">North York · Scarborough · Etobicoke · East York & all 416 postal codes</p>
                  </div>
                </li>
              </ul>

              {/* Hours */}
              <div className="mt-7 bg-ink rounded-lg p-5">
                <p className="font-heading font-bold text-sm text-white mb-3">Office Hours</p>
                <div className="space-y-1.5 text-xs text-white/60">
                  <div className="flex justify-between"><span>Monday – Friday</span><span className="text-white">8:00 AM – 7:00 PM</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span className="text-white">9:00 AM – 4:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span>By appointment</span></div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 gap-4">
                <div className="w-16 h-16 bg-accent-light rounded-full flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-accent" />
                </div>
                <h3 className="font-heading font-bold text-xl text-ink">Assessment request received!</h3>
                <p className="text-sm text-ink-muted max-w-sm">
                  We'll review your property details and reach out within 24 hours with your
                  personalized Fix Strategy.
                </p>
                <button
                  onClick={() => { setForm(INITIAL); setSent(false) }}
                  className="btn-outline text-xs mt-2"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="bg-white rounded-lg border border-surface-border p-7 space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5" htmlFor="name">Full Name *</label>
                    <input
                      id="name" name="name" type="text" required
                      value={form.name} onChange={handle}
                      placeholder="Jane Smith"
                      className="w-full border border-surface-border rounded-lg px-4 py-3 text-sm text-ink placeholder-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5" htmlFor="email">Email Address *</label>
                    <input
                      id="email" name="email" type="email" required
                      value={form.email} onChange={handle}
                      placeholder="jane@email.com"
                      className="w-full border border-surface-border rounded-lg px-4 py-3 text-sm text-ink placeholder-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5" htmlFor="phone">Phone Number</label>
                    <input
                      id="phone" name="phone" type="tel"
                      value={form.phone} onChange={handle}
                      placeholder="416-555-0100"
                      className="w-full border border-surface-border rounded-lg px-4 py-3 text-sm text-ink placeholder-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5" htmlFor="timeline">Listing Timeline</label>
                    <select
                      id="timeline" name="timeline"
                      value={form.timeline} onChange={handle}
                      className="w-full border border-surface-border rounded-lg px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                    >
                      <option value="">Select timeline</option>
                      <option value="1month">Within 1 month</option>
                      <option value="3months">1–3 months</option>
                      <option value="6months">3–6 months</option>
                      <option value="exploring">Just exploring</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink mb-1.5" htmlFor="address">Property Address *</label>
                  <input
                    id="address" name="address" type="text" required
                    value={form.address} onChange={handle}
                    placeholder="123 Main St, Toronto, ON"
                    className="w-full border border-surface-border rounded-lg px-4 py-3 text-sm text-ink placeholder-ink-faint focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink mb-1.5" htmlFor="message">Tell us about your home</label>
                  <textarea
                    id="message" name="message" rows={3}
                    value={form.message} onChange={handle}
                    placeholder="Any details about the current condition, renovations you've been thinking about, or questions..."
                    className="w-full border border-surface-border rounded-lg px-4 py-3 text-sm text-ink placeholder-ink-faint resize-none focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full gap-2 disabled:opacity-60"
                >
                  {loading ? 'Sending...' : <>Get My Free Fix Strategy <Send size={15} /></>}
                </button>

                <p className="text-xs text-center text-ink-faint">
                  No spam, no obligation. We'll respond within 24 hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
