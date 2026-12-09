<script setup lang="ts">
import { useTranslations } from "../composables/useTranslations";
import { useProjectStore } from '../stores/projectStore';
import ProjectCard from '@/components/ProjectCard.vue';
import GlowBackground from '../components/anims/GlowBackground.vue';
import ProjectMatrixBackground from '@/components/anims/ProjectMatrixBackground.vue';
const projectStore = useProjectStore();
const { t } = useTranslations();
const featured = projectStore.projectList.find((p) => p.id === 'tales-of-bloomrise');
const projectList = projectStore.projectList.filter((p) => p.id !== 'tales-of-bloomrise');
const { currentLocale } = useTranslations();
</script>

<template>
  <section id="portfolio" class="relative py-32 bg-[#07110d] overflow-hidden">
    <GlowBackground />
    

    <div class="relative z-10 max-w-7xl mx-auto px-6">
      <header class="mb-20 text-left">
        <div class="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"><span class="w-1.5 h-1.5 rounded-full bg-[#43cb9c] shadow-[0_0_10px_#43cb9c]"></span><span class="text-[11px] font-bold text-[#43cb9c] uppercase tracking-[0.25em]">{{ t('nav.portfolio') }}</span></div>
        
        <h2 class="text-6xl md:text-7xl font-black uppercase italic tracking-tighter text-white leading-[0.85] mb-6">
          {{ t('portfolio.title') }}<span class="text-[#43cb9c]">.</span>
        </h2>
        
        
      </header>

      <router-link v-if="featured" :to="{ name: 'projectDetail', params: { id: featured.id } }"
        class="featured group relative block mb-12 lg:mb-16 rounded-[2.5rem] overflow-hidden border border-white/15 bg-white/[0.06] backdrop-blur-2xl">
        <div class="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#43cb9c]/25 blur-[100px] pointer-events-none"></div>
        <div class="relative grid lg:grid-cols-5 gap-0">
          <div class="lg:col-span-3 relative overflow-hidden min-h-[16rem]">
            <img :src="featured.bannerImage" decoding="async" :alt="currentLocale ? featured[currentLocale].title : ''"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#07110d]/70 hidden lg:block"></div>
            <div class="absolute inset-0 bg-gradient-to-t from-[#07110d]/70 to-transparent lg:hidden"></div>
          </div>
          <div class="lg:col-span-2 relative p-8 md:p-12 flex flex-col justify-center">
            <span class="self-start mb-5 px-4 py-1.5 rounded-full bg-[#43cb9c]/15 border border-[#43cb9c]/30 text-[11px] font-bold uppercase tracking-[0.25em] text-[#43cb9c]">
              {{ t('portfolio.featured') }}
            </span>
            <h3 class="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white leading-[0.95] mb-4">
              {{ currentLocale ? featured[currentLocale].title : '' }}
            </h3>
            <p class="text-gray-300 leading-relaxed mb-6">
              {{ currentLocale ? featured[currentLocale].shortDescription : '' }}
            </p>
            <div class="flex flex-wrap gap-2 mb-8">
              <span v-for="tag in featured.tags" :key="tag"
                class="text-[11px] text-white/80 border border-white/15 bg-white/5 px-3 py-1 rounded-full font-semibold">{{ tag }}</span>
            </div>
            <span class="self-start inline-flex items-center gap-3 px-8 py-3 rounded-full bg-white text-black font-black uppercase italic text-[11px] tracking-[0.2em] transition-all duration-300 group-hover:bg-[#43cb9c] group-hover:text-white">
              {{ t('portfolio.seeDetails') }}
              <svg class="h-3 w-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </span>
          </div>
        </div>
      </router-link>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        <ProjectCard 
          v-for="(project, index) in projectList" 
          :key="project.id" 
          :project="project"
          :index="index"
          class="project-card-animate" 
          :style="{ '--delay': `${index * 0.15}s` }" 
        />
      </div>
    </div>

    
  </section>
</template>

<style scoped>
.project-card-animate {
  opacity: 0;
  transform: translateY(40px) skewY(1deg);
  animation: cardAppear 0.8s var(--delay) cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes cardAppear {
  to {
    opacity: 1;
    transform: translateY(0) skewY(0);
  }
}

.vertical-text {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}

#portfolio::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #050505 0%, transparent 20%, transparent 80%, #050505 100%);
  pointer-events: none;
  z-index: 2;
}
</style>