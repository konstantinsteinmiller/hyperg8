<template lang="pug">
transition(name="cookie-badge")
  aside.cookie-badge(v-if="visible" role="region" :aria-label="$t('cookies.aria')")
    p.cookie-badge__copy
      | {{ $t('cookies.body') }}
      |
      |
      button.cookie-badge__link(type="button" @click="modals.open('privacy')") {{ $t('footer.privacy') }}
    .cookie-badge__actions
      button.cookie-badge__btn(type="button" @click="consent.decline") {{ $t('cookies.decline') }}
      button.cookie-badge__btn(type="button" @click="consent.accept") {{ $t('cookies.accept') }}
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAnalyticsConsent } from '@/use/useConsent'
import useModals from '@/use/useModals'

const consent = useAnalyticsConsent()
const modals = useModals()

// Steps aside while a modal is open, so the policy can be read before deciding.
const visible = computed(() => consent.isVisible.value && !modals.active.value)
</script>

<style lang="scss" scoped>
.cookie-badge {
  position: fixed;
  right: max(12px, env(safe-area-inset-right));
  bottom: max(12px, env(safe-area-inset-bottom));
  z-index: 65;
  width: min(280px, calc(100vw - 24px));
  padding: 12px 14px;
  border-radius: 14px;
  background: #0b0d1c;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 16px 40px -16px rgba(0, 0, 0, 0.7);
  color: rgba(235, 238, 255, 0.86);

  &__copy {
    margin: 0 0 10px;
    font-size: 0.8rem;
    line-height: 1.45;
  }

  &__link {
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    color: #a9c0ff;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
    &:hover { color: #fff; }
  }

  &__actions {
    display: flex;
    gap: 8px;
  }

  // Both answers look the same on purpose: consent must be a free choice.
  &__btn {
    flex: 1;
    min-height: 36px;
    padding: 6px 10px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 200ms ease;
    &:hover { background: rgba(255, 255, 255, 0.18); }
  }
}

.cookie-badge-enter-active,
.cookie-badge-leave-active { transition: opacity 240ms ease, transform 240ms ease; }
.cookie-badge-enter-from,
.cookie-badge-leave-to { opacity: 0; transform: translateY(12px); }
</style>
