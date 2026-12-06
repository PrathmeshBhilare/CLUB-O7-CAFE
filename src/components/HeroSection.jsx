import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Sparkles, Clock } from 'lucide-react'

export default function HeroSection({ config }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden grass-accent-bg text-[#F1E9D9]"
    >
      {/* Subtle botanical & warm ambient decorative shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#84977B]/15 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#A94F2D]/20 blur-3xl" />
        {/* Floating botanical leaf silhouettes */}
        <svg
          className="absolute top-14 right-[8%] hidden h-28 w-28 text-[#84977B]/20 lg:block"
          viewBox="0 0 120 120"
          fill="currentColor"
        >
          <path d="M98 18C55 18 22 48 22 92c44 0 76-31 76-74zM36 78c10-20 28-36 48-44-16 18-30 34-48 44z" />
        </svg>
        <svg
          className="absolute bottom-12 left-[4%] hidden h-24 w-24 -rotate-12 text-[#D4A640]/15 md:block"
          viewBox="0 0 120 120"
          fill="currentColor"
        >
          <path d="M98 18C55 18 22 48 22 92c44 0 76-31 76-74z" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A640]/40 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D4A640]" />
              <span className="font-condensed text-xs font-bold tracking-[0.2em] text-[#D4A640] uppercase sm:text-sm">
                {config.tagline}
              </span>
            </div>

            <h1 className="mt-5 font-display text-5xl leading-[0.94] tracking-wide text-[#F1E9D9] sm:text-6xl lg:text-[74px]">
              Good Food. <br className="hidden sm:inline" />
              Great Vibes.{' '}
              <span className="inline-block text-[#D4A640]">
                CLUB <span className="text-[#A94F2D] bg-[#F1E9D9] px-2.5 py-0.5 rounded-lg inline-block leading-none mt-1 sm:mt-0">O7.</span>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F1E9D9]/85 sm:text-lg">
              From refreshing mocktails to delicious street-food favourites, discover your next
              favourite hangout at Club O7 Cafe.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#A94F2D] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg transition-all duration-200 hover:bg-[#914123] hover:-translate-y-0.5"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#F1E9D9]/50 bg-transparent px-7 py-3 text-sm font-semibold tracking-wide text-[#F1E9D9] transition-all duration-200 hover:border-[#D4A640] hover:bg-[#D4A640]/10 hover:text-[#D4A640]"
              >
                <MapPin className="h-4 w-4" />
                <span>Find Our Café</span>
              </a>
            </div>

            {/* Quick Authentic Info Strip */}
            <div className="mt-9 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#A94F2D]/25 text-[#D4A640]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#84977B] uppercase">
                    Powai Naka, Satara
                  </p>
                  <p className="text-sm text-[#F1E9D9]/90">
                    Vitthal Lila Complex, Opp. IDBI Bank
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#84977B]/20 text-[#D4A640]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#84977B] uppercase">
                    Hours (Provisional)
                  </p>
                  <p className="text-sm text-[#F1E9D9]/90">{config.hours.display}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Visual Collage — Actual Club O7 Cafe Photographs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              {/* Large Primary Photograph: Botanical Seating & Floral Canopy */}
              <div className="relative col-span-7 overflow-hidden rounded-2xl border-2 border-[#84977B]/40 bg-[#292720] shadow-2xl">
                <img
                  src="/images/cafe/botanical-seating.png"
                  alt="Club O7 Cafe botanical floral ceiling and tan booth seating"
                  className="h-[310px] w-full object-cover object-center sm:h-[420px]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#173D32]/90 via-[#173D32]/40 to-transparent p-4">
                  <span className="inline-block rounded-md bg-[#D4A640] px-2 py-0.5 font-condensed text-[11px] font-bold tracking-wider text-[#292720] uppercase">
                    Real Café Interior
                  </span>
                  <p className="mt-1 text-xs font-medium text-[#F1E9D9] sm:text-sm">
                    Floral Canopy &amp; Botanical Seating
                  </p>
                </div>
              </div>

              {/* Supporting Right Stack */}
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                {/* Grass Wall Sign */}
                <div className="relative overflow-hidden rounded-2xl border-2 border-[#D4A640]/50 bg-[#173D32] shadow-xl">
                  <img
                    src="/images/cafe/club07-grass-wall.png"
                    alt="I Love Club O7 Cafe green grass wall sign"
                    className="h-[148px] w-full object-cover object-center sm:h-[200px]"
                  />
                  <div className="absolute bottom-2 left-2 rounded-md bg-[#173D32]/85 px-2 py-0.5 text-[11px] font-semibold text-[#F1E9D9] backdrop-blur-xs">
                    Iconic Grass Wall
                  </div>
                </div>

                {/* Burnt-Orange Counter & Geometric Shelves */}
                <div className="relative overflow-hidden rounded-2xl border-2 border-[#A94F2D]/70 bg-[#292720] shadow-xl">
                  <img
                    src="/images/cafe/counter-shelves.png"
                    alt="Club O7 Cafe burnt-orange mocktail counter and geometric display shelves"
                    className="h-[148px] w-full object-cover object-center sm:h-[204px]"
                  />
                  <div className="absolute bottom-2 left-2 rounded-md bg-[#A94F2D]/90 px-2 py-0.5 text-[11px] font-semibold text-white">
                    Mocktail Counter
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Geometric Shelf Accent Tag */}
            <div className="mt-3 flex items-center justify-end gap-2 text-xs text-[#F1E9D9]/75">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#173D32] ring-1 ring-[#84977B]" />
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#D4A640]" />
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#A94F2D]" />
              <span>Authentic photographs captured inside Club O7 Cafe, Satara</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
