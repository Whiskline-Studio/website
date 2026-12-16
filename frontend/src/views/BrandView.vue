<script setup lang="ts">
import { ref } from "vue";
import { useSeo } from "../composables/useSeo";
import { useTranslations } from "../composables/useTranslations";
import { useAnimateOnScroll } from "../composables/useAnimateOnScroll";
import { brandAssets } from "../data/brand";
import AuroraBackground from "../components/anims/AuroraBackground.vue";
import BrandAssetCard from "../components/brand/BrandAssetCard.vue";
import BrandPalette from "../components/brand/BrandPalette.vue";
import BrandRules from "../components/brand/BrandRules.vue";

const { t } = useTranslations();

useSeo({ title: () => t("brand.seoTitle"), description: () => t("brand.seoDescription"), breadcrumb: () => [{ name: t("brand.seoTitle") }] });

const logosRef = ref<HTMLElement | null>(null);
const paletteRef = ref<HTMLElement | null>(null);
const rulesRef = ref<HTMLElement | null>(null);
const { isVisible: logosVisible } = useAnimateOnScroll(logosRef);
const { isVisible: paletteVisible } = useAnimateOnScroll(paletteRef);
const { isVisible: rulesVisible } = useAnimateOnScroll(rulesRef);

const reveal = "transition-all duration-700 ease-out motion-reduce:transition-none";
</script>

<template>
  <div class="relative min-h-screen bg-[#07110d]">
    <AuroraBackground />

    <div class="page-enter relative z-10 overflow-hidden px-6 py-24 pt-32 text-white">
      <div class="mx-auto max-w-6xl">
        <header class="mb-28 max-w-3xl">
          <p class="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.4em] text-[#43cb9c]">
            {{ t("brand.eyebrow") }}
            <span class="h-px w-12 bg-[#43cb9c]/30" aria-hidden="true"></span>
          </p>
          <h1 class="mb-8 text-5xl font-black uppercase italic leading-[0.9] tracking-tighter md:text-7xl">{{ t("brand.title") }}</h1>
          <p class="mb-10 text-xl font-light leading-relaxed text-gray-400 md:text-2xl">{{ t("brand.subtitle") }}</p>
          <div class="flex flex-wrap gap-4">
            <a
              href="#logos"
              class="rounded-lg bg-[#43cb9c] px-6 py-3 text-xs font-black uppercase italic tracking-widest text-[#07110d] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#43cb9c]"
            >
              {{ t("brand.ctaLogos") }}
            </a>
            <router-link
              :to="{ path: '/', hash: '#contato' }"
              class="rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-xs font-black uppercase italic tracking-widest text-white transition-colors duration-300 hover:border-[#43cb9c] hover:text-[#43cb9c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#43cb9c]"
            >
              {{ t("brand.ctaContact") }}
            </router-link>
          </div>
        </header>

        <section id="logos" ref="logosRef" class="mb-32 scroll-mt-32" :class="[reveal, logosVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0']">
          <h2 class="mb-3 text-3xl font-black uppercase italic tracking-tighter md:text-5xl">{{ t("brand.assetsTitle") }}</h2>
          <p class="mb-10 max-w-2xl text-gray-400">{{ t("brand.assetsSubtitle") }}</p>
          <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <BrandAssetCard v-for="asset in brandAssets" :key="asset.id" :asset="asset" />
          </div>
        </section>

        <section id="paleta" ref="paletteRef" class="mb-32 scroll-mt-32" :class="[reveal, paletteVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0']">
          <h2 class="mb-3 text-3xl font-black uppercase italic tracking-tighter md:text-5xl">{{ t("brand.paletteTitle") }}</h2>
          <p class="mb-10 max-w-2xl text-gray-400">{{ t("brand.paletteSubtitle") }}</p>
          <BrandPalette />
          <div class="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <h3 class="mb-2 text-sm font-black uppercase italic tracking-widest text-[#43cb9c]">{{ t("brand.typeTitle") }}</h3>
            <p class="max-w-2xl text-gray-300 leading-relaxed">{{ t("brand.typeBody") }}</p>
          </div>
        </section>

        <section id="regras" ref="rulesRef" class="mb-32 scroll-mt-32" :class="[reveal, rulesVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0']">
          <h2 class="mb-3 text-3xl font-black uppercase italic tracking-tighter md:text-5xl">{{ t("brand.rulesTitle") }}</h2>
          <p class="mb-10 max-w-2xl text-gray-400">{{ t("brand.rulesSubtitle") }}</p>
          <BrandRules />
        </section>

        <section class="rounded-3xl border border-[#43cb9c]/25 bg-[#43cb9c]/[0.05] p-8 md:p-12">
          <h2 class="mb-3 text-2xl font-black uppercase italic tracking-tighter md:text-4xl">{{ t("brand.contactTitle") }}</h2>
          <p class="mb-8 max-w-2xl text-gray-300">{{ t("brand.contactBody") }}</p>
          <router-link
            :to="{ path: '/', hash: '#contato' }"
            class="inline-block rounded-lg bg-[#43cb9c] px-6 py-3 text-xs font-black uppercase italic tracking-widest text-[#07110d] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#43cb9c]"
          >
            {{ t("brand.contactCta") }}
          </router-link>
        </section>
      </div>
    </div>
  </div>
</template>
