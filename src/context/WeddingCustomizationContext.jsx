import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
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

function readInitialOptions() {
  if (typeof window === 'undefined') return DEFAULT_CUSTOM_OPTIONS
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return { ...DEFAULT_CUSTOM_OPTIONS, ...JSON.parse(saved) }
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_CUSTOM_OPTIONS
}

const WeddingContext = createContext(null)

export function WeddingCustomizationProvider({ children }) {
  const [options, setOptions] = useState(readInitialOptions)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', options.theme)
    document.documentElement.setAttribute('data-font', options.fontStyle)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(options))
    } catch {
      // Ignore
    }
  }, [options])

  const updateOption = useCallback((key, value) => {
    setOptions((prev) => ({ ...prev, [key]: value }))
  }, [])

  const resetOptions = useCallback(() => {
    setOptions(DEFAULT_CUSTOM_OPTIONS)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore
    }
  }, [])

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

  const contextValue = useMemo(
    () => ({ options, updateOption, resetOptions, config }),
    [options, updateOption, resetOptions, config]
  )

  return (
    <WeddingContext.Provider value={contextValue}>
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
