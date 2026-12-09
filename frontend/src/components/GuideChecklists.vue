<script setup lang="ts">
import { useTranslations } from "../composables/useTranslations";
import { localizedText } from "../composables/useGuide";
import type { Checklist } from "../data/community";

defineProps<{ checklists: Checklist[] }>();
const { t, currentLocale } = useTranslations();
</script>

<template>
  <div class="space-y-6">
    <section v-for="list in checklists" :key="list.id" :aria-labelledby="`chk-${list.id}`" class="rounded-2xl border border-white/10 bg-white/[0.06] p-6 md:p-8">
      <div class="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 :id="`chk-${list.id}`" class="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">
          {{ localizedText(list.title, currentLocale) }}
        </h2>
        <span class="font-mono text-[11px] text-white/60">{{ t("community.archives.itemsCount", { n: list.items.length }) }}</span>
      </div>

      <ul class="space-y-3">
        <li v-for="item in list.items" :key="item.id" class="flex items-start gap-3">
          <span class="mt-1 h-4 w-4 shrink-0 rounded border border-white/30" aria-hidden="true"></span>
          <div class="min-w-0">
            <p class="text-white">{{ localizedText(item.label, currentLocale) }}</p>
            <p v-if="item.hint" class="mt-0.5 text-sm text-gray-400">{{ localizedText(item.hint, currentLocale) }}</p>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>
