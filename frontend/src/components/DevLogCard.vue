<script setup lang="ts">
import { computed, ref } from "vue";
import { useTranslations, type Locale } from "../composables/useTranslations";
import { useProjectStore } from "../stores/projectStore";
import { localizedLog } from "../composables/useCommunityManifest";
import type { DevLog, LogStatus } from "../data/community";

const props = defineProps<{ log: DevLog }>();

const { t, currentLocale } = useTranslations();
const projectStore = useProjectStore();

const open = ref(false);

const content = computed(() => localizedLog(props.log, currentLocale.value));

const project = computed(() => projectStore.getProjectById(props.log.projectId));

const projectName = computed(() => {
  if (!project.value) return props.log.projectId;
  return currentLocale.value ? project.value[currentLocale.value].title : project.value.pt.title;
});

// Cor do projeto (fallback: mint do site)
const accent = computed(() => project.value?.accentColor ?? "#43cb9c");

// Data formatada pelo idioma ativo
const INTL_LOCALE: Record<Locale, string> = { pt: "pt-BR", en: "en-US", es: "es-ES" };
const formattedDate = computed(() => {
  // data ISO sem horário: fixa o fuso em UTC para não "voltar um dia"
  const date = new Date(props.log.date);
  return new Intl.DateTimeFormat(INTL_LOCALE[currentLocale.value ?? "pt"], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
});

// Mesma paleta do site: o status muda pelo estilo, não por cores novas
const STATUS_CLASS: Record<LogStatus, string> = {
  released: "bg-[#43cb9c] text-[#07110d] border-[#43cb9c]",
  in_test: "bg-[#43cb9c]/10 text-[#6ae5bb] border-[#43cb9c]/50",
  in_dev: "bg-transparent text-[#e8fbf4]/80 border-[#e8fbf4]/40 border-dashed",
};

const panelId = computed(() => `devlog-${props.log.id}`);
</script>

<template>
  <article
    class="devlog group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-colors duration-300"
    :style="{ '--accent': accent, '--accent-soft': `color-mix(in srgb, ${accent} 65%, #ffffff)` }"
  >
    <!-- faixa lateral e brilho na cor do projeto -->
    <div class="absolute inset-y-0 left-0 w-[3px] opacity-60" :style="{ background: 'var(--accent)' }" aria-hidden="true"></div>
    <div class="glow pointer-events-none absolute inset-0" aria-hidden="true"></div>

    <button
      type="button"
      class="relative w-full text-left p-6 md:p-8 pl-8 md:pl-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#43cb9c]"
      :aria-expanded="open"
      :aria-controls="panelId"
      @click="open = !open"
    >
      <div class="flex items-center gap-4 mb-5">
        <!-- logo do jogo/app, na proporção original -->
        <img v-if="project?.icon" :src="project.icon" alt="" loading="lazy" class="h-9 md:h-10 w-auto max-w-[8rem] shrink-0 object-contain" />

        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-x-3 font-mono text-[11px] text-white/60">
            <span v-if="log.version">v{{ log.version }}</span>
            <span>{{ formattedDate }}</span>
          </div>
        </div>

        <span
          class="ml-auto shrink-0 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-[0.15em]"
          :class="STATUS_CLASS[log.status]"
        >
          {{ t(`community.status.${log.status}`) }}
        </span>
      </div>

      <h3 class="text-2xl md:text-3xl font-black uppercase italic tracking-tighter leading-none mb-3">{{ content.title }}</h3>
      <p class="text-gray-300 leading-relaxed">{{ content.summary }}</p>

      <span class="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase italic tracking-widest" :style="{ color: 'var(--accent-soft)' }">
        {{ open ? t("community.log.hideChanges") : t("community.log.showChanges") }}
        <span class="chevron inline-block transition-transform duration-300" :class="open ? 'rotate-180' : ''" aria-hidden="true">↓</span>
      </span>
    </button>

    <div v-show="open" :id="panelId" class="relative px-6 md:px-8 pl-8 md:pl-10 pb-6 md:pb-8">
      <ul class="space-y-2 border-t border-white/10 pt-5 text-sm text-gray-300 leading-relaxed">
        <li v-for="(change, i) in content.changes" :key="i" class="flex gap-3">
          <span class="shrink-0" :style="{ color: 'var(--accent-soft)' }" aria-hidden="true">›</span>
          <span>{{ change }}</span>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
/* brilho sutil que sai da faixa lateral, na cor do projeto */
.glow {
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 7%, transparent), transparent 40%);
}
.devlog:hover {
  border-color: color-mix(in srgb, var(--accent) 35%, transparent);
}

@media (prefers-reduced-motion: reduce) {
  .chevron {
    transition: none;
  }
}
</style>
