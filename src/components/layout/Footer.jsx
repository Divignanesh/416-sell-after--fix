import { Phone, Mail, MapPin } from 'lucide-react'
import Logo from '../ui/Logo'

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
)

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const scrollTo = (e, href) => {
  e.preventDefault()
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const FOOTER_LINKS = [
  { label: 'Services',     href: '#services'    },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Sold Homes',   href: '#properties'  },
  { label: 'Why Us',       href: '#why-us'      },
  { label: 'FAQ',          href: '#faq'         },
  { label: 'Contact',      href: '#contact'     },
]

const NEIGHBOURHOODS = [
  'North York', 'Scarborough', 'Etobicoke', 'East York',
  'Leslieville', 'Roncesvalles', 'The Annex', 'Riverdale',
  'Leaside', 'Forest Hill', 'The Beaches', 'Danforth',
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white" aria-label="Site footer">

      {/* CTA band */}
      <div className="bg-accent">
        <div className="container-wrap py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-heading font-bold text-xl text-white leading-tight">
              Ready to sell your Toronto home for more?
            </p>
            <p className="text-white/80 text-sm mt-1">Book a free property assessment — no obligation.</p>
          </div>
          <a
            href="#contact"
            onClick={(e) => scrollTo(e, '#contact')}
            className="btn-outline-white shrink-0 text-xs"
          >
            Get My Fix Strategy
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-wrap py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand col */}
        <div className="lg:col-span-1">
          <a href="#hero" onClick={(e) => scrollTo(e, '#hero')} className="inline-block mb-4 bg-white rounded-lg px-3 py-2">
            <Logo size="md" />
          </a>
          <p className="text-white/60 text-sm leading-relaxed">
            Toronto's pre-sale renovation experts. We fix your home, you sell for more.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="https://www.instagram.com/416fix2sell" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/50 hover:text-accent transition-colors"><InstagramIcon /></a>
            <a href="https://www.facebook.com/416fix2sell"  target="_blank" rel="noopener noreferrer" aria-label="Facebook"  className="text-white/50 hover:text-accent transition-colors"><FacebookIcon /></a>
            <a href="https://www.linkedin.com/company/416fix2sell" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"  className="text-white/50 hover:text-accent transition-colors"><LinkedInIcon /></a>
          </div>

          {/* Presented By — MS Realty */}
          <div className="mt-7 pt-6 border-t border-white/10">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3">Presented By</p>
            <div className="inline-flex items-center bg-white rounded-lg px-3 py-2">
              <img
                src="https://media.base44.com/images/public/user_693b3d6eb0e4ba4e538e0883/8461a2de0_edc1d778-47c4-4233-a67f-77d17366b2d5.jpeg"
                alt="MS Realty — Authenticity Is Perpetual"
                style={{ height: 36, width: 'auto' }}
              />
            </div>
            <p className="text-xs text-white/40 italic mt-2">Authenticity Is Perpetual.</p>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-white/40 mb-4">Quick Links</h3>
          <ul className="space-y-2.5">
            {FOOTER_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => scrollTo(e, href)}
                  className="text-sm text-white/70 hover:text-accent transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Neighbourhoods */}
        <div>
          <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-white/40 mb-4">We Serve</h3>
          <ul className="space-y-2">
            {NEIGHBOURHOODS.map((n) => (
              <li key={n} className="text-sm text-white/60">{n}</li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-heading font-bold text-sm uppercase tracking-widest text-white/40 mb-4">Contact</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5">
              <Phone size={15} className="text-accent shrink-0 mt-0.5" />
              <a href="tel:+14161234567" className="text-sm text-white/70 hover:text-accent transition-colors">416-123-4567</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail size={15} className="text-accent shrink-0 mt-0.5" />
              <a href="mailto:info@416fix2sell.ca" className="text-sm text-white/70 hover:text-accent transition-colors">info@416fix2sell.ca</a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="text-accent shrink-0 mt-0.5" />
              <span className="text-sm text-white/60">Toronto, Ontario<br />M5X 1A9 (416 Region)</span>
            </li>
          </ul>
          <div className="mt-5 text-xs text-white/30 leading-relaxed">
            Mon–Fri 8am–7pm<br />Sat 9am–4pm
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/30">
          <span>© {new Date().getFullYear()} 416 Fix2Sell. All rights reserved.</span>
          <span>Serving all Toronto 416 neighbourhoods.</span>
        </div>
      </div>
    </footer>
  )
}
