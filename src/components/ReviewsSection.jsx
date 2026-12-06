import { motion } from 'framer-motion'
import { Star, ExternalLink, MessageSquareQuote, Info } from 'lucide-react'

const PLACEHOLDER_SLOTS = [
  {
    slot: 'Review Slot #1',
    topic: 'Mocktails & Cold Coffee Feedback',
    placeholder:
      'Reserved for genuine customer feedback from Club O7 Cafe guests in Satara. Share your experience on Justdial or Google!',
  },
  {
    slot: 'Review Slot #2',
    topic: 'Botanical Ambience & Hangout Vibe',
    placeholder:
      'Placeholder card — authentic customer reviews and names will be added here once collected and approved by the café owner.',
  },
  {
    slot: 'Review Slot #3',
    topic: 'Street Food, Burgers & Chaat',
    placeholder:
      'Placeholder card — visit Club O7 Cafe at Powai Naka and leave a verified rating to be featured in this section.',
  },
]

export default function ReviewsSection({ config }) {
  return (
    <section className="relative bg-[#F1E9D9] py-16 sm:py-24 botanical-grid-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Rating & Headline Split */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-condensed text-xs font-bold tracking-[0.22em] text-[#A94F2D] uppercase sm:text-sm">
              COMMUNITY LOVE IN SATARA
            </span>
            <h2 className="mt-2 font-display text-4xl leading-none text-[#292720] sm:text-5xl lg:text-6xl">
              Good Vibes. <span className="text-[#173D32]">Happy Customers.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#292720]/80 sm:text-base">
              We value honest local feedback. Below is our listed Justdial rating along with
              dedicated slots ready for verified customer reviews.
            </p>
          </div>

          {/* Justdial Rating Badge Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border-2 border-[#173D32]/15 bg-white p-6 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="inline-block rounded-md bg-[#D4A640]/25 px-2.5 py-0.5 font-condensed text-xs font-bold tracking-wider text-[#292720] uppercase">
                    {config.rating.platform} Rating
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-5xl text-[#173D32]">
                      {config.rating.score}
                    </span>
                    <span className="text-lg font-bold text-[#292720]/60">
                      / {config.rating.outOf}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-[#D4A640]">
                    {[1, 2, 3, 4].map((n) => (
                      <Star key={n} className="h-4 w-4 fill-[#D4A640]" />
                    ))}
                    <Star className="h-4 w-4 fill-[#D4A640]/50" />
                  </div>
                </div>

                <a
                  href={config.rating.listingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#A94F2D] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#914123] sm:text-sm"
                >
                  <span>View on {config.rating.platform}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F1E9D9]/70 px-3 py-2 text-xs text-[#292720]/80">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173D32]" />
                <span>{config.rating.note}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Placeholder Review Cards (No fabricated names or reviews) */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PLACEHOLDER_SLOTS.map((item, idx) => (
            <motion.div
              key={item.slot}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border-2 border-dashed border-[#84977B]/60 bg-white/75 p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#173D32]/10 px-3 py-1 text-[11px] font-bold tracking-wider text-[#173D32] uppercase">
                    {item.slot}
                  </span>
                  <MessageSquareQuote className="h-5 w-5 text-[#84977B]" />
                </div>

                <h3 className="mt-4 text-base font-bold text-[#292720]">{item.topic}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#292720]/70 italic">
                  &ldquo;{item.placeholder}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#292720]/10 pt-3 text-xs text-[#292720]/60">
                <span>Awaiting verified guest review</span>
                <span className="font-semibold text-[#A94F2D]">Placeholder</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
