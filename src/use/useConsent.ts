import { computed, ref } from 'vue'

/**
 * GDPR-style consent gates for third-party scripts. One independent gate per
 * purpose, each with its own remembered decision:
 *
 *   - `useConsent()`          payment scripts (PayPal, Stripe ...). Call
 *                             `request()` in the purchase flow; load the SDK
 *                             only when `isAccepted.value === true`.
 *   - `useAnalyticsConsent()` Google Analytics. Requested on the first visit
 *                             (see useAnalytics); nothing loads before Accept.
 *
 * `request()` shows the banner unless the user already decided, `reopen()`
 * always shows it, so a decision can be changed (footer "Cookie settings").
 */

type Decision = 'accepted' | 'declined' | null

function createConsent(storageKey: string) {
  const read = (): Decision => {
    if (typeof window === 'undefined') return null
    try {
      const v = window.localStorage.getItem(storageKey)
      return v === 'accepted' || v === 'declined' ? v : null
    } catch {
      return null
    }
  }

  const write = (value: Decision) => {
    try {
      if (value) window.localStorage.setItem(storageKey, value)
      else window.localStorage.removeItem(storageKey)
    } catch {
      /* localStorage unavailable */
    }
  }

  const decision = ref<Decision>(read())
  const isVisible = ref(false)

  const isAccepted = computed(() => decision.value === 'accepted')
  const isDeclined = computed(() => decision.value === 'declined')
  const isDecided = computed(() => decision.value !== null)

  const decide = (value: Decision) => {
    decision.value = value
    write(value)
    isVisible.value = false
  }

  /** Show the banner unless the user already decided. */
  const request = () => {
    if (decision.value === null) isVisible.value = true
  }

  /** Show the banner again so an earlier decision can be changed. */
  const reopen = () => {
    isVisible.value = true
  }

  const accept = () => decide('accepted')
  const decline = () => decide('declined')
  const reset = () => decide(null)

  return { isAccepted, isDeclined, isDecided, isVisible, request, reopen, accept, decline, reset }
}

const paymentConsent = createConsent('hyperg8.paymentConsent.v1')
const analyticsConsent = createConsent('hyperg8.analyticsConsent.v1')

export const useAnalyticsConsent = () => analyticsConsent

export default function useConsent() {
  return paymentConsent
}
