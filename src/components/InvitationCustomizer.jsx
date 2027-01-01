import { AnimatePresence, motion } from 'framer-motion'
import { Check, RotateCcw, Sparkles, Wand2, X } from 'lucide-react'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'

const THEME_OPTIONS = [
  { id: 'champagne', label: 'Champagne Gold', swatch: '#DFD0B8' },
  { id: 'rose', label: 'Pearl Rose', swatch: '#E4CBD0' },
  { id: 'mint', label: 'Mint Ivory', swatch: '#D2E0CC' },
  { id: 'sandstone', label: 'Warm Sandstone', swatch: '#D3BFA6' },
]

const BG_OPTIONS = [
  { id: 'rose', label: 'Rose & Jasmine', emoji: '🌹' },
  { id: 'marigold', label: 'Marigold & Lotus', emoji: '🌼' },
  { id: 'lavender', label: 'Lavender & Pearl', emoji: '🪻' },
]

const DOOR_OPTIONS = [
  { id: 'ribbon', label: 'Silk Ribbon & Bouquet' },
  { id: 'floral', label: 'Twin Floral Arches' },
  { id: 'lattice', label: 'Golden Jaali Lattice' },
]

const FONT_OPTIONS = [
  { id: 'script', label: 'Royal Script' },
  { id: 'serif', label: 'Classic Serif' },
  { id: 'editorial', label: 'Modern Editorial' },
]

export function InvitationCustomizer({ open, onClose, onApplyAndReplay }) {
  const { options, updateOption, resetOptions } = useWeddingConfig()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex justify-end bg-black/35 backdrop-blur-xs"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col overflow-y-auto border-l-2 border-[#C6A169] bg-[#FFFDF8] p-6 text-left text-[#3D3029] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E9D9C4] pb-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.26em] text-[#B69054] uppercase">
                  Design Studio
                </p>
                <h2 className="font-serif text-2xl font-semibold text-[#3D3029]">
                  Customize Invitation
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close customizer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C6A169]/70 bg-[#FAF4EB] text-[#3D3029] hover:bg-[#E9D9C4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-6">
              {/* 1. Couple & Event Details */}
              <div className="space-y-3">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#98713B] uppercase">
                  1. Couple &amp; Wedding Details
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-[#635147] uppercase">
                      Groom Name
                    </label>
                    <input
                      type="text"
                      value={options.groomName}
                      onChange={(e) => updateOption('groomName', e.target.value)}
                      className="w-full rounded-xl border border-[#DFCBB1] bg-[#FAF4EB]/60 px-3 py-2 text-sm text-[#3D3029] outline-none focus:border-[#B69054]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-[#635147] uppercase">
                      Bride Name
                    </label>
                    <input
                      type="text"
                      value={options.brideName}
                      onChange={(e) => updateOption('brideName', e.target.value)}
                      className="w-full rounded-xl border border-[#DFCBB1] bg-[#FAF4EB]/60 px-3 py-2 text-sm text-[#3D3029] outline-none focus:border-[#B69054]"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-medium text-[#635147] uppercase">
                    Wedding Date
                  </label>
                  <input
                    type="text"
                    value={options.dateDisplay}
                    onChange={(e) => updateOption('dateDisplay', e.target.value)}
                    className="w-full rounded-xl border border-[#DFCBB1] bg-[#FAF4EB]/60 px-3 py-2 text-sm text-[#3D3029] outline-none focus:border-[#B69054]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[10px] font-medium text-[#635147] uppercase">
                    Venue
                  </label>
                  <input
                    type="text"
                    value={options.venueName}
                    onChange={(e) => updateOption('venueName', e.target.value)}
                    className="w-full rounded-xl border border-[#DFCBB1] bg-[#FAF4EB]/60 px-3 py-2 text-sm text-[#3D3029] outline-none focus:border-[#B69054]"
                  />
                </div>
              </div>

              {/* 2. Color Theme */}
              <div>
                <p className="mb-2.5 text-[10px] font-semibold tracking-[0.22em] text-[#98713B] uppercase">
                  2. Royal Color Theme
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {THEME_OPTIONS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => updateOption('theme', t.id)}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
                        options.theme === t.id
                          ? 'border-[#98713B] bg-[#FAF4EB] ring-1 ring-[#C6A169]'
                          : 'border-[#E9D9C4] bg-[#FFFDF8] hover:bg-[#FAF4EB]/60'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-[#C6A169]"
                        style={{ backgroundColor: t.swatch }}
                      />
                      <span className="truncate">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Floral Background Style */}
              <div>
                <p className="mb-2.5 text-[10px] font-semibold tracking-[0.22em] text-[#98713B] uppercase">
                  3. Floral Background Design
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {BG_OPTIONS.map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => updateOption('bgStyle', bg.id)}
                      className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-center text-[11px] font-medium transition ${
                        options.bgStyle === bg.id
                          ? 'border-[#98713B] bg-[#FAF4EB] ring-1 ring-[#C6A169]'
                          : 'border-[#E9D9C4] bg-[#FFFDF8] hover:bg-[#FAF4EB]/60'
                      }`}
                    >
                      <span className="text-base">{bg.emoji}</span>
                      <span>{bg.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Opening Door Style */}
              <div>
                <p className="mb-2.5 text-[10px] font-semibold tracking-[0.22em] text-[#98713B] uppercase">
                  4. Opening Door Style
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {DOOR_OPTIONS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => updateOption('doorStyle', d.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium transition ${
                        options.doorStyle === d.id
                          ? 'border-[#98713B] bg-[#FAF4EB] ring-1 ring-[#C6A169]'
                          : 'border-[#E9D9C4] bg-[#FFFDF8] hover:bg-[#FAF4EB]/60'
                      }`}
                    >
                      <span>{d.label}</span>
                      {options.doorStyle === d.id && <Check className="h-3.5 w-3.5 text-[#98713B]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* 5. Name Typography Style */}
              <div>
                <p className="mb-2.5 text-[10px] font-semibold tracking-[0.22em] text-[#98713B] uppercase">
                  5. Typography Style
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {FONT_OPTIONS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => updateOption('fontStyle', f.id)}
                      className={`cursor-pointer rounded-xl border px-2 py-2.5 text-[11px] font-medium transition ${
                        options.fontStyle === f.id
                          ? 'border-[#98713B] bg-[#FAF4EB] ring-1 ring-[#C6A169]'
                          : 'border-[#E9D9C4] bg-[#FFFDF8] hover:bg-[#FAF4EB]/60'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 space-y-2.5 border-t border-[#E9D9C4] pt-4">
              <button
                type="button"
                onClick={onApplyAndReplay}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3D3029] px-5 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#FFFDF8] uppercase shadow-md transition hover:bg-[#2A201B]"
              >
                <Wand2 className="h-3.5 w-3.5 text-[#E9D9C4]" />
                Make My Invitation &amp; Replay Doors
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  style={{ backgroundColor: 'var(--pill-tint)' }}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#C6A169] px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#3D3029] uppercase"
                >
                  <Sparkles className="h-3 w-3 text-[#98713B]" />
                  Apply &amp; View
                </button>
                <button
                  type="button"
                  onClick={resetOptions}
                  className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-full border border-[#E5D6C3] px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-[#635147] uppercase hover:bg-[#FAF4EB]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
