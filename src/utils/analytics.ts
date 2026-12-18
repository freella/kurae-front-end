import { track } from '@vercel/analytics'
import { hasAnalyticsConsent } from '@/composables/useConsent'

export function trackEvent(eventName: string) {
  if (!hasAnalyticsConsent()) return
  try {
    track(eventName)
  } catch {
    // Analytics nunca deve interromper o fluxo principal
  }
}
