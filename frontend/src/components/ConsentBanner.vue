<script setup lang="ts">
import { useConsent } from "../composables/useConsent";
import { useTranslations } from "../composables/useTranslations";

const { needsConsent, accept, decline } = useConsent();
const { t } = useTranslations();
</script>

<template>
  <Transition name="consent">
    <div
      v-if="needsConsent"
      role="dialog"
      aria-live="polite"
      class="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[60] bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl"
    >
      <p class="text-sm text-white/80 leading-relaxed mb-4">{{ t("consent.message") }}</p>
      <div class="flex gap-3 justify-end">
        <button
          type="button"
          class="px-4 py-2 text-sm rounded-xl border border-white/10 text-white/70 hover:border-white/30 hover:text-white transition-colors"
          @click="decline"
        >
          {{ t("consent.decline") }}
        </button>
        <button
          type="button"
          class="px-4 py-2 text-sm rounded-xl bg-[#43cb9c] text-[#07110d] font-semibold hover:bg-[#36a880] transition-colors"
          @click="accept"
        >
          {{ t("consent.accept") }}
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.consent-enter-active,
.consent-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.consent-enter-from,
.consent-leave-to {
  opacity: 0;
  transform: translateY(1rem);
}
@media (prefers-reduced-motion: reduce) {
  .consent-enter-active,
  .consent-leave-active {
    transition: none;
  }
}
</style>
