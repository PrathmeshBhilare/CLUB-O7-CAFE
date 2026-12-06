import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Info,
  Pencil,
  Plus,
  Trash2,
  RotateCcw,
  BookOpen,
  X,
  Check,
  Sparkles,
} from 'lucide-react'
import { MENU_CATEGORIES } from '../data/menuData'

export default function MenuSection({
  menuItems,
  onUpdateItem,
  onAddItem,
  onDeleteItem,
  onResetMenu,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [ownerEditMode, setOwnerEditMode] = useState(false)
  const [fullMenuOpen, setFullMenuOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [draftItem, setDraftItem] = useState(null)
  const [addingNew, setAddingNew] = useState(false)
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Coffee & Beverages',
    description: '',
    price: 120,
  })

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return menuItems
    return menuItems.filter((item) => item.category === selectedCategory)
  }, [menuItems, selectedCategory])

  // On initial "All Categories" view, show a balanced 8-item showcase across categories unless user picks a category or expands
  const displayedItems = useMemo(() => {
    if (selectedCategory !== 'all' || ownerEditMode) return filteredItems
    const seen = new Set()
    const showcase = []
    for (const item of filteredItems) {
      if (!seen.has(item.category)) {
        seen.add(item.category)
        showcase.push(item)
      }
    }
    for (const item of filteredItems) {
      if (showcase.length >= 8) break
      if (!showcase.includes(item)) showcase.push(item)
    }
    return showcase
  }, [filteredItems, selectedCategory, ownerEditMode])

  const startEdit = (item) => {
    setEditingId(item.id)
    setDraftItem({ ...item })
  }

  const saveEdit = () => {
    if (!draftItem?.name?.trim()) return
    onUpdateItem({
      ...draftItem,
      price: Number(draftItem.price) || 0,
    })
    setEditingId(null)
    setDraftItem(null)
  }

  const handleCreateNew = (e) => {
    e.preventDefault()
    if (!newItem.name.trim()) return
    const categoryImageMap = {
      'Coffee & Beverages': '/images/menu/coffee-beverages.png',
      'Mocktails & Refreshers': '/images/menu/mocktails-refreshers.png',
      'Burgers & Sandwiches': '/images/menu/burgers-sandwiches.png',
      'Street Food & Chaat': '/images/menu/street-food-chaat.png',
      'Snacks & Starters': '/images/menu/snacks-starters.png',
      'Main Course': '/images/menu/main-course.png',
      Desserts: '/images/menu/desserts.png',
    }
    onAddItem({
      id: `custom-${Date.now()}`,
      name: newItem.name.trim(),
      category: newItem.category,
      description:
        newItem.description.trim() || 'Added in Owner Edit Mode — ready for final menu description.',
      price: Number(newItem.price) || 0,
      image: categoryImageMap[newItem.category] || '/images/menu/coffee-beverages.png',
      isPopular: false,
      isVeg: true,
    })
    setNewItem({
      name: '',
      category: 'Coffee & Beverages',
      description: '',
      price: 120,
    })
    setAddingNew(false)
  }

  const groupedByCategory = useMemo(() => {
    return MENU_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => ({
      category: cat.label,
      items: menuItems.filter((item) => item.category === cat.id),
    }))
  }, [menuItems])

  return (
    <section id="menu" className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-condensed text-xs font-bold tracking-[0.22em] text-[#A94F2D] uppercase sm:text-sm">
              CRAFTED FOR EVERY CRAVING
            </span>
            <h2 className="mt-2 font-display text-4xl leading-none text-[#292720] sm:text-5xl lg:text-6xl">
              Cravings? <span className="text-[#173D32]">We&apos;ve Got You.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setOwnerEditMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                ownerEditMode
                  ? 'border-[#A94F2D] bg-[#A94F2D] text-white shadow-sm'
                  : 'border-[#173D32]/25 bg-[#F1E9D9] text-[#173D32] hover:border-[#173D32]'
              }`}
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>{ownerEditMode ? 'Done Editing Menu' : 'Customize Demo Menu (Owner)'}</span>
            </button>

            <button
              type="button"
              onClick={() => setFullMenuOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#173D32] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F1E9D9] uppercase shadow-sm transition hover:bg-[#1f5143] cursor-pointer sm:text-sm"
            >
              <BookOpen className="h-4 w-4 text-[#D4A640]" />
              <span>VIEW FULL MENU</span>
            </button>
          </div>
        </div>

        {/* Prominent Demo Disclaimer Banner */}
        <div className="mt-7 flex flex-col justify-between gap-3 rounded-2xl border border-[#D4A640]/50 bg-[#F1E9D9]/80 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D4A640]/25 text-[#292720]">
              <Info className="h-4 w-4 text-[#A94F2D]" />
            </div>
            <div className="text-xs leading-relaxed text-[#292720]/85 sm:text-sm">
              <span className="font-bold text-[#173D32]">Demo Menu &amp; Sample Prices:</span>{' '}
              Actual Club O7 Cafe menu items and prices have not been supplied yet. All items,
              sample dish photos, and ₹ prices below are editable placeholders for owner review.
            </div>
          </div>

          {ownerEditMode && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAddingNew((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#173D32] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1e4f41] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Dish</span>
              </button>
              <button
                type="button"
                onClick={onResetMenu}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#292720]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#292720] hover:bg-[#F1E9D9] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>
            </div>
          )}
        </div>

        {/* Add New Item Form (Owner Edit Mode) */}
        <AnimatePresence>
          {ownerEditMode && addingNew && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleCreateNew}
              className="mt-4 overflow-hidden rounded-2xl border-2 border-dashed border-[#173D32]/30 bg-[#F1E9D9]/50 p-5"
            >
              <h3 className="font-condensed text-base font-bold tracking-wider text-[#173D32] uppercase">
                Add New Menu Item
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  type="text"
                  required
                  placeholder="Dish name (e.g. Masala Fries)"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="rounded-lg border border-[#292720]/20 bg-white px-3 py-2 text-sm text-[#292720] focus:border-[#173D32] focus:outline-none"
                />
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="rounded-lg border border-[#292720]/20 bg-white px-3 py-2 text-sm text-[#292720] focus:border-[#173D32] focus:outline-none"
                >
                  {MENU_CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min="1"
                  required
                  placeholder="Price (₹)"
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                  className="rounded-lg border border-[#292720]/20 bg-white px-3 py-2 text-sm text-[#292720] focus:border-[#173D32] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Short description"
                  value={newItem.description}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  className="rounded-lg border border-[#292720]/20 bg-white px-3 py-2 text-sm text-[#292720] focus:border-[#173D32] focus:outline-none"
                />
              </div>
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAddingNew(false)}
                  className="rounded-full px-4 py-1.5 text-xs font-semibold text-[#292720]/70 hover:bg-black/5 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#A94F2D] px-5 py-1.5 text-xs font-semibold text-white hover:bg-[#914123] cursor-pointer"
                >
                  Save Dish
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2">
          {MENU_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                  active
                    ? 'bg-[#173D32] text-[#F1E9D9] shadow-sm'
                    : 'border border-[#292720]/15 bg-[#F1E9D9]/55 text-[#292720] hover:border-[#173D32]/40 hover:bg-[#F1E9D9]'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Menu Cards Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayedItems.map((item) => {
            const isEditing = editingId === item.id && draftItem
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#292720]/10 bg-[#F1E9D9]/45 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#173D32]/25 hover:shadow-lg"
              >
                {/* Dish Photography */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#292720]/10">
                  <img
                    src={item.image}
                    alt={`${item.name} — Demo Menu Visual`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="rounded-md bg-[#173D32]/90 px-2 py-0.5 font-condensed text-[11px] font-semibold tracking-wider text-[#F1E9D9] uppercase backdrop-blur-xs">
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#A94F2D] uppercase shadow-xs">
                    Demo
                  </div>
                  {item.isPopular && (
                    <div className="absolute bottom-2.5 left-3 inline-flex items-center gap-1 rounded-full bg-[#D4A640] px-2.5 py-0.5 text-[10px] font-bold text-[#292720] shadow-xs">
                      <Sparkles className="h-3 w-3" />
                      <span>Café Pick</span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  {isEditing ? (
                    <div className="space-y-2.5">
                      <input
                        type="text"
                        value={draftItem.name}
                        onChange={(e) => setDraftItem({ ...draftItem, name: e.target.value })}
                        className="w-full rounded-lg border border-[#173D32]/30 bg-white px-2.5 py-1.5 text-sm font-bold text-[#292720]"
                      />
                      <textarea
                        rows={2}
                        value={draftItem.description}
                        onChange={(e) =>
                          setDraftItem({ ...draftItem, description: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#173D32]/30 bg-white px-2.5 py-1.5 text-xs text-[#292720]"
                      />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#292720]">₹</span>
                        <input
                          type="number"
                          value={draftItem.price}
                          onChange={(e) => setDraftItem({ ...draftItem, price: e.target.value })}
                          className="w-24 rounded-lg border border-[#173D32]/30 bg-white px-2.5 py-1 text-sm font-bold text-[#A94F2D]"
                        />
                        <span className="text-[11px] text-[#292720]/60">(Demo)</span>
                      </div>
                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null)
                            setDraftItem(null)
                          }}
                          className="rounded-lg px-2.5 py-1 text-xs font-semibold text-[#292720]/70 hover:bg-black/5 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={saveEdit}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#173D32] px-3 py-1 text-xs font-semibold text-white cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Save</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base font-bold leading-snug text-[#292720]">
                            {item.name}
                          </h3>
                          {/* Veg indicator */}
                          <span
                            title="Vegetarian (Demo)"
                            className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border border-[#173D32]"
                          >
                            <span className="h-2 w-2 rounded-full bg-[#173D32]" />
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#292720]/75 sm:text-sm">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#292720]/10 pt-3">
                        <div>
                          <span className="font-display text-2xl tracking-wide text-[#A94F2D]">
                            ₹{item.price}
                          </span>
                          <span className="ml-1.5 text-[11px] font-medium text-[#292720]/55">
                            Demo price
                          </span>
                        </div>

                        {ownerEditMode && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => startEdit(item)}
                              aria-label={`Edit ${item.name}`}
                              className="rounded-lg bg-[#173D32]/10 p-1.5 text-[#173D32] hover:bg-[#173D32] hover:text-white cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteItem(item.id)}
                              aria-label={`Delete ${item.name}`}
                              className="rounded-lg bg-[#A94F2D]/10 p-1.5 text-[#A94F2D] hover:bg-[#A94F2D] hover:text-white cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <button
            type="button"
            onClick={() => setFullMenuOpen(true)}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#A94F2D] px-8 py-3.5 text-sm font-semibold tracking-wider text-white uppercase shadow-md transition hover:bg-[#914123] hover:-translate-y-0.5 cursor-pointer"
          >
            <BookOpen className="h-4 w-4" />
            <span>VIEW FULL MENU ({menuItems.length} Demo Items)</span>
          </button>
          <p className="text-xs text-[#292720]/60">
            Click &ldquo;Customize Demo Menu (Owner)&rdquo; above to edit any item or price live.
          </p>
        </div>
      </div>

      {/* Full Menu Modal */}
      <AnimatePresence>
        {fullMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setFullMenuOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#F1E9D9] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between bg-[#173D32] px-6 py-5 text-[#F1E9D9]">
                <div>
                  <span className="font-condensed text-xs font-bold tracking-[0.22em] text-[#D4A640] uppercase">
                    CLUB O7 CAFE • EDITABLE DEMO MENU
                  </span>
                  <h3 className="font-display text-3xl tracking-wide">Full Café Menu</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setFullMenuOpen(false)}
                  aria-label="Close full menu"
                  className="rounded-full bg-white/10 p-2 text-[#F1E9D9] transition hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto p-6 space-y-8">
                <div className="rounded-xl border border-[#D4A640]/50 bg-white/80 px-4 py-3 text-xs text-[#292720]">
                  <strong>Note:</strong> Prices &amp; dish names shown below are sample placeholders
                  for prototype demonstration. Replace with confirmed Club O7 Cafe menu items.
                </div>

                {groupedByCategory.map((group) => (
                  <div key={group.category}>
                    <div className="flex items-center justify-between border-b-2 border-[#173D32]/15 pb-2">
                      <h4 className="font-display text-2xl text-[#173D32]">{group.category}</h4>
                      <span className="text-xs font-semibold text-[#A94F2D]">
                        {group.items.length} Demo Items
                      </span>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {group.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-xs"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-16 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <h5 className="truncate text-sm font-bold text-[#292720]">
                                {item.name}
                              </h5>
                              <span className="shrink-0 font-display text-lg text-[#A94F2D]">
                                ₹{item.price}
                              </span>
                            </div>
                            <p className="mt-0.5 line-clamp-2 text-xs text-[#292720]/70">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
