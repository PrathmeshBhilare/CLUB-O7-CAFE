import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  MessageCircle,
  Navigation,
  AlertCircle,
  SlidersHorizontal,
} from 'lucide-react'
import { getActivePhone, getWhatsAppUrl } from '../data/cafeConfig'

export default function LocationContactSection({ config, onOpenOwnerConfig }) {
  const activePhone = getActivePhone(config)
  const whatsappUrl = getWhatsAppUrl(config)
  const mapEmbedUrl = `https://maps.google.com/maps?q=${config.social.googleMapsEmbedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`

  return (
    <section id="contact" className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-condensed text-xs font-bold tracking-[0.22em] text-[#A94F2D] uppercase sm:text-sm">
              VISIT US AT POWAI NAKA
            </span>
            <h2 className="mt-2 font-display text-4xl leading-none text-[#292720] sm:text-5xl lg:text-6xl">
              Come Hang Out <span className="text-[#173D32]">With Us.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenOwnerConfig}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#173D32]/25 bg-[#F1E9D9] px-4 py-2 text-xs font-semibold text-[#173D32] transition hover:border-[#173D32] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#A94F2D]" />
            <span>Edit PIN / Phone / Hours (Owner)</span>
          </button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between rounded-3xl bg-[#173D32] p-7 text-[#F1E9D9] shadow-xl sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="inline-block rounded-lg bg-[#A94F2D] px-3 py-1 font-condensed text-xs font-bold tracking-widest text-white uppercase">
                {config.brandName}
              </div>

              <div className="mt-6 space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D4A640]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#84977B] uppercase">
                      Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#F1E9D9]">
                      {config.address.line1}, {config.address.landmark}, {config.address.city},{' '}
                      {config.address.state}, {config.address.country}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-xs text-[#D4A640]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>PIN: {config.address.pinCode}</span>
                    </p>
                  </div>
                </div>

                {/* Phone (Primary & Alternative kept cleanly distinct) */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D4A640]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold tracking-wider text-[#84977B] uppercase">
                      Phone (Subject to Owner Confirmation)
                    </p>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`tel:${config.contact.primaryPhone}`}
                          className="text-base font-bold text-white underline decoration-[#D4A640]/50 underline-offset-4 hover:text-[#D4A640]"
                        >
                          {config.contact.primaryPhone}
                        </a>
                        <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] text-[#F1E9D9]/80">
                          {config.contact.primaryPhoneLabel}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#F1E9D9]/80">
                        <a
                          href={`tel:${config.contact.alternativePhone}`}
                          className="font-semibold hover:text-[#D4A640] underline decoration-white/25 underline-offset-2"
                        >
                          {config.contact.alternativePhone}
                        </a>
                        <span className="rounded bg-white/10 px-2 py-0.5 text-[11px]">
                          {config.contact.alternativePhoneLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D4A640]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#84977B] uppercase">
                      Business Hours
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#F1E9D9]">
                      {config.hours.display}
                    </p>
                    {config.hours.isProvisional && (
                      <p className="mt-0.5 text-xs text-[#D4A640]/90">({config.hours.note})</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-2">
              <a
                href={`tel:${activePhone}`}
                className="flex items-center justify-center gap-2 rounded-full bg-[#A94F2D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#914123]"
              >
                <Phone className="h-4 w-4" />
                <span>Call {activePhone}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-[#102922] transition hover:brightness-105"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={config.social.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold text-[#F1E9D9] transition hover:border-[#D4A640] hover:text-[#D4A640]"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={config.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold text-[#F1E9D9] transition hover:border-[#D4A640] hover:text-[#D4A640]"
              >
                <Instagram className="h-4 w-4" />
                <span>{config.social.instagramHandle}</span>
              </a>
            </div>
          </motion.div>

          {/* Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col overflow-hidden rounded-3xl border-2 border-[#173D32]/15 bg-[#F1E9D9] shadow-lg lg:col-span-7"
          >
            <div className="relative min-h-[340px] flex-1 sm:min-h-[420px]">
              <iframe
                title="Club O7 Cafe Satara Location Map"
                src={mapEmbedUrl}
                className="h-full w-full min-h-[340px] border-0 sm:min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F1E9D9] px-6 py-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#173D32] uppercase">
                  Opposite IDBI Bank • Powai Naka
                </p>
                <p className="text-xs text-[#292720]/75">
                  Easy hangout landmark on Rajpath Road, Satara
                </p>
              </div>
              <a
                href={config.social.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#173D32] px-5 py-2.5 text-xs font-semibold text-[#F1E9D9] transition hover:bg-[#1e5042]"
              >
                <Navigation className="h-3.5 w-3.5 text-[#D4A640]" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
