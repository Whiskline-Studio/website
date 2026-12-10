<script setup lang="ts">
import { computed } from "vue";
import { useTranslations } from "../composables/useTranslations";
import type { Project } from "../data/projects";
import type { CommunityProject } from "../data/community";

const props = defineProps<{ project: Project; entry: CommunityProject }>();

const { t, currentLocale } = useTranslations();
const text = computed(() => (currentLocale.value ? props.project[currentLocale.value] : null));

const projectRoute = computed(() => ({ name: "projectDetail", params: { id: props.project.id } }));

// Classes dos atalhos: ativo (rota existe) ou apagado ("em breve")
const btn = "px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase italic tracking-widest transition-colors";
const btnOn = `${btn} bg-white/10 border-white/15 hover:border-[#43cb9c]/50 hover:text-[#43cb9c]`;
const btnOff = `${btn} bg-white/5 border-white/10 text-white/35 cursor-not-allowed`;
</script>

<template>
  <article
    class="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] transition-all duration-500 hover:border-[#43cb9c]/40 hover:-translate-y-2"
    :style="{ '--accent': project.accentColor }"
  >
    <router-link :to="projectRoute" class="block relative aspect-[16/10] overflow-hidden bg-black" :aria-label="text?.title">
      <img
        v-if="project.image"
        v-img-skeleton
        :src="project.image"
        alt=""
        loading="lazy"
        class="cover w-full h-full object-cover grayscale-[0.3] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
    </router-link>

    <div class="p-5">
      <h3 class="text-xl font-black uppercase italic tracking-tighter leading-none mb-4">
        <router-link :to="projectRoute" class="hover:text-[#43cb9c] transition-colors">{{ text?.title }}</router-link>
      </h3>

      <!-- atalhos rápidos, como no destaque -->
      <div class="flex flex-wrap gap-2">
        <router-link v-if="entry.hasGuide" :to="`/community/archives/${project.id}`" :class="btnOn">
          {{ t("community.hub.guide") }}
        </router-link>
        <span v-else :class="btnOff" aria-disabled="true" :title="t('community.soon')">{{ t("community.hub.guide") }}</span>

        <router-link v-if="entry.hasUpdates" :to="`/community/logs?projeto=${project.id}`" :class="btnOn">
          {{ t("community.nav.updates") }}
        </router-link>
        <span v-else :class="btnOff" aria-disabled="true" :title="t('community.soon')">{{ t("community.nav.updates") }}</span>

        <router-link :to="projectRoute" :class="btnOn">{{ t("community.hub.project") }}</router-link>
      </div>
    </div>

    <div class="h-[2px] w-0 group-hover:w-full transition-all duration-700" :style="{ background: 'var(--accent)', boxShadow: '0 0 12px var(--accent)' }"></div>
  </article>
</template>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .cover {
    transition: none;
  }
}
</style>
