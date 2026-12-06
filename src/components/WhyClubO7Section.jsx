import { motion } from 'framer-motion'
import { Utensils, CupSoda, Sprout, Users } from 'lucide-react'

const FEATURES = [
  {
    number: '01',
    title: 'Great Food',
    description: 'Delicious options for different cravings.',
    detail: 'From crispy burgers and grilled sandwiches to Satara street-food favourites and starters.',
    icon: Utensils,
    cardClass: 'bg-white border-[#173D32]/15 text-[#292720]',
    badgeClass: 'bg-[#A94F2D] text-white',
    offsetClass: 'lg:translate-y-0',
  },
  {
    number: '02',
    title: 'Refreshing Drinks',
    description: 'Coffee, mocktails and refreshing beverages.',
    detail: 'Cool down after college or work with chilled coffees, mojitos, and house coolers.',
    icon: CupSoda,
    cardClass: 'bg-[#173D32] border-[#173D32] text-[#F1E9D9]',
    badgeClass: 'bg-[#D4A640] text-[#292720]',
    offsetClass: 'lg:translate-y-6',
  },
  {
    number: '03',
    title: 'Aesthetic Ambience',
    description: 'A distinctive botanical-inspired café atmosphere.',
    detail: 'Pink floral canopies, patterned walls, geometric shelves, and the iconic CLUB O7 grass wall.',
    icon: Sprout,
    cardClass: 'bg-[#F1E9D9] border-[#84977B]/40 text-[#292720]',
    badgeClass: 'bg-[#173D32] text-[#F1E9D9]',
    offsetClass: 'lg:-translate-y-2',
  },
  {
    number: '04',
    title: 'Perfect Hangout',
    description: 'A place to connect, relax and enjoy.',
    detail: 'Built for students, friends, and families looking for warm casual comfort at Powai Naka.',
    icon: Users,
    cardClass: 'bg-[#A94F2D] border-[#A94F2D] text-white',
    badgeClass: 'bg-white text-[#A94F2D]',
    offsetClass: 'lg:translate-y-4',
  },
]

export default function WhyClubO7Section() {
  return (
    <section className="relative bg-[#84977B]/20 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-condensed text-xs font-bold tracking-[0.22em] text-[#A94F2D] uppercase sm:text-sm">
              THE CLUB O7 DIFFERENCE
            </span>
            <h2 className="mt-2 font-display text-4xl leading-none text-[#292720] sm:text-5xl lg:text-6xl">
              Why <span className="text-[#173D32]">Club O7?</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#292720]/80 sm:text-base">
            More than just a quick bite — it&apos;s Satara&apos;s botanical urban corner where great
            flavours meet relaxed conversations.
          </p>
        </div>

        {/* Asymmetric Staggered 4-Feature Layout */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:pb-8">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={feat.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group relative flex flex-col justify-between rounded-2xl border p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${feat.cardClass} ${feat.offsetClass}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-xs transition-transform duration-300 group-hover:scale-105 ${feat.badgeClass}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-3xl opacity-35">{feat.number}</span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl tracking-wide sm:text-[28px]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold opacity-95">{feat.description}</p>
                </div>

                <p className="mt-4 border-t border-current/15 pt-4 text-xs leading-relaxed opacity-80 sm:text-sm">
                  {feat.detail}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
