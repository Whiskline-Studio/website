<script setup lang="ts">
import type { LogStatus } from "../data/community";
import { useTranslations } from "../composables/useTranslations";

defineProps<{ status: LogStatus }>();
const { t } = useTranslations();

// Mesma paleta do site: o status muda pelo estilo (preenchido, contorno, tracejado), não por cores novas
const STATUS_CLASS: Record<LogStatus, string> = {
  released: "badge-released",
  in_test: "badge-in-test",
  in_dev: "badge-in-dev",
};
</script>

<template>
  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-[0.15em]" :class="STATUS_CLASS[status]">
    <span aria-hidden="true">●</span> {{ t(`community.status.${status}`) }}
  </span>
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
</style>
