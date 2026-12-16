<script setup lang="ts">
import { defineAsyncComponent } from 'vue';
import { projects } from '../data/projects';
import { experiments } from '../data/experiments';
import { useTranslations } from '../composables/useTranslations';

// Números reais do estúdio, tirados de data/projects.ts e data/experiments.ts (CountUp do Vue Bits, carregado sob demanda).
const CountUp = defineAsyncComponent(() => import('./vue-bits/CountUp.vue'));
const { t } = useTranslations();

const LANGUAGE_COUNT = 3; // pt, en, es
const stats = [
  { key: 'projects', value: projects.length },
  { key: 'experiments', value: experiments.length },
  { key: 'languages', value: LANGUAGE_COUNT },
];
</script>

<template>
  <ul class="mb-16 grid grid-cols-3 gap-3 md:gap-8">
    <li v-for="stat in stats" :key="stat.key"
      class="rounded-3xl border border-white/10 bg-white/[0.06] p-5 text-left shadow-2xl md:p-8">
      <CountUp :to="stat.value" mode="roll" :duration="1.6"
        class="block text-5xl font-black italic leading-none tracking-tighter text-white md:text-7xl" />
      <p class="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#43cb9c] md:text-[11px]">{{ t(`about.stats.${stat.key}`) }}</p>
    </li>
  </ul>
</template>
