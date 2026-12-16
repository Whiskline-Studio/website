<script setup lang="ts">
import { projects } from '../data/projects';
import { experiments } from '../data/experiments';
import { useTranslations } from '../composables/useTranslations';
import StatCards from './StatCards.vue';

// Números reais do estúdio, tirados de data/projects.ts e data/experiments.ts.
const { t } = useTranslations();

const LANGUAGE_COUNT = 3; // pt, en, es
const stats = [
  { key: 'projects', value: projects.length },
  { key: 'experiments', value: experiments.length },
  { key: 'languages', value: LANGUAGE_COUNT },
].map((s) => ({ ...s, label: t(`about.stats.${s.key}`) }));
</script>

<template>
  <StatCards class="mb-16" :items="stats" />
</template>
