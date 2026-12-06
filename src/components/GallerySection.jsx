import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Expand, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react'

export default function GallerySection({ photos }) {
  const [activeIndex, setActiveIndex] = useState(null)

  const closeLightbox = useCallback(() => setActiveIndex(null), [])

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length))
  }, [photos.length])

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length))
  }, [photos.length])

  useEffect(() => {
    if (activeIndex === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [activeIndex, closeLightbox, showPrev, showNext])

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null

  return (
    <section id="gallery" className="relative bg-[#173D32] py-16 text-[#F1E9D9] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A640]/40 bg-white/5 px-3 py-1">
              <Camera className="h-3.5 w-3.5 text-[#D4A640]" />
              <span className="font-condensed text-xs font-bold tracking-[0.2em] text-[#D4A640] uppercase">
                ACTUAL CAFÉ PHOTOGRAPHS
              </span>
            </div>
            <h2 className="mt-3 font-display text-4xl leading-none text-[#F1E9D9] sm:text-5xl lg:text-6xl">
              Step Inside <span className="text-[#D4A640]">Club O7 Cafe</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#F1E9D9]/80 sm:text-base">
            From the lush floral ceiling and tan booth seating to the burnt-orange mocktail counter
            and our signature green grass wall — click any photo to explore up close.
          </p>
        </div>

        {/* Masonry-style Asymmetric Grid using ALL 4 real photographs */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Tall left feature — Grass Wall */}
          <motion.button
            type="button"
            onClick={() => setActiveIndex(0)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="group relative overflow-hidden rounded-2xl border-2 border-[#84977B]/40 bg-[#292720] text-left shadow-xl md:col-span-5 md:row-span-2 cursor-pointer"
          >
            <img
              src={photos[0].src}
              alt={photos[0].title}
              className="h-[380px] w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-full md:min-h-[540px]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#173D32]/95 via-[#173D32]/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
            <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white opacity-90 backdrop-blur-xs transition group-hover:bg-[#A94F2D]">
              <Expand className="h-4 w-4" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <span className="inline-block rounded-md bg-[#A94F2D] px-2.5 py-0.5 font-condensed text-xs font-bold tracking-wider text-white uppercase">
                {photos[0].featureTag}
              </span>
              <h3 className="mt-2 font-display text-2xl tracking-wide text-[#F1E9D9] sm:text-3xl">
                {photos[0].title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#F1E9D9]/85 sm:text-sm">
                {photos[0].subtitle}
              </p>
            </div>
          </motion.button>

          {/* Card 2: Wide top right — Botanical Seating & Floral Ceiling */}
          <motion.button
            type="button"
            onClick={() => setActiveIndex(1)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="group relative overflow-hidden rounded-2xl border-2 border-[#D4A640]/40 bg-[#292720] text-left shadow-xl md:col-span-7 cursor-pointer"
          >
            <img
              src={photos[1].src}
              alt={photos[1].title}
              className="h-[280px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 sm:h-[310px]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#173D32]/95 via-[#173D32]/15 to-transparent" />
            <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition group-hover:bg-[#A94F2D]">
              <Expand className="h-4 w-4" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <span className="inline-block rounded-md bg-[#D4A640] px-2.5 py-0.5 font-condensed text-xs font-bold tracking-wider text-[#292720] uppercase">
                {photos[1].featureTag}
              </span>
              <h3 className="mt-1.5 font-display text-2xl tracking-wide text-[#F1E9D9] sm:text-3xl">
                {photos[1].title}
              </h3>
              <p className="mt-1 text-xs text-[#F1E9D9]/85 sm:text-sm">{photos[1].subtitle}</p>
            </div>
          </motion.button>

          {/* Card 3: Bottom middle — Counter & Geometric Display Shelves */}
          <motion.button
            type="button"
            onClick={() => setActiveIndex(2)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="group relative overflow-hidden rounded-2xl border-2 border-[#A94F2D]/50 bg-[#292720] text-left shadow-xl md:col-span-4 cursor-pointer"
          >
            <img
              src={photos[2].src}
              alt={photos[2].title}
              className="h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#292720]/95 via-[#292720]/20 to-transparent" />
            <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition group-hover:bg-[#A94F2D]">
              <Expand className="h-4 w-4" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="inline-block rounded-md bg-[#A94F2D] px-2 py-0.5 font-condensed text-[11px] font-bold tracking-wider text-white uppercase">
                {photos[2].featureTag}
              </span>
              <h3 className="mt-1.5 font-display text-xl tracking-wide text-[#F1E9D9]">
                {photos[2].title}
              </h3>
            </div>
          </motion.button>

          {/* Card 4: Bottom right — Evening Floral Corner */}
          <motion.button
            type="button"
            onClick={() => setActiveIndex(3)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="group relative overflow-hidden rounded-2xl border-2 border-[#84977B]/40 bg-[#292720] text-left shadow-xl md:col-span-3 cursor-pointer"
          >
            <img
              src={photos[3].src}
              alt={photos[3].title}
              className="h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#173D32]/95 via-[#173D32]/20 to-transparent" />
            <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition group-hover:bg-[#A94F2D]">
              <Expand className="h-4 w-4" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <span className="inline-block rounded-md bg-[#84977B] px-2 py-0.5 font-condensed text-[11px] font-bold tracking-wider text-[#173D32] uppercase">
                {photos[3].featureTag}
              </span>
              <h3 className="mt-1.5 font-display text-xl tracking-wide text-[#F1E9D9]">
                {photos[3].title}
              </h3>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Click-to-Expand Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#173D32] text-[#F1E9D9] shadow-2xl md:flex-row"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 rounded-full bg-black/60 p-2 text-white transition hover:bg-[#A94F2D] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Image stage */}
              <div className="relative flex flex-1 items-center justify-center bg-[#102922] p-3 sm:p-5">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="max-h-[65vh] w-auto rounded-xl object-contain shadow-lg md:max-h-[78vh]"
                />
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white transition hover:bg-[#A94F2D] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white transition hover:bg-[#A94F2D] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Caption panel */}
              <div className="flex w-full flex-col justify-between p-6 md:w-80">
                <div>
                  <span className="inline-block rounded-md bg-[#D4A640] px-2.5 py-0.5 font-condensed text-xs font-bold tracking-wider text-[#292720] uppercase">
                    {activePhoto.featureTag} • {activeIndex + 1} / {photos.length}
                  </span>
                  <h3 className="mt-3 font-display text-3xl tracking-wide text-[#F1E9D9]">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F1E9D9]/85">
                    {activePhoto.subtitle}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-white/15 pt-4">
                    <p className="font-condensed text-xs font-bold tracking-widest text-[#84977B] uppercase">
                      Interior Highlights
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#F1E9D9]/90">
                      {activePhoto.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#A94F2D]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 pt-4">
                  {photos.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${p.title}`}
                      className={`h-2 flex-1 rounded-full transition cursor-pointer ${
                        idx === activeIndex ? 'bg-[#D4A640]' : 'bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
