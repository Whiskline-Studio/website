<script setup lang="ts">
import { useTranslations } from "../composables/useTranslations";
import { useProjectStore } from '../stores/projectStore';
import ProjectCard from '@/components/ProjectCard.vue';
import GlowBackground from '../components/anims/GlowBackground.vue';
import ProjectMatrixBackground from '@/components/anims/ProjectMatrixBackground.vue';
const projectStore = useProjectStore();
const { t } = useTranslations();
const projectList = projectStore.projectList;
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