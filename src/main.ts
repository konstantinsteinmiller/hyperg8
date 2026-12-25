import { createApp } from 'vue'
import App from '@/App.vue'
import { i18n, initLocale } from '@/i18n'
import { initAnalytics } from '@/use/useAnalytics'
import '@/style.scss'

const app = createApp(App)
app.use(i18n)

// Loads Google Analytics only once the visitor accepted the cookie badge.
initAnalytics()

// Detect the browser language and lazy-load it before mounting.
// If the user is `en-*` (or anything we don't ship), this resolves instantly
// because `en` is bundled with the first paint — no extra network request.
initLocale().finally(() => app.mount('#app'))
