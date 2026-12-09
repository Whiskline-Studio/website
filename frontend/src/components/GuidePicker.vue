<script setup lang="ts">
import type { Guide } from "../data/community";
import { useTranslations } from "../composables/useTranslations";
import { localizedText } from "../composables/useGuide";

defineProps<{ guides: Guide[] }>();
const selected = defineModel<string>({ required: true });
const { t, currentLocale } = useTranslations();
</script>

<template>
  <div class="mb-8 flex flex-wrap gap-2" role="group" :aria-label="t('community.archives.guidesLabel')">
    <button
      v-for="item in guides"
      :key="item.id"
      type="button"
      :aria-pressed="selected === item.id"
      class="rounded-xl border px-4 py-2 text-xs font-black uppercase italic tracking-widest transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
      :class="selected === item.id ? 'border-[var(--wl-mint)] bg-[var(--wl-mint)] text-[var(--wl-ink)]' : 'border-white/15 text-white/70 hover:border-white/40 hover:text-white'"
      @click="selected = item.id"
    >
      {{ localizedText(item.title, currentLocale) }}
    </button>
  </div>
</template>
