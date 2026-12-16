<script setup lang="ts">
import { ref } from 'vue';
import { projects } from '../data/projects';
import { useOffscreenPause } from '../composables/useOffscreenPause';

// Faixa com as tecnologias que o estúdio realmente usou (cruza a lista com as tags de data/projects.ts).
const TECH = ['Unity', 'C#', 'Flutter', 'Dart', 'Figma', 'Unreal Engine', 'C++', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Astro'];
const used = new Set(projects.flatMap((project) => project.tags));
const list = TECH.filter((name) => used.has(name));

const root = ref<HTMLElement | null>(null);
useOffscreenPause(root);
</script>

<template>
  <div ref="root" class="marquee mb-16 overflow-hidden" aria-hidden="true">
    <div class="marquee-track flex w-max gap-3">
      <span v-for="(name, i) in [...list, ...list]" :key="i"
        class="rounded-full border border-white/10 bg-white/[0.06] px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80">{{ name }}</span>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
}

.marquee-track {
  animation: marquee 40s linear infinite;
  will-change: transform;
}

@keyframes marquee {
  to { transform: translateX(calc(-50% - 0.375rem)); }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
}
</style>
