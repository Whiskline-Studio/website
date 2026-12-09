<script setup lang="ts">
import { useTranslations } from "../composables/useTranslations";

export type LogProjectOption = { id: string; name: string; accent: string; icon?: string; count: number };

defineProps<{ options: LogProjectOption[]; total: number }>();
const project = defineModel<string>({ required: true });

const { t } = useTranslations();
const countText = (n: number) => t(n === 1 ? "community.logs.countOne" : "community.logs.countOther", { n });
</script>

<template>
  <div class="tiles">
    <!-- todos os projetos -->
    <button type="button" class="tile" :style="{ '--accent': 'var(--wl-mint)' }" :aria-pressed="!project" :aria-label="`${t('community.logs.allProjects')} · ${countText(total)}`" @click="project = ''">
      <img src="@/assets/brand/mark.svg" alt="" class="h-7 w-7 shrink-0 object-contain" />
      <span class="name">{{ t("community.logs.allProjects") }}</span>
      <span class="count">{{ total }}</span>
    </button>

    <button
      v-for="option in options"
      :key="option.id"
      type="button"
      class="tile"
      :style="{ '--accent': option.accent }"
      :aria-pressed="project === option.id"
      :aria-label="`${option.name} · ${countText(option.count)}`"
      @click="project = option.id"
    >
      <img v-if="option.icon" :src="option.icon" alt="" loading="lazy" decoding="async" class="logo" />
      <span v-else class="name">{{ option.name }}</span>
      <span class="count">{{ option.count }}</span>
    </button>
  </div>
</template>

<style scoped>
/* os tiles dividem a largura por igual, qualquer que seja o número de projetos */
.tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10.5rem, 1fr));
  gap: 0.75rem;
}
.tile {
  display: flex;
  height: 4.25rem;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  border-radius: 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.035);
  padding: 0 1rem;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
}
.tile:hover {
  border-color: color-mix(in srgb, var(--accent) 55%, transparent);
  background: rgba(255, 255, 255, 0.06);
}
.tile:focus-visible {
  outline: 2px solid var(--wl-mint);
  outline-offset: 2px;
}
.tile[aria-pressed="true"] {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 13%, transparent);
  box-shadow: 0 0 26px -12px var(--accent);
}
.logo {
  height: 1.75rem;
  width: auto;
  min-width: 0;
  max-width: 100%;
  object-fit: contain;
  object-position: left;
}
.name {
  min-width: 0;
  flex: 1;
  font-size: 0.8rem;
  font-weight: 900;
  font-style: italic;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  text-align: left;
  color: var(--wl-cream);
}
/* número de patch notes do projeto */
.count {
  margin-left: auto;
  min-width: 1.5rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.09);
  padding: 0.1rem 0.5rem;
  text-align: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.75);
}
.tile[aria-pressed="true"] .count {
  background: var(--accent);
  color: var(--wl-ink);
  font-weight: 700;
}

@media (prefers-reduced-motion: reduce) {
  .tile {
    transition: none;
  }
}
</style>
