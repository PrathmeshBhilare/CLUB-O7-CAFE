import { motion } from 'framer-motion'
import { Flower2, Armchair, Palette } from 'lucide-react'

const ATMOSPHERE_PILLARS = [
  {
    icon: Flower2,
    title: 'Floral Canopy Ceiling',
    text: 'Hanging greenery with pink & cream blossoms overhead.',
    accent: 'bg-[#A94F2D]/10 text-[#A94F2D]',
  },
  {
    icon: Palette,
    title: 'Teal, Mustard & Burnt-Orange Bar',
    text: 'Geometric shelves & a warm burnt-orange mocktail counter.',
    accent: 'bg-[#D4A640]/20 text-[#292720]',
  },
  {
    icon: Armchair,
    title: 'Tan Booths & White Tables',
    text: 'Casual metallic-framed seating made for long conversations.',
    accent: 'bg-[#173D32]/10 text-[#173D32]',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-[#F1E9D9] py-16 sm:py-24 botanical-grid-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Asymmetrical Real-Photo Editorial Stack */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Geometric backdrop inspired by the café's colourful display shelves */}
              <div
                className="absolute -top-4 -left-4 h-36 w-36 rounded-2xl border-4 border-[#D4A640] bg-[#173D32]/10"
                aria-hidden="true"
              />
              <div
                className="absolute -right-3 -bottom-4 h-44 w-44 rounded-2xl border-4 border-[#A94F2D]/70"
                aria-hidden="true"
              />

              <div className="relative grid grid-cols-12 items-end gap-4">
                {/* Main vertical photo: Cozy floral corner */}
                <div className="col-span-7 overflow-hidden rounded-2xl border-4 border-white bg-[#292720] shadow-xl">
                  <img
                    src="/images/cafe/cozy-floral-corner.png"
                    alt="Warm hanging floral nook and pendant light inside Club O7 Cafe"
                    className="h-[340px] w-full object-cover sm:h-[410px]"
                    loading="lazy"
                  />
                </div>

                {/* Offset secondary photo: Counter & geometric shelves */}
                <div className="col-span-5 space-y-4 pb-4">
                  <div className="overflow-hidden rounded-2xl border-4 border-white bg-[#292720] shadow-xl">
                    <img
                      src="/images/cafe/counter-shelves.png"
                      alt="Burnt-orange counter and geometric shelves at Club O7 Cafe"
                      className="h-[220px] w-full object-cover sm:h-[270px]"
                      loading="lazy"
                    />
                  </div>
                  <div className="rounded-xl bg-[#173D32] p-4 text-[#F1E9D9] shadow-md">
                    <p className="font-condensed text-xs font-bold tracking-[0.2em] text-[#D4A640] uppercase">
                      Satara Local Vibe
                    </p>
                    <p className="mt-1 text-sm font-medium leading-snug">
                      College hangouts, evening mocktails &amp; family snack breaks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-md bg-[#D4A640]/25 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-[#A94F2D]" />
              <span className="font-condensed text-xs font-bold tracking-[0.22em] text-[#173D32] uppercase sm:text-sm">
                MADE FOR GOOD TIMES
              </span>
            </div>

            <h2 className="mt-4 font-display text-4xl leading-[0.98] text-[#292720] sm:text-5xl lg:text-6xl">
              Your Space. Your People.{' '}
              <span className="text-[#A94F2D]">Your Vibe.</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#292720]/85 sm:text-lg">
              Club O7 Cafe brings together good food, refreshing drinks and a welcoming atmosphere.
              Whether you&apos;re catching up with friends, enjoying your favourite snacks or taking a
              break from your busy day, there&apos;s always a reason to visit.
            </p>

            {/* Interior-Inspired Highlights */}
            <div className="mt-8 space-y-4">
              {ATMOSPHERE_PILLARS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-[#292720]/10 bg-white/80 p-4 shadow-xs transition hover:border-[#173D32]/30"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#292720] sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#292720]/75">{item.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
