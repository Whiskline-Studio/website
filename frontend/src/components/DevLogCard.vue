<script setup lang="ts">
import { computed, ref } from "vue";
import { useTranslations, type Locale } from "../composables/useTranslations";
import { useProjectStore } from "../stores/projectStore";
import { localizedLog } from "../composables/useCommunityManifest";
import type { DevLog, LogStatus } from "../data/community";

const props = withDefaults(defineProps<{ log: DevLog; mode?: "quick" | "full"; hideDate?: boolean; latest?: boolean }>(), { mode: "quick", hideDate: false, latest: false });

const { t, currentLocale } = useTranslations();
const projectStore = useProjectStore();

const open = ref(false);
// leitura completa: o changelog já vem aberto e o card não precisa de clique
const isFull = computed(() => props.mode === "full");
const showChanges = computed(() => isFull.value || open.value);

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

// Mesma paleta do site: o status muda pelo estilo (preenchido, contorno, tracejado), não por cores novas
const STATUS_CLASS: Record<LogStatus, string> = {
  released: "badge-released",
  in_test: "badge-in-test",
  in_dev: "badge-in-dev",
};

const panelId = computed(() => `devlog-${props.log.id}`);
</script>

<template>
  <article
    class="devlog group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-colors duration-300"
    :class="{ latest }"
    :style="{ '--accent': accent, '--accent-soft': `color-mix(in srgb, ${accent} 65%, #ffffff)` }"
  >
    <!-- faixa lateral e brilho na cor do projeto -->
    <div class="absolute inset-y-0 left-0 w-[3px] opacity-60" :style="{ background: 'var(--accent)' }" aria-hidden="true"></div>
    <div class="glow pointer-events-none absolute inset-0" aria-hidden="true"></div>

    <component
      :is="isFull ? 'div' : 'button'"
      v-bind="isFull ? {} : { type: 'button', 'aria-expanded': open, 'aria-controls': panelId, onClick: () => (open = !open) }"
      class="relative block w-full text-left p-6 md:p-8 pl-8 md:pl-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
    >
      <div class="flex items-center gap-4 mb-5">
        <!-- logo do jogo/app, na proporção original -->
        <img v-if="project?.icon" :src="project.icon" alt="" loading="lazy" class="h-9 md:h-10 w-auto max-w-[8rem] shrink-0 object-contain" />

        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-x-3 font-mono text-[11px] text-white/60">
            <span v-if="log.version">v{{ log.version }}</span>
            <span v-if="!hideDate">{{ formattedDate }}</span>
          </div>
        </div>

        <span
          class="badge ml-auto shrink-0 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-[0.15em]"
          :class="STATUS_CLASS[log.status]"
        >
          <span aria-hidden="true">●</span> {{ t(`community.status.${log.status}`) }}
        </span>
      </div>

      <span v-if="latest" class="latest-tag mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold">
        <span class="h-1.5 w-1.5 rounded-full" :style="{ background: 'var(--accent)' }" aria-hidden="true"></span>
        {{ t("community.logs.latest") }}
      </span>
      <h3 class="font-black uppercase italic tracking-tighter leading-none mb-3" :class="latest ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'">{{ content.title }}</h3>
      <p class="text-gray-300 leading-relaxed">{{ content.summary }}</p>

      <span v-if="!isFull" class="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase italic tracking-widest" :style="{ color: 'var(--accent-soft)' }">
        {{ open ? t("community.log.hideChanges") : t("community.log.showChanges") }}
        <span class="chevron inline-block transition-transform duration-300" :class="open ? 'rotate-180' : ''" aria-hidden="true">↓</span>
      </span>
    </component>

    <!-- em desenvolvimento: aviso sempre visível -->
    <p
      v-if="log.status === 'in_dev'"
      role="note"
      class="devnote relative mx-6 md:mx-8 ml-8 md:ml-10 mb-6 md:mb-8 rounded-lg border border-dashed px-4 py-2 text-xs leading-relaxed"
    >
      <span aria-hidden="true">⚠</span> {{ t("community.log.devNotice") }}
    </p>

    <div v-show="showChanges" :id="panelId" class="relative px-6 md:px-8 pl-8 md:pl-10 pb-6 md:pb-8">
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
/* badges: só variáveis da paleta oficial (styles/palette.css) */
.badge-released {
  background: var(--wl-mint);
  color: var(--wl-ink);
  border-color: var(--wl-mint);
}
.badge-in-test {
  background: color-mix(in srgb, var(--wl-mint) 10%, transparent);
  color: var(--wl-mint-light);
  border-color: color-mix(in srgb, var(--wl-mint) 50%, transparent);
}
.badge-in-dev {
  background: transparent;
  color: color-mix(in srgb, var(--wl-cream) 80%, transparent);
  border-color: color-mix(in srgb, var(--wl-cream) 40%, transparent);
  border-style: dashed;
}
.devnote {
  color: var(--wl-cream);
  border-color: color-mix(in srgb, var(--wl-cream) 40%, transparent);
  background: color-mix(in srgb, var(--wl-cream) 5%, transparent);
}

/* brilho sutil que sai da faixa lateral, na cor do projeto */
.glow {
  background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 7%, transparent), transparent 40%);
}
/* lançamento mais recente: borda e brilho na cor do projeto */
.devlog.latest {
  border-color: color-mix(in srgb, var(--accent) 45%, transparent);
  box-shadow: 0 0 44px -18px var(--accent);
}
.latest-tag {
  color: var(--accent-soft);
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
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
