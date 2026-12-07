<script setup lang="ts">
import { computed } from "vue";
import { useTranslations } from "../composables/useTranslations";
import type { Project } from "../data/projects";
import type { CommunityProject } from "../data/community";

const props = defineProps<{ project: Project; entry: CommunityProject }>();

const { t, currentLocale } = useTranslations();
const text = computed(() => (currentLocale.value ? props.project[currentLocale.value] : null));

// Leva ao guia quando existir; senão, à página do projeto
const target = computed(() =>
  props.entry.hasGuide
    ? `/community/archives/${props.project.id}`
    : { name: "projectDetail", params: { id: props.project.id } }
);
</script>

<template>
  <router-link
    :to="target"
    class="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-500 hover:border-[#43cb9c]/40 hover:-translate-y-2"
    :style="{ '--accent': project.accentColor }"
  >
    <div class="relative aspect-[16/10] overflow-hidden bg-black">
      <img
        v-if="project.image"
        :src="project.image"
        :alt="text?.title"
        loading="lazy"
        class="cover w-full h-full object-cover grayscale-[0.3] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
    </div>

    <div class="p-5">
      <h3 class="text-xl font-black uppercase italic tracking-tighter leading-none mb-3 group-hover:text-[#43cb9c] transition-colors">
        {{ text?.title }}
      </h3>
      <div class="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-[0.15em]">
        <span :class="entry.hasGuide ? 'border-[#43cb9c]/30 bg-[#43cb9c]/10 text-[#43cb9c]' : 'border-white/10 bg-white/5 text-white/40'" class="px-2.5 py-1 rounded-full border">
          {{ t("community.nav.archives") }}
        </span>
        <span :class="entry.hasUpdates ? 'border-[#43cb9c]/30 bg-[#43cb9c]/10 text-[#43cb9c]' : 'border-white/10 bg-white/5 text-white/40'" class="px-2.5 py-1 rounded-full border">
          {{ t("community.nav.updates") }}
        </span>
      </div>
    </div>

    <div class="h-[2px] w-0 group-hover:w-full transition-all duration-700" :style="{ background: 'var(--accent)', boxShadow: '0 0 12px var(--accent)' }"></div>
  </router-link>
</template>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .cover {
    transition: none;
  }
}
</style>
