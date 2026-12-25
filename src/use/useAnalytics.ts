import { onBeforeUnmount, onMounted, watch, type Ref } from 'vue'
import { analytics } from '@/data/company'
import { useAnalyticsConsent } from '@/use/useConsent'

/**
 * Google Analytics 4, loaded only after the visitor accepted the banner.
 *
 * What is measured:
 *   - time on site   GA4's own engagement time (counts only while the tab is
 *                    in the foreground), no custom code needed
 *   - `game_view`    once per game and page load, when its card was really
 *                    looked at. `games_seen` is the running count (1, 2, 3 ...)
 *   - `link_click`   every link, with `link_type` game | external | contact |
 *                    nav, and for games also `game_id` + `game_platform`
 *
 * `game_id`, `game_platform`, `link_type` and `games_seen` are registered as
 * custom dimensions in the GA property. A new parameter has to be registered
 * there too before reports can show it.
 */

declare global {
  interface Window {
    dataLayer?: unknown[]
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}

const id = analytics.measurementId
const isLocal = /^(localhost|127\.|192\.168\.|10\.|\[::1\])/.test(window.location.hostname)

/** False on localhost, so development never pollutes the numbers. */
export const analyticsAvailable = !!id && !isLocal

const consent = useAnalyticsConsent()
let loaded = false

function gtag(..._args: unknown[]) {
  // gtag.js only understands the real `arguments` object, not an array.
  window.dataLayer!.push(arguments)
}

function enable() {
  window[`ga-disable-${id}`] = false
  if (loaded) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  gtag('js', new Date())
  gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.appendChild(script)
}

/** Consent withdrawn: stop sending and remove the `_ga*` cookies. */
function disable() {
  window[`ga-disable-${id}`] = true
  const host = window.location.hostname.split('.')
  const domains = ['', ...host.map((_, i) => `; domain=.${host.slice(i).join('.')}`)]
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0]
    if (!/^_ga(_|$)/.test(name)) continue
    for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`
  }
}

function track(event: string, params: Record<string, string | number>) {
  if (analyticsAvailable && consent.isAccepted.value) gtag('event', event, params)
}

function onLinkClick(e: MouseEvent) {
  // `auxclick` also fires for the right button, which opens nothing.
  if (e.type === 'auxclick' && e.button !== 1) return
  const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]')
  if (!link) return

  const { gamePlatform } = link.dataset
  const gameId = link.closest<HTMLElement>('[data-game-id]')?.dataset.gameId
  const href = link.getAttribute('href') || ''

  let type = 'external'
  if (gameId && gamePlatform) type = 'game'
  else if (link.protocol === 'mailto:') type = 'contact'
  else if (href.startsWith('#') || link.origin === window.location.origin) type = 'nav'

  track('link_click', {
    link_type: type,
    // Never send an email address to GA.
    link_url: type === 'contact' ? 'mailto' : type === 'nav' ? href : link.href,
    ...(gameId && { game_id: gameId }),
    ...(gamePlatform && { game_platform: gamePlatform }),
  })
}

/** Call once at app start: asks for consent, follows it, tracks link clicks. */
export function initAnalytics() {
  if (!analyticsAvailable) return
  watch(consent.isAccepted, on => (on ? enable() : disable()), { immediate: true })
  consent.request()
  // Capture phase, so handlers that stop the event cannot hide a click.
  document.addEventListener('click', onLinkClick, true)
  document.addEventListener('auxclick', onLinkClick, true)
}

const SEEN_AFTER_MS = 1000
const seenGames = new Set<string>()

/**
 * Reports a game as seen once half of its card, or a card filling half of the
 * screen (tall cards on phones), stayed in view for a second. Scrolling past
 * does not count.
 */
export function useGameView(target: Ref<HTMLElement | null>, gameId: string) {
  if (!analyticsAvailable) return
  let observer: IntersectionObserver | null = null
  let timer = 0

  const stop = () => {
    observer?.disconnect()
    observer = null
    window.clearTimeout(timer)
    timer = 0
  }

  const start = () => {
    if (!target.value || seenGames.has(gameId)) return
    observer = new IntersectionObserver(
      entries => {
        const entry = entries[entries.length - 1]
        const screen = entry.rootBounds?.height || window.innerHeight
        const inView =
          entry.intersectionRatio >= 0.5 || entry.intersectionRect.height >= screen * 0.5
        if (!inView) {
          window.clearTimeout(timer)
          timer = 0
        } else if (!timer) {
          timer = window.setTimeout(() => {
            stop()
            seenGames.add(gameId)
            track('game_view', { game_id: gameId, games_seen: seenGames.size })
          }, SEEN_AFTER_MS)
        }
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    )
    observer.observe(target.value)
  }

  onMounted(() => {
    watch(consent.isAccepted, on => (on ? start() : stop()), { immediate: true })
  })
  onBeforeUnmount(stop)
}
