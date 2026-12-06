import { useState, useEffect } from 'react'
import { Menu, X, Phone, MessageCircle, SlidersHorizontal } from 'lucide-react'
import { getActivePhone, getWhatsAppUrl } from '../data/cafeConfig'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export function ClubO7Logo({ compact = false }) {
  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="CLUB O7 CAFE Home"
    >
      {/* Monogram inspired by the green CLUB O7 grass wall sign */}
      <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#84977B]/60 bg-[#1c4a3d] shadow-md transition-transform duration-300 group-hover:scale-105">
        <span className="font-display text-2xl leading-none tracking-wider text-[#A94F2D] drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)]">
          O7
        </span>
        <span
          className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#D4A640] ring-2 ring-[#173D32]"
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl tracking-wider text-[#F1E9D9] sm:text-[26px]">
          CLUB <span className="text-[#A94F2D]">O7</span> CAFE
        </span>
        {!compact && (
          <span className="font-condensed text-[11px] font-semibold tracking-[0.22em] text-[#D4A640] uppercase">
            Powai Naka • Satara
          </span>
        )}
      </span>
    </a>
  )
}

export default function Navbar({ config, onOpenOwnerConfig }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const activePhone = getActivePhone(config)
  const whatsappUrl = getWhatsAppUrl(config)

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#173D32]/95 shadow-lg backdrop-blur-md border-b border-[#84977B]/25'
          : 'bg-[#173D32] border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <ClubO7Logo />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-semibold tracking-wide text-[#F1E9D9]/90 transition-colors hover:text-[#D4A640] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-[#A94F2D] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onOpenOwnerConfig}
            title="Owner Prototype Settings (Edit Phone, PIN, Hours)"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#84977B]/40 px-3 py-2 text-xs font-semibold text-[#F1E9D9]/85 transition hover:border-[#D4A640] hover:text-[#D4A640] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Owner Setup</span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#A94F2D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#914123] hover:shadow-md active:scale-[0.98]"
          >
            <span>ORDER / CONTACT US</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-[#F1E9D9] transition hover:bg-white/10 lg:hidden cursor-pointer"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#173D32] px-4 pt-3 pb-6 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-semibold text-[#F1E9D9] transition hover:bg-white/10 hover:text-[#D4A640]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-full bg-[#A94F2D] px-5 py-3 text-sm font-semibold text-white shadow-sm"
            >
              ORDER / CONTACT US
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${activePhone}`}
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#F1E9D9]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4A640]" />
                <span>Call Café</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#25D366]/15 border border-[#25D366]/50 px-4 py-2.5 text-xs font-semibold text-[#F1E9D9]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenOwnerConfig()
              }}
              className="mt-1 flex items-center justify-center gap-1.5 rounded-full border border-[#84977B]/40 px-4 py-2 text-xs font-semibold text-[#D4A640] cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Owner Setup (Edit Info)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
