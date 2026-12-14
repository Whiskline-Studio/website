<script setup lang="ts">
import { useTranslations } from "../../composables/useTranslations";
import type { BrandAsset } from "../../data/brand";
import BrandDownloadMenu from "./BrandDownloadMenu.vue";

defineProps<{ asset: BrandAsset }>();
const { t } = useTranslations();
</script>

<template>
  <article class="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
    <!-- prévia no fundo em que a versão deve ser usada -->
    <div class="flex h-44 items-center justify-center p-6" :class="asset.bg === 'mint' ? 'bg-[#43cb9c]' : 'bg-[#0d1b15]'">
      <img :src="asset.src" :alt="t(`brand.assets.${asset.id}.name`)" loading="lazy" decoding="async" class="max-h-full max-w-full object-contain" />
    </div>
    <div class="flex flex-1 flex-col gap-3 p-5">
      <div>
        <h3 class="font-black uppercase italic tracking-tight text-white">{{ t(`brand.assets.${asset.id}.name`) }}</h3>
        <p class="mt-1 text-sm leading-relaxed text-gray-400">{{ t(`brand.assets.${asset.id}.use`) }}</p>
      </div>
      <BrandDownloadMenu :asset="asset" />
    </div>
  </article>
</template>
