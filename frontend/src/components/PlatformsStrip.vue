<script setup lang="ts">
import { projects } from '../data/projects';
import { useTranslations } from '../composables/useTranslations';

// Plataformas reais onde a Whiskline publica, contadas a partir de data/projects.ts.
const { t } = useTranslations();
const counts = new Map<string, number>();
for (const p of projects) if (p.platform) counts.set(p.platform, (counts.get(p.platform) ?? 0) + 1);
const platforms = [...counts.entries()].sort((a, b) => b[1] - a[1]);
</script>

<template>
    <div class="mt-8">
        <p class="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">{{ t('aboutPage.platformsLabel') }}</p>
        <ul class="flex flex-wrap gap-2">
            <li v-for="[name, n] in platforms" :key="name"
                class="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white/80">
                {{ name }}<span class="font-mono text-[#43cb9c]">×{{ n }}</span>
            </li>
        </ul>
    </div>
</template>
