import { useState, useEffect } from 'react'
import { ArrowUp, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../data/cafeConfig'

export default function FloatingActions({ config }) {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const whatsappUrl = getWhatsAppUrl(config)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Back to Top Button (cleanly stacked above WhatsApp so there is zero overlap) */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F1E9D9]/30 bg-[#173D32] text-[#F1E9D9] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A94F2D] cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Club O7 Cafe on WhatsApp"
        title={`WhatsApp Club O7 Cafe (+${config.contact.whatsappNumber})`}
        className="group flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-[#0b2919] shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
      >
        <MessageCircle className="h-5 w-5 fill-current" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  )
}
