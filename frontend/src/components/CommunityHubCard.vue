<script setup lang="ts">
import { useTranslations } from "../composables/useTranslations";
import type { CommunitySection } from "../data/community";
import BaseCard from "./BaseCard.vue";

defineProps<{
  section: CommunitySection;
  index: number;
  count?: number;
}>();

const { t } = useTranslations();

// Caminhos dos ícones (stroke, viewBox 24x24)
const icons = {
  bolt: "M13 10V3L4 14h7v7l9-11h-7z",
  book: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  gift: "M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7",
};
</script>

<template>
  <router-link
    :to="section.to"
    class="hub-card group block h-full"
    :style="{ '--delay': `${index * 0.1}s` }"
  >
    <BaseCard>
      <!-- ícone grande esmaecido de fundo -->
      <svg
        class="absolute -right-6 -bottom-6 w-44 h-44 text-[#43cb9c]/[0.06] group-hover:text-[#43cb9c]/[0.12] transition-colors duration-500 pointer-events-none"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"
      >
        <path stroke-linecap="round" stroke-linejoin="round" :d="icons[section.icon]" />
      </svg>

      <div class="relative flex items-start justify-between mb-8">
        <div
          class="w-14 h-14 rounded-2xl bg-[#43cb9c]/10 border border-[#43cb9c]/30 flex items-center justify-center shadow-[0_0_20px_rgba(67,203,156,0.2)] group-hover:shadow-[0_0_28px_rgba(67,203,156,0.4)] transition-shadow duration-500"
        >
          <svg class="w-7 h-7 text-[#43cb9c]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" :d="icons[section.icon]" />
          </svg>
        </div>

        <div class="flex items-center gap-3">
          <span class="font-mono text-xs text-[#43cb9c]/60">0{{ index + 1 }}</span>
          <span
            v-if="!section.ready"
            class="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60"
          >
            {{ t("community.soon") }}
          </span>
          <span
            v-else
            class="px-3 py-1 rounded-full bg-[#43cb9c]/10 border border-[#43cb9c]/25 text-[10px] font-bold uppercase tracking-[0.2em] text-[#43cb9c]"
          >
            {{ t("community.live") }}
          </span>
        </div>
      </div>

      <h2 class="relative text-3xl font-black uppercase italic tracking-tighter leading-none mb-4">
        {{ t(section.titleKey) }}
      </h2>
      <p class="relative text-gray-300 leading-relaxed mb-6">
        {{ t(section.descKey) }}
      </p>

      <p v-if="count" class="relative mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">
        <span class="text-lg font-black text-[#43cb9c]">{{ count }}</span> {{ t(`community.hub.${count === 1 ? 'unitsOne' : 'units'}.${section.id}`) }}
      </p>

      <span
        class="relative mt-auto inline-flex items-center gap-2 text-xs font-black uppercase italic tracking-widest text-[#43cb9c]"
      >
        {{ t("community.open") }}
        <span class="arrow inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
      </span>
    </BaseCard>
  </router-link>
</template>

<style scoped>
.hub-card {
  opacity: 0;
  animation: hub-card-in 0.8s var(--delay) cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes hub-card-in {
  from { opacity: 0; transform: translateY(30px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .hub-card {
    animation: none;
    opacity: 1;
  }
  .arrow {
    transition: none;
  }
}
</style>
