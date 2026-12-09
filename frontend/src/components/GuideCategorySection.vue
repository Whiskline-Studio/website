<script setup lang="ts">
import { useTranslations } from "../composables/useTranslations";
import { localizedText } from "../composables/useGuide";
import type { GuideCategory } from "../data/community";

defineProps<{ category: GuideCategory }>();
const { t, currentLocale } = useTranslations();
</script>

<template>
  <section :aria-labelledby="`cat-${category.id}`" class="rounded-2xl border border-white/10 bg-white/[0.06] p-6 md:p-8">
    <div class="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h2 :id="`cat-${category.id}`" class="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">
        {{ localizedText(category.title, currentLocale) }}
      </h2>
      <span class="font-mono text-[11px] text-white/60">{{ t(`community.archives.kind.${category.kind}`) }} · {{ category.entries.length }}</span>
    </div>

    <ul v-if="category.entries.length" class="divide-y divide-white/10">
      <li v-for="entry in category.entries" :key="entry.id" class="py-3 first:pt-0 last:pb-0">
        <p class="font-bold text-white">{{ localizedText(entry.name, currentLocale) }}</p>
        <p v-if="entry.description" class="mt-1 text-sm leading-relaxed text-gray-300">{{ localizedText(entry.description, currentLocale) }}</p>
      </li>
    </ul>
    <p v-else class="text-sm text-gray-400">{{ t("community.archives.noEntries") }}</p>
  </section>
</template>
