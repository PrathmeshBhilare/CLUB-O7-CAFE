import { Instagram, MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import { ClubO7Logo } from './Navbar'
import { MENU_CATEGORIES } from '../data/menuData'
import { getActivePhone, getWhatsAppUrl } from '../data/cafeConfig'

export default function Footer({ config }) {
  const activePhone = getActivePhone(config)
  const whatsappUrl = getWhatsAppUrl(config)
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#173D32] text-[#F1E9D9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Description */}
          <div className="lg:col-span-4">
            <ClubO7Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F1E9D9]/80">
              A vibrant botanical urban café in Satara serving coffee, refreshing mocktails,
              burgers, chaat, and street-food favourites — built for college hangouts, friends, and
              families.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={config.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Club O7 Cafe on Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-[#F1E9D9] transition hover:border-[#A94F2D] hover:bg-[#A94F2D] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
                <span>{config.social.instagramHandle}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Club O7 Cafe on WhatsApp"
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-2 text-xs font-semibold text-[#F1E9D9] transition hover:bg-[#25D366] hover:text-[#102922]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-condensed text-sm font-bold tracking-[0.2em] text-[#D4A640] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F1E9D9]/85">
              <li>
                <a href="#home" className="transition hover:text-[#A94F2D]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-[#A94F2D]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#menu" className="transition hover:text-[#A94F2D]">
                  Demo Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition hover:text-[#A94F2D]">
                  Café Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-[#A94F2D]">
                  Location &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-condensed text-sm font-bold tracking-[0.2em] text-[#D4A640] uppercase">
              Menu Categories
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#F1E9D9]/80">
              {MENU_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <a href="#menu" className="transition hover:text-[#D4A640]">
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-condensed text-sm font-bold tracking-[0.2em] text-[#D4A640] uppercase">
              Visit &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F1E9D9]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A94F2D]" />
                <span>
                  {config.address.line1}, {config.address.landmark}, {config.address.city},{' '}
                  {config.address.state}
                  <span className="block text-xs text-[#D4A640]/90">
                    PIN: {config.address.pinCode}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A94F2D]" />
                <div>
                  <a href={`tel:${activePhone}`} className="font-semibold hover:text-[#D4A640]">
                    +91 {activePhone}
                  </a>
                  <span className="block text-xs text-[#F1E9D9]/65">
                    Alt: {config.contact.alternativePhone} (Owner confirmation pending)
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A94F2D]" />
                <span>
                  {config.hours.display}
                  <span className="block text-xs text-[#F1E9D9]/65">(Provisional hours)</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-7 text-center text-xs text-[#F1E9D9]/65 sm:flex-row sm:text-left">
          <p>&copy; {currentYear} {config.brandName}. All rights reserved.</p>
          <p>
            Website prototype crafted for owner presentation • Demo menu &amp; provisional details
            are editable.
          </p>
        </div>
      </div>
    </footer>
  )
}
