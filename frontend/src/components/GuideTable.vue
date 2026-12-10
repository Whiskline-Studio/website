<script setup lang="ts">
import { computed } from "vue";
import { useTranslations } from "../composables/useTranslations";
import type { GuideSortKey, useGuideSearch } from "../composables/useGuideSearch";

const props = defineProps<{ search: ReturnType<typeof useGuideSearch> }>();
const { t } = useTranslations();
// refs extraídos aqui (não mutam a prop): o template os usa já desembrulhados
const { input, category } = props.search;

const COLUMNS: GuideSortKey[] = ["name", "category"];

const ariaSort = (key: GuideSortKey) =>
  props.search.sortKey.value !== key ? "none" : props.search.sortDir.value === "asc" ? "ascending" : "descending";
const arrow = (key: GuideSortKey) => (props.search.sortKey.value !== key ? "↕" : props.search.sortDir.value === "asc" ? "↑" : "↓");

const resultsText = computed(() =>
  t(props.search.filtered.value.length === 1 ? "community.archives.resultsOne" : "community.archives.resultsOther", {
    n: props.search.filtered.value.length,
  }),
);
</script>

<template>
  <section :aria-label="t('community.archives.tableLabel')">
    <div class="mb-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 md:p-5">
      <div class="relative">
        <label for="guide-search" class="sr-only">{{ t("community.archives.searchLabel") }}</label>
        <svg class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          id="guide-search"
          v-model="input"
          type="search"
          autocomplete="off"
          :placeholder="t('community.archives.searchPlaceholder')"
          class="w-full rounded-xl border border-white/15 bg-black/30 py-3 pl-11 pr-4 text-sm not-italic text-white placeholder:text-white/40 focus:border-[var(--wl-mint)] focus:outline-none"
        />
      </div>

      <div class="mt-4 flex flex-wrap gap-2" role="group" :aria-label="t('community.archives.categoryLabel')">
        <button
          type="button"
          class="chip"
          :class="{ on: !category }"
          :aria-pressed="!category"
          @click="category = ''"
        >
          {{ t("community.archives.allCategories") }}
        </button>
        <button
          v-for="c in search.categories.value"
          :key="c.id"
          type="button"
          class="chip"
          :class="{ on: category === c.id }"
          :aria-pressed="category === c.id"
          @click="category = c.id"
        >
          {{ search.categoryTitle(c) }}
        </button>
      </div>

      <div class="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3">
        <p role="status" aria-live="polite" class="text-sm text-white/70">{{ resultsText }}</p>
        <button v-if="search.hasFilters.value" type="button" class="text-xs font-bold text-[var(--wl-mint-light)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]" @click="search.clear()">
          {{ t("community.archives.clear") }}
        </button>
      </div>
    </div>

    <p v-if="!search.filtered.value.length" class="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center text-sm text-gray-300">
      {{ t(search.total.value ? "community.archives.emptyFiltered" : "community.archives.noEntries") }}
    </p>

    <!-- uma só tabela: em telas pequenas cada linha vira um card (sem rolagem horizontal) -->
    <table v-else class="block w-full rounded-2xl border border-white/10 bg-white/[0.06] md:table md:border-separate md:border-spacing-0">
      <caption class="sr-only">{{ t("community.archives.tableLabel") }}</caption>
      <thead class="sr-only md:not-sr-only md:table-header-group">
        <tr>
          <th v-for="key in COLUMNS" :key="key" scope="col" :aria-sort="ariaSort(key)" class="border-b border-white/10 px-5 py-3 text-left">
            <button type="button" class="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-white/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]" @click="search.toggleSort(key)">
              {{ t(`community.archives.col.${key}`) }}
              <span aria-hidden="true" :class="search.sortKey.value === key ? 'text-[var(--wl-mint)]' : 'text-white/30'">{{ arrow(key) }}</span>
            </button>
          </th>
          <th scope="col" class="border-b border-white/10 px-5 py-3 text-left text-[11px] font-black uppercase tracking-widest text-white/70">
            {{ t("community.archives.col.description") }}
          </th>
        </tr>
      </thead>
      <tbody class="block md:table-row-group">
        <tr v-for="row in search.filtered.value" :key="row.id" class="block border-b border-white/10 px-5 py-4 last:border-b-0 md:table-row md:p-0">
          <th scope="row" class="block text-left font-bold text-white md:table-cell md:border-b md:border-white/10 md:px-5 md:py-3 md:align-top">{{ row.name }}</th>
          <td class="mt-1 block font-mono text-[11px] text-[var(--wl-mint-light)] md:mt-0 md:table-cell md:border-b md:border-white/10 md:px-5 md:py-3 md:align-top">{{ row.categoryTitle }}</td>
          <td class="mt-1 block text-sm leading-relaxed text-gray-300 md:mt-0 md:table-cell md:border-b md:border-white/10 md:px-5 md:py-3 md:align-top">{{ row.description }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.chip {
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  padding: 0.4rem 0.9rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.75);
  transition: background 0.2s, color 0.2s, border-color 0.2s;
}
.chip:hover {
  color: #fff;
}
.chip.on {
  border-color: var(--wl-mint);
  background: var(--wl-mint);
  color: var(--wl-ink);
}
.chip:focus-visible {
  outline: 2px solid var(--wl-mint);
  outline-offset: 2px;
}
</style>
