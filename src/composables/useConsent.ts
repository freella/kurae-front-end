import { computed, ref } from 'vue'

export interface ConsentPreferences {
  necessary: true
  analytics: boolean
  updatedAt: string
}

const STORAGE_KEY = 'kurae_consent_v1'

function loadStoredConsent(): ConsentPreferences | null {
  if (typeof window === 'undefined' || typeof window.localStorage?.getItem !== 'function') {
    return null
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>
    if (typeof parsed.analytics !== 'boolean') return null
    return {
      necessary: true,
      analytics: parsed.analytics,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    }
  } catch {
    return null
  }
}

const consentState = ref<ConsentPreferences | null>(loadStoredConsent())

export function hasAnalyticsConsent(): boolean {
  return consentState.value?.analytics === true
}

export function useConsent() {
  const hasDecided = computed(() => consentState.value !== null)
  const analyticsAllowed = computed(() => consentState.value?.analytics === true)

  function savePreferences(analytics: boolean) {
    const next: ConsentPreferences = {
      necessary: true,
      analytics,
      updatedAt: new Date().toISOString(),
    }
    consentState.value = next
    if (typeof window !== 'undefined' && typeof window.localStorage?.setItem === 'function') {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignora erro de armazenamento em modo privado restrito
      }
    }
  }

  function acceptAll() {
    savePreferences(true)
  }

  function rejectOptional() {
    savePreferences(false)
  }

  function reopenBanner() {
    consentState.value = null
  }

  return {
    consentState,
    hasDecided,
    analyticsAllowed,
    acceptAll,
    rejectOptional,
    reopenBanner,
  }
}
