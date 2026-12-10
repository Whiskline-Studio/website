<script setup lang="ts">
import { computed } from "vue";
import { useTranslations } from "../composables/useTranslations";
import type { Project } from "../data/projects";
import type { CommunityProject } from "../data/community";

const props = defineProps<{ project: Project; entry: CommunityProject }>();

const { t, currentLocale } = useTranslations();
const text = computed(() => (currentLocale.value ? props.project[currentLocale.value] : null));
</script>

<template>
  <section
    class="featured group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl"
    :style="{ '--accent': project.accentColor }"
  >
    <picture>
      <source v-if="project.bannerImageMobile" media="(max-width: 767px)" :srcset="project.bannerImageMobile" />
      <img
        v-img-skeleton
        :src="project.bannerImage"
        alt=""
        loading="lazy"
        class="banner absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-[1200ms] group-hover:scale-105"
      />
    </picture>
    <div class="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#07110d] via-[#07110d]/85 md:via-[#07110d]/75 to-transparent"></div>

    <div class="relative z-10 min-h-[24rem] md:min-h-[28rem] flex flex-col justify-end p-8 md:p-12 max-w-2xl">
      <div class="flex flex-wrap items-center gap-3 mb-5">
        <span class="px-3 py-1 rounded-full bg-[#43cb9c]/10 border border-[#43cb9c]/30 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#43cb9c]">
          {{ t("community.hub.featured") }}
        </span>
        <span v-if="project.platform" class="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
          {{ project.platform }}
        </span>
      </div>

      <h2 class="text-4xl md:text-6xl font-black uppercase italic tracking-tighter leading-[0.95] mb-4">
        {{ text?.title }}
      </h2>
      <p class="text-gray-300 text-base md:text-lg leading-relaxed mb-6 max-w-xl">{{ text?.shortDescription }}</p>

      <div class="flex flex-wrap gap-2 mb-8">
        <span v-for="tag in project.tags.slice(0, 4)" :key="tag" class="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/70">
          {{ tag }}
        </span>
      </div>

      <div class="flex flex-wrap gap-3">
        <router-link
          v-if="entry.hasGuide"
          :to="`/community/archives/${project.id}`"
          class="px-6 py-3 rounded-xl bg-[#43cb9c] text-[#07110d] text-sm font-black uppercase italic tracking-widest shadow-[0_0_20px_rgba(67,203,156,0.35)] hover:bg-[#36a880] hover:-translate-y-0.5 transition-all"
        >
          {{ t("community.hub.guide") }}
        </router-link>
        <span v-else class="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-black uppercase italic tracking-widest text-white/40 cursor-not-allowed">
          {{ t("community.hub.guide") }} · {{ t("community.soon") }}
        </span>

        <router-link
          v-if="entry.hasUpdates"
          :to="`/community/logs?projeto=${project.id}`"
          class="px-6 py-3 rounded-xl bg-white/10 border border-white/15 text-sm font-black uppercase italic tracking-widest hover:border-[#43cb9c]/50 hover:text-[#43cb9c] transition-colors"
        >
          {{ t("community.nav.updates") }}
        </router-link>
        <span v-else class="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-black uppercase italic tracking-widest text-white/40 cursor-not-allowed">
          {{ t("community.nav.updates") }} · {{ t("community.soon") }}
        </span>

        <router-link
          :to="{ name: 'projectDetail', params: { id: project.id } }"
          class="px-6 py-3 rounded-xl border border-white/15 text-sm font-black uppercase italic tracking-widest text-white/80 hover:border-white/40 hover:text-white transition-colors"
        >
          {{ t("community.hub.project") }}
        </router-link>
      </div>
    </div>

    <!-- linha de acento na cor do projeto -->
    <div class="absolute bottom-0 left-0 h-[2px] w-full opacity-80" :style="{ background: 'var(--accent)', boxShadow: '0 0 18px var(--accent)' }"></div>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .banner {
    transition: none;
  }
  .featured:hover .banner {
    transform: none;
  }
}
</style>
