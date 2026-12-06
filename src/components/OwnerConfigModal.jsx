import { useState, useEffect } from 'react'
import { X, RotateCcw, Check } from 'lucide-react'

export default function OwnerConfigModal({ isOpen, config, onClose, onSave, onReset }) {
  const [draft, setDraft] = useState(config)

  useEffect(() => {
    setDraft(config)
  }, [config, isOpen])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(draft)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-3xl bg-[#F1E9D9] shadow-2xl"
      >
        <div className="flex items-center justify-between bg-[#173D32] px-6 py-4 text-[#F1E9D9]">
          <div>
            <span className="font-condensed text-xs font-bold tracking-[0.2em] text-[#D4A640] uppercase">
              OWNER PRESENTATION SETTINGS
            </span>
            <h3 className="font-display text-2xl">Confirm Business Details</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="rounded-full bg-white/10 p-2 text-[#F1E9D9] hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6 text-sm text-[#292720]">
          <div>
            <label className="block text-xs font-bold tracking-wider text-[#173D32] uppercase">
              PIN Code (415001 or 415002 — Confirm with Owner)
            </label>
            <input
              type="text"
              value={draft.address.pinCode}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  address: { ...draft.address, pinCode: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-xl border border-[#292720]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#173D32] focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold tracking-wider text-[#173D32] uppercase">
                Primary Phone (Business Info)
              </label>
              <input
                type="text"
                value={draft.contact.primaryPhone}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, primaryPhone: e.target.value },
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-[#292720]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#173D32] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold tracking-wider text-[#173D32] uppercase">
                Alternative Phone (Google Listing)
              </label>
              <input
                type="text"
                value={draft.contact.alternativePhone}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, alternativePhone: e.target.value },
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-[#292720]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#173D32] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold tracking-wider text-[#173D32] uppercase">
                Active Call Button Number
              </label>
              <select
                value={draft.contact.activePhoneKey}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, activePhoneKey: e.target.value },
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-[#292720]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#173D32] focus:outline-none"
              >
                <option value="primary">Primary ({draft.contact.primaryPhone})</option>
                <option value="alternative">Alternative ({draft.contact.alternativePhone})</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold tracking-wider text-[#173D32] uppercase">
                WhatsApp Number (with 91)
              </label>
              <input
                type="text"
                value={draft.contact.whatsappNumber}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, whatsappNumber: e.target.value },
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-[#292720]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#173D32] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold tracking-wider text-[#173D32] uppercase">
              Daily Business Hours
            </label>
            <input
              type="text"
              value={draft.hours.display}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  hours: { ...draft.hours, display: e.target.value },
                })
              }
              className="mt-1.5 w-full rounded-xl border border-[#292720]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#173D32] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#292720]/15 pt-4">
            <button
              type="button"
              onClick={() => {
                onReset()
                onClose()
              }}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#A94F2D] hover:bg-[#A94F2D]/10 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 text-xs font-semibold text-[#292720]/70 hover:bg-black/5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#173D32] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1e5042] cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                <span>Apply Changes</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
