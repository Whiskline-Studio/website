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
      class="consent fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-[60] overflow-hidden bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl"
    >
      <!-- glow de fundo -->
      <div
        class="pointer-events-none absolute -top-12 -left-12 w-40 h-40 rounded-full bg-accent/20 blur-3xl"
      ></div>
      <!-- linha de acento -->
      <div
        class="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-accent to-transparent opacity-80"
      ></div>

      <div class="relative z-10 flex gap-4 items-start">
        <!-- cookie -->
        <div
          class="cookie shrink-0 w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center shadow-[0_0_20px_rgb(var(--wl-accent-rgb)/0.25)]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" class="w-8 h-8" fill="none">
            <!-- corpo com mordida no canto superior direito -->
            <path
              d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5 3.5 3.5 0 0 1-3.6-3.4A3.5 3.5 0 0 1 14.6 5.4 3.4 3.4 0 0 1 12 2.5Z"
              class="fill-accent"
            />
            <!-- gotas de chocolate -->
            <circle cx="8.5" cy="9" r="1.3" fill="#07110d" />
            <circle cx="12.5" cy="13" r="1.4" fill="#07110d" />
            <circle cx="7.5" cy="15" r="1.1" fill="#07110d" />
            <circle cx="15.5" cy="17" r="1.2" fill="#07110d" />
            <circle cx="11" cy="18.5" r="0.9" fill="#07110d" />
          </svg>
        </div>

        <p class="text-sm text-white/80 leading-relaxed">{{ t("consent.message") }}</p>
      </div>

      <div class="relative z-10 flex gap-3 justify-end mt-4">
        <button
          type="button"
          class="px-4 py-2 text-sm rounded-xl border border-white/10 text-white/70 hover:border-white/30 hover:text-white transition-colors"
          @click="decline"
        >
          {{ t("consent.decline") }}
        </button>
        <button
          type="button"
          class="px-4 py-2 text-sm rounded-xl bg-accent text-[#07110d] font-semibold shadow-[0_0_18px_rgb(var(--wl-accent-rgb)/0.4)] hover:bg-[#36a880] hover:-translate-y-0.5 transition-all"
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

.cookie {
  animation: cookie-float 3.5s ease-in-out infinite;
}
@keyframes cookie-float {
  0%,
  100% {
    transform: translateY(0) rotate(-4deg);
  }
  50% {
    transform: translateY(-3px) rotate(4deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .consent-enter-active,
  .consent-leave-active {
    transition: none;
  }
  .cookie {
    animation: none;
  }
}
</style>
