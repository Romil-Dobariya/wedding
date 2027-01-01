import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, KeyRound, Lock } from 'lucide-react'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'

const ACCESS_STORAGE_KEY = 'wedding_guest_unlocked_v1'

/**
 * Private Single-Code Invitation Gate:
 * Requires one shared invitation code so only invited guests can enter.
 */
export function GuestPasscodeGate({ children }) {
  const { config } = useWeddingConfig()
  const access = config?.guestAccess
  const gateEnabled = Boolean(access?.enabled)

  const [unlocked, setUnlocked] = useState(() => {
    if (!gateEnabled) return true
    if (typeof window === 'undefined') return false
    try {
      return window.sessionStorage.getItem(ACCESS_STORAGE_KEY) === '1'
    } catch {
      return false
    }
  })

  const [codeInput, setCodeInput] = useState('')
  const [showCode, setShowCode] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  if (!gateEnabled || unlocked) {
    return children
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanCode = codeInput.trim().toUpperCase()
    const expectedCode = String(access?.inviteCode || access?.passcode || '').trim().toUpperCase()

    if (!cleanCode) {
      setErrorMsg('Please enter your invitation code.')
      return
    }

    if (cleanCode !== expectedCode) {
      setErrorMsg('Incorrect invitation code. Please check your invitation details.')
      return
    }

    setErrorMsg('')
    try {
      window.sessionStorage.setItem(ACCESS_STORAGE_KEY, '1')
    } catch {
      // Ignore storage errors
    }
    setUnlocked(true)
  }

  return (
    <div className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-gradient-to-b from-[#FAF7F0] via-[#F4E6CC] to-[#EAD6B3] px-4 py-10 text-[#59404F]">
      {/* Delicate outer viewport gold framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-2 z-0 rounded-[22px] border border-[#98713B]/45 sm:inset-3 sm:rounded-[28px]"
      >
        <div className="absolute inset-1.5 rounded-[16px] border border-[#C6A46B]/40 sm:rounded-[22px]" />
      </div>

      {/* Top-left & Bottom-right corner watercolor rose ornaments */}
      <img
        src="/images/watercolor-rose-corner.png"
        alt=""
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none fixed left-1 top-1 z-0 h-44 w-44 object-contain object-left-top opacity-75 sm:h-64 sm:w-64"
      />
      <img
        src="/images/watercolor-rose-corner.png"
        alt=""
        decoding="async"
        aria-hidden="true"
        className="pointer-events-none fixed bottom-1 right-1 z-0 h-44 w-44 rotate-180 object-contain object-left-top opacity-75 sm:h-64 sm:w-64"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md rounded-[30px] border-2 border-[#C4994E] bg-gradient-to-b from-[#FFFDF8] via-[#FAF2E3] to-[#F3E4CA] px-6 py-8 text-center shadow-[0_24px_60px_rgba(89,64,79,0.18)] sm:px-9 sm:py-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[22px] border border-[#C6A169]/55"
        />

        <div className="relative z-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C4994E] bg-[#713B48] text-[#FCE7A2] shadow-md">
            <Lock className="h-5 w-5" />
          </div>

          <p className="mt-4 text-[9px] font-semibold tracking-[0.3em] text-[#98713B] uppercase">
            Private Invitation
          </p>

          <h1 className="mt-1 font-script text-5xl leading-none text-[#4E3412] sm:text-6xl">
            {config.couple.groomName} &amp; {config.couple.brideName}
          </h1>

          <p className="mt-2 font-serif text-xs italic text-[#80603C] sm:text-sm">
            Enter the invitation code to view our wedding celebrations
          </p>

          <div
            aria-hidden="true"
            className="mx-auto my-4 flex max-w-[160px] items-center justify-center gap-2"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#98713B]/70" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#98713B] bg-[#F5EBDD]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#98713B]/70" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-left" noValidate>
            <div>
              <label
                htmlFor="guest-invite-code"
                className="mb-1.5 block text-[10px] font-semibold tracking-[0.22em] text-[#80603C] uppercase"
              >
                Invitation Code
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98713B]" />
                <input
                  id="guest-invite-code"
                  type={showCode ? 'text' : 'password'}
                  autoComplete="one-time-code"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value)
                    if (errorMsg) setErrorMsg('')
                  }}
                  placeholder="Enter Invitation Code"
                  className="w-full rounded-xl border border-[#C6A169]/75 bg-[#FFFDF8] py-2.5 pl-10 pr-10 font-sans text-sm tracking-wider text-[#4E3412] placeholder:tracking-normal placeholder:text-[#80603C]/50 focus:border-[#713B48] focus:outline-none focus:ring-2 focus:ring-[#98713B]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowCode((v) => !v)}
                  aria-label={showCode ? 'Hide invitation code' : 'Show invitation code'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#80603C] transition hover:text-[#713B48]"
                >
                  {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-[#713B48]/30 bg-[#713B48]/10 px-3 py-2 text-center text-xs font-medium text-[#713B48]"
              >
                {errorMsg}
              </p>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 w-full cursor-pointer rounded-full border border-[#98713B] bg-[#713B48] py-3 text-[11px] font-semibold tracking-[0.24em] text-[#FFFDF8] uppercase shadow-md transition hover:bg-[#592b37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B]"
            >
              Open Invitation
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
