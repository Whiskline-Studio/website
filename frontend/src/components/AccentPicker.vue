<script setup lang="ts">
import { useTranslations } from "../composables/useTranslations";
import { ACCENT_PRESETS, activeAccent, setAccent } from "../composables/useAccentTest";

// Seletor flutuante para testar a cor de contraste com o público (só em dev)
const { t } = useTranslations();

const customValue = (): string => `#${activeAccent.value && !ACCENT_PRESETS[activeAccent.value] ? activeAccent.value : "ff8800"}`;

function pickCustom(event: Event) {
  setAccent((event.target as HTMLInputElement).value);
}
</script>

<template>
  <div class="picker fixed bottom-4 left-1/2 z-[60] max-w-[calc(100vw-1.5rem)]">
    <div class="flex flex-wrap items-center justify-center gap-3 rounded-3xl sm:rounded-full border border-white/15 bg-[#0d1b15] px-4 py-2 shadow-xl">
      <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">{{ t('accentTest.label') }}</span>

      <button type="button" class="swatch" :class="{ on: !activeAccent }" style="background:#43cb9c"
        :title="t('accentTest.default')" :aria-label="t('accentTest.default')" @click="setAccent(null)" />
      <button v-for="(hex, name) in ACCENT_PRESETS" :key="name" type="button" class="swatch"
        :class="{ on: activeAccent === name }" :style="{ background: hex }" :title="name" :aria-label="name"
        @click="setAccent(name)" />
      <input type="color" class="swatch custom" :value="customValue()" :aria-label="t('accentTest.label')"
        @input="pickCustom" />
    </div>
  </div>
</template>

<style scoped>
.swatch { width: 1.25rem; height: 1.25rem; border-radius: 9999px; border: 2px solid rgba(255, 255, 255, .25); cursor: pointer; padding: 0; flex-shrink: 0; transition: transform .2s; }
.swatch:hover { transform: scale(1.15); }
.swatch.on { border-color: #fff; transform: scale(1.2); }
.custom { background: conic-gradient(#f55, #fc5, #5f5, #5cf, #a5f, #f55); overflow: hidden; }
.custom::-webkit-color-swatch-wrapper { padding: 0; opacity: 0; }
</style>
