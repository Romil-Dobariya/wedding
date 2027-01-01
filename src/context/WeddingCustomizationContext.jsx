import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { WEDDING_CONFIG } from '../config/weddingConfig'

const STORAGE_KEY = 'wedding_custom_options_v4'

export const DEFAULT_CUSTOM_OPTIONS = {
  groomName: WEDDING_CONFIG.couple.groomName,
  brideName: WEDDING_CONFIG.couple.brideName,
  dateDisplay: WEDDING_CONFIG.mainWedding.dateDisplay,
  venueName: WEDDING_CONFIG.mainWedding.venueName,
  theme: 'royal_gold',    // 'royal_gold' | 'emerald' | 'rose' | 'champagne' | 'mint' | 'sandstone'
  bgStyle: 'rose',        // 'rose' | 'marigold' | 'lavender'
  doorStyle: 'ribbon',    // 'ribbon' | 'floral' | 'lattice'
  fontStyle: 'script',    // 'script' | 'serif' | 'editorial'
}

const WeddingContext = createContext(null)

export function WeddingCustomizationProvider({ children }) {
  const [options, setOptions] = useState(DEFAULT_CUSTOM_OPTIONS)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        setOptions((prev) => ({ ...prev, ...parsed }))
      }
    } catch {
      // Ignore storage errors
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', options.theme)
    document.documentElement.setAttribute('data-font', options.fontStyle)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(options))
    } catch {
      // Ignore
    }
  }, [options])

  const updateOption = (key, value) => {
    setOptions((prev) => ({ ...prev, [key]: value }))
  }

  const resetOptions = () => {
    setOptions(DEFAULT_CUSTOM_OPTIONS)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore
    }
  }

  const config = useMemo(() => {
    const groom = WEDDING_CONFIG.couple.groomName
    const bride = WEDDING_CONFIG.couple.brideName

    return {
      ...WEDDING_CONFIG,
      couple: {
        ...WEDDING_CONFIG.couple,
        groomName: groom,
        brideName: bride,
        monogram: WEDDING_CONFIG.couple.monogram || `${groom[0] || 'B'} & ${bride[0] || 'D'}`,
      },
      mainWedding: {
        ...WEDDING_CONFIG.mainWedding,
      },
      getGoogleCalendarUrl: WEDDING_CONFIG.getGoogleCalendarUrl,
      getWhatsAppShareUrl: WEDDING_CONFIG.getWhatsAppShareUrl,
    }
  }, [])

  return (
    <WeddingContext.Provider value={{ options, updateOption, resetOptions, config }}>
      {children}
    </WeddingContext.Provider>
  )
}

export function useWeddingConfig() {
  const ctx = useContext(WeddingContext)
  if (!ctx) {
    return {
      options: DEFAULT_CUSTOM_OPTIONS,
      updateOption: () => { },
      resetOptions: () => { },
      config: WEDDING_CONFIG,
    }
  }
  return ctx
}
