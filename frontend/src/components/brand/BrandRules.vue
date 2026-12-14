<script setup lang="ts">
import { useTranslations } from "../../composables/useTranslations";
import { brandAssets, goodRules, misuseExamples } from "../../data/brand";

const { t } = useTranslations();
// os exemplos de erro usam o logo horizontal com o estilo do erro aplicado
const logo = brandAssets[0].src;
</script>

<template>
  <div class="grid gap-8 lg:grid-cols-2">
    <div class="rounded-2xl border border-[#43cb9c]/30 bg-[#43cb9c]/[0.05] p-6 md:p-8">
      <h3 class="mb-5 flex items-center gap-3 text-sm font-black uppercase italic tracking-widest text-[#43cb9c]">
        <span aria-hidden="true">✓</span> {{ t("brand.doTitle") }}
      </h3>
      <ul class="space-y-4">
        <li v-for="rule in goodRules" :key="rule" class="flex gap-3 text-gray-300 leading-relaxed">
          <span class="shrink-0 text-[#43cb9c]" aria-hidden="true">›</span>
          <span>{{ t(`brand.do.${rule}`) }}</span>
        </li>
      </ul>
    </div>

    <div class="rounded-2xl border border-red-400/25 bg-red-400/[0.04] p-6 md:p-8">
      <h3 class="mb-5 flex items-center gap-3 text-sm font-black uppercase italic tracking-widest text-red-300">
        <span aria-hidden="true">✕</span> {{ t("brand.dontTitle") }}
      </h3>
      <ul class="grid grid-cols-2 gap-4">
        <li v-for="example in misuseExamples" :key="example.id" class="flex flex-col gap-2">
          <div class="relative flex h-24 items-center justify-center overflow-hidden rounded-xl p-3" :class="example.bg === 'mint' ? 'bg-[#43cb9c]' : 'bg-[#0d1b15]'">
            <img :src="logo" alt="" loading="lazy" decoding="async" class="max-h-full max-w-[80%] object-contain" :style="example.style" />
            <span class="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-black text-white" aria-hidden="true">✕</span>
          </div>
          <p class="text-xs leading-snug text-gray-400">{{ t(`brand.dont.${example.id}`) }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>
