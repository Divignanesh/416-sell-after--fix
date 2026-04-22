import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import Logo from '../ui/Logo'

const NAV_LINKS = [
  { label: 'Services',     href: '#services'     },
  { label: 'How It Works', href: '#how-it-works'  },
  { label: 'Sold Homes',   href: '#properties'    },
  { label: 'Why Us',       href: '#why-us'        },
  { label: 'FAQ',          href: '#faq'           },
]

const scrollTo = (e, href) => {
  e.preventDefault()
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Navbar() {
  const [open,      setOpen]      = useState(false)
  const [scrolled,  setScrolled]  = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white border-b border-surface-border shadow-card' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container-wrap">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => scrollTo(e, '#hero')}
            className="no-underline"
            aria-label="416 Fix2Sell — Home"
          >
            <Logo size="sm" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => scrollTo(e, href)}
                className="text-sm font-medium text-ink-soft hover:text-accent transition-colors duration-150"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+14161234567"
              className="flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent transition-colors"
            >
              <Phone size={14} />
              416-123-4567
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, '#contact')}
              className="btn-primary text-xs px-5 py-2.5"
            >
              Get My Fix Strategy
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-ink"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-white border-t border-surface-border">
          <nav className="container-wrap py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => { scrollTo(e, href); close() }}
                className="py-3 text-sm font-medium text-ink-soft hover:text-accent border-b border-surface-border last:border-0"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => { scrollTo(e, '#contact'); close() }}
              className="btn-primary mt-4 text-xs"
            >
              Get My Fix Strategy
            </a>
            <a
              href="tel:+14161234567"
              className="flex items-center justify-center gap-2 mt-2 text-sm font-semibold text-ink"
            >
              <Phone size={14} />
              416-123-4567
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
