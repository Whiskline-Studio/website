<script setup lang="ts">
import { computed } from "vue";
import { useTranslations, type Locale } from "../composables/useTranslations";
import { useProjectStore } from "../stores/projectStore";
import type { DevLog } from "../data/community";
import type { LogViewMode } from "../composables/useLogFilters";
import DevLogCard from "./DevLogCard.vue";

const props = defineProps<{
  /** Logs já filtrados, do mais recente para o mais antigo. */
  logs: DevLog[];
  mode: LogViewMode;
  /** Id do log com destaque de "mais recente" (vazio = nenhum). */
  latestId: string;
  /** Log aberto por link direto (#id): recebe destaque temporário. */
  focusedId?: string;
}>();

const emit = defineEmits<{ share: [id: string] }>();

const { t, currentLocale } = useTranslations();
const projectStore = useProjectStore();

// datas no idioma ativo (UTC: a data é ISO sem horário e não pode "voltar um dia")
const INTL_LOCALE: Record<Locale, string> = { pt: "pt-BR", en: "en-US", es: "es-ES" };
const fmt = (options: Intl.DateTimeFormatOptions, date: string) =>
  new Intl.DateTimeFormat(INTL_LOCALE[currentLocale.value ?? "pt"], { timeZone: "UTC", ...options }).format(new Date(date));
const day = (log: DevLog) => fmt({ day: "numeric" }, log.date);
const weekday = (log: DevLog) => fmt({ weekday: "short" }, log.date);
const fullDate = (log: DevLog) => fmt({ day: "numeric", month: "long", year: "numeric" }, log.date);

// agrupado por mês
const groups = computed(() => {
  const map = new Map<string, { key: string; label: string; items: DevLog[] }>();
  for (const log of props.logs) {
    const key = log.date.slice(0, 7);
    if (!map.has(key)) {
      const label = fmt({ month: "long", year: "numeric" }, log.date);
      map.set(key, { key, label: label.charAt(0).toUpperCase() + label.slice(1), items: [] });
    }
    map.get(key)?.items.push(log);
  }
  return [...map.values()];
});

const accentOf = (log: DevLog) => projectStore.getProjectById(log.projectId)?.accentColor ?? "var(--wl-mint)";
</script>

<template>
  <section v-for="group in groups" :key="group.key" class="month">
    <h2 class="month-title">{{ group.label }}</h2>
    <ul class="timeline">
      <li v-for="log in group.items" :id="log.id" :key="log.id" class="entry" :class="{ focused: log.id === focusedId }" :style="{ '--accent': accentOf(log) }">
        <time :datetime="log.date" class="rail">
          <span class="rail-day">{{ day(log) }}</span>
          <span class="rail-week">{{ weekday(log) }}</span>
          <span class="rail-full">{{ fullDate(log) }}</span>
        </time>
        <span class="node" aria-hidden="true"></span>
        <div class="card-wrap">
          <DevLogCard :log="log" :mode="mode" hide-date :latest="log.id === latestId" />
          <button type="button" class="share" :aria-label="`${t('community.logs.copyLinkLabel')}: ${log.id}`" @click="emit('share', log.id)">
            <span aria-hidden="true">🔗</span> {{ t("community.logs.copyLink") }}
          </button>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* mês: título com linha que se estende */
.month + .month {
    margin-top: 3rem;
}
.month-title {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 0.75rem;
    font-size: 1.35rem;
    font-weight: 900;
    font-style: italic;
    letter-spacing: -0.01em;
    color: var(--wl-cream);
}
.month-title::after {
    content: "";
    height: 1px;
    flex: 1;
    background: linear-gradient(to right, rgba(255, 255, 255, 0.18), transparent);
}

/* item do feed: o navegador pula o render dos que estão fora da tela.
   O respiro lateral/vertical evita que o brilho do card seja cortado pela contenção. */
.entry {
    position: relative;
    margin-inline: -1rem;
    padding: 0.9rem 1rem;
    content-visibility: auto;
    contain-intrinsic-size: auto 260px;
}

/* link direto: o card aberto pela âncora pisca o contorno (sem animação em movimento reduzido) */
.card-wrap {
    position: relative;
}
.entry.focused .card-wrap {
    border-radius: 1rem;
    outline: 2px solid var(--accent);
    outline-offset: 4px;
    animation: focus-pulse 1.4s ease-in-out 2;
}
@keyframes focus-pulse {
    50% {
        outline-color: transparent;
    }
}
@media (prefers-reduced-motion: reduce) {
    .entry.focused .card-wrap {
        animation: none;
    }
}
.share {
    position: absolute;
    right: 1rem;
    bottom: 1rem;
    padding: 0.3rem 0.7rem;
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    background: rgba(0, 0, 0, 0.35);
    font-size: 0.7rem;
    font-weight: 700;
    color: rgba(255, 255, 255, 0.75);
    transition: color 0.2s, border-color 0.2s;
}
.share:hover,
.share:focus-visible {
    color: var(--wl-mint);
    border-color: var(--wl-mint);
    outline: none;
}

/* celular: a data vira uma linha acima do card */
.rail-day,
.rail-week,
.node {
    display: none;
}
.rail {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.6);
}

/* desktop: coluna de data + linha do tempo com nó na cor do projeto */
@media (min-width: 1024px) {
    .timeline {
        position: relative;
    }
    .timeline::before {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: 9.25rem;
        width: 1px;
        background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.2) 6%, rgba(255, 255, 255, 0.2) 94%, transparent);
    }
    .entry {
        display: grid;
        grid-template-columns: 7rem 1fr;
        column-gap: 2.5rem;
    }
    .rail {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        margin: 0.7rem 0 0;
        text-align: right;
    }
    .rail-full {
        display: none;
    }
    .rail-day {
        display: block;
        font-size: 3.25rem;
        font-weight: 900;
        font-style: italic;
        line-height: 1;
        letter-spacing: -0.04em;
        color: var(--wl-cream);
    }
    .rail-week {
        display: block;
        margin-top: 0.25rem;
        font-size: 0.75rem;
        color: rgba(255, 255, 255, 0.55);
    }
    .node {
        display: block;
        position: absolute;
        top: 2.35rem;
        left: calc(9.25rem - 6px);
        width: 13px;
        height: 13px;
        border-radius: 9999px;
        background: var(--accent);
        box-shadow: 0 0 0 4px var(--wl-ink), 0 0 16px var(--accent);
    }
}
</style>
