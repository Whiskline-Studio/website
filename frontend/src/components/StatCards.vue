<script setup lang="ts">
import { defineAsyncComponent } from 'vue';

// Cartões de vidro com números animados (CountUp do Vue Bits, carregado sob demanda).
const CountUp = defineAsyncComponent(() => import('./vue-bits/CountUp.vue'));
defineProps<{ items: { key: string; value: number; label: string }[] }>();
</script>

<template>
  <ul class="grid grid-cols-3 gap-3 md:gap-8">
    <li v-for="item in items" :key="item.key"
      class="rounded-3xl border border-white/10 bg-white/[0.06] p-5 text-left shadow-2xl md:p-8">
      <CountUp :to="item.value" mode="roll" :duration="1.6"
        class="block text-5xl font-black italic leading-none tracking-tighter text-white md:text-7xl" />
      <p class="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#43cb9c] md:text-[11px]">{{ item.label }}</p>
    </li>
  </ul>
</template>
