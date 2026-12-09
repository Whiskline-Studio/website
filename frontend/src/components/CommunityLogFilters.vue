<script setup lang="ts">
import { computed, ref } from "vue";
import { LOG_STATUSES, type LogStatus } from "../data/community";
import type { LogViewMode } from "../composables/useLogFilters";
import { useTranslations } from "../composables/useTranslations";
import CommunityLogProjectCards, { type LogProjectOption } from "./CommunityLogProjectCards.vue";

const props = defineProps<{
  projectOptions: LogProjectOption[];
  /** Total de logs sem filtro (tile "Todos"). */
  totalAll: number;
  /** Resultado do filtro atual. */
  total: number;
  hasFilters: boolean;
}>();
const emit = defineEmits<{ clear: [] }>();

const project = defineModel<string>("project", { required: true });
const status = defineModel<LogStatus | "">("status", { required: true });
const query = defineModel<string>("query", { required: true });
const mode = defineModel<LogViewMode>("mode", { required: true });

const { t } = useTranslations();

// entra recolhido quando a página já abre com filtro (ex.: botões "Novidades" do hub)
const open = ref(!props.hasFilters);
const onClear = () => {
  emit("clear");
  open.value = true;
};

const resultsText = computed(() =>
  t(props.total === 1 ? "community.logs.resultsOne" : "community.logs.resultsOther", { n: props.total }),
);

// pílulas dos filtros ativos (cada uma remove só o seu filtro)
const activeProject = computed(() => props.projectOptions.find((o) => o.id === project.value));
const pills = computed(() => {
  const list: { key: string; label: string; accent?: string; remove: () => void }[] = [];
  if (project.value) list.push({ key: "p", label: activeProject.value?.name ?? project.value, accent: activeProject.value?.accent, remove: () => (project.value = "") });
  if (status.value) list.push({ key: "s", label: t(`community.status.${status.value}`), remove: () => (status.value = "") });
  if (query.value.trim()) list.push({ key: "q", label: `“${query.value.trim()}”`, remove: () => (query.value = "") });
  return list;
});

const statusOptions = computed<{ value: LogStatus | ""; label: string }[]>(() => [
  { value: "", label: t("community.logs.allStatuses") },
  ...LOG_STATUSES.map((value) => ({ value, label: t(`community.status.${value}`) })),
]);
const modeOptions = computed<{ value: LogViewMode; label: string }[]>(() => [
  { value: "quick", label: t("community.logs.modeQuick") },
  { value: "full", label: t("community.logs.modeFull") },
]);
</script>

<template>
  <section class="filters" :aria-label="t('community.logs.searchLabel')">
    <!-- linha principal: busca, painel de filtros e modo de leitura -->
    <div class="flex flex-wrap items-center gap-3">
      <div class="relative min-w-[14rem] flex-1">
        <label for="log-search" class="sr-only">{{ t("community.logs.searchLabel") }}</label>
        <svg class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input id="log-search" v-model="query" type="search" autocomplete="off" :placeholder="t('community.logs.searchPlaceholder')" class="search" />
      </div>

      <button type="button" class="toggle" :class="{ on: open }" :aria-expanded="open" aria-controls="log-filter-panel" @click="open = !open">
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 5h18l-7 8v6l-4-2v-4L3 5z" />
        </svg>
        {{ t("community.logs.filtersToggle") }}
        <span v-if="pills.length" class="badge-n">{{ pills.length }}</span>
        <span class="inline-block transition-transform" :class="open ? 'rotate-180' : ''" aria-hidden="true">↓</span>
      </button>

      <div class="segmented" role="group" :aria-label="t('community.logs.modeLabel')">
        <button v-for="option in modeOptions" :key="option.value" type="button" :class="{ on: mode === option.value }" :aria-pressed="mode === option.value" @click="mode = option.value">
          {{ option.label }}
        </button>
      </div>
    </div>

    <!-- painel: projetos (tiles) e status -->
    <div v-show="open" id="log-filter-panel" class="mt-5 space-y-4">
      <div role="group" :aria-label="t('community.logs.projectLabel')">
        <CommunityLogProjectCards v-model="project" :options="projectOptions" :total="totalAll" />
      </div>

      <div class="segmented" role="group" :aria-label="t('community.logs.statusLabel')">
        <button v-for="option in statusOptions" :key="option.value || 'all'" type="button" :class="{ on: status === option.value }" :aria-pressed="status === option.value" @click="status = option.value">
          <span v-if="option.value" class="dot" :class="`dot-${option.value}`" aria-hidden="true"></span>
          {{ option.label }}
        </button>
      </div>
    </div>

    <!-- rodapé: filtros ativos, contador e limpar -->
    <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
      <ul class="flex flex-wrap items-center gap-2">
        <li v-for="pill in pills" :key="pill.key">
          <button type="button" class="pill" :aria-label="`${t('community.logs.removeFilter')}: ${pill.label}`" @click="pill.remove()">
            <span v-if="pill.accent" class="h-2 w-2 shrink-0 rounded-full" :style="{ background: pill.accent }" aria-hidden="true"></span>
            {{ pill.label }}
            <span aria-hidden="true">✕</span>
          </button>
        </li>
      </ul>
      <div class="ml-auto flex items-center gap-3">
        <p role="status" aria-live="polite" class="text-sm text-white/70">{{ resultsText }}</p>
        <button v-if="hasFilters" type="button" class="clear" @click="onClear">{{ t("community.logs.clear") }}</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* uma única superfície de vidro; tudo usa a paleta oficial (styles/palette.css) */
.filters {
  margin-bottom: 2.5rem;
  border-radius: 1.1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  padding: 1rem;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}
@media (min-width: 768px) {
  .filters {
    padding: 1.25rem;
  }
}

.search {
  width: 100%;
  border-radius: 0.8rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(0, 0, 0, 0.3);
  padding: 0.8rem 1rem 0.8rem 2.75rem;
  font-size: 0.9rem;
  font-style: normal;
  color: #fff;
  transition: border-color 0.2s;
}
.search::placeholder {
  color: rgba(255, 255, 255, 0.4);
}
.search:focus {
  border-color: var(--wl-mint);
  outline: none;
}

.toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.8rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  padding: 0.8rem 1rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
  transition: border-color 0.2s, background 0.2s;
}
.toggle:hover,
.toggle.on {
  border-color: var(--wl-mint);
  color: var(--wl-cream);
}
.badge-n {
  border-radius: 9999px;
  background: var(--wl-mint);
  padding: 0 0.4rem;
  font-size: 0.7rem;
  color: var(--wl-ink);
}

/* controle segmentado: modo de leitura e status */
.segmented {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(0, 0, 0, 0.3);
  padding: 0.25rem;
}
.segmented button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 9999px;
  padding: 0.45rem 1rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.7);
  transition: background 0.2s, color 0.2s;
}
.segmented button:hover {
  color: #fff;
}
.segmented button.on {
  background: var(--wl-mint);
  color: var(--wl-ink);
}

/* bolinha de status: mesmo estilo do badge do card (preenchido, contorno, tracejado) */
.dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
}
.dot-released {
  background: var(--wl-mint);
}
.dot-in_test {
  border: 2px solid var(--wl-mint);
}
.dot-in_dev {
  border: 1.5px dashed var(--wl-cream);
}
.on .dot-released {
  background: var(--wl-ink);
}
.on .dot-in_test,
.on .dot-in_dev {
  border-color: var(--wl-ink);
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 9999px;
  border: 1px solid color-mix(in srgb, var(--wl-mint) 50%, transparent);
  background: color-mix(in srgb, var(--wl-mint) 10%, transparent);
  padding: 0.3rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--wl-mint-light);
  transition: background 0.2s;
}
.pill:hover {
  background: color-mix(in srgb, var(--wl-mint) 22%, transparent);
}
.clear {
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  padding: 0.3rem 0.85rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
  transition: border-color 0.2s, color 0.2s;
}
.clear:hover {
  border-color: var(--wl-mint);
  color: var(--wl-mint-light);
}

.toggle:focus-visible,
.segmented button:focus-visible,
.pill:focus-visible,
.clear:focus-visible {
  outline: 2px solid var(--wl-mint);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .search,
  .toggle,
  .segmented button,
  .pill,
  .clear {
    transition: none;
  }
}
</style>
