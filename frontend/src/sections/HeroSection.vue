<script setup lang="ts">
import { useTranslations } from "../composables/useTranslations";
import { defineAsyncComponent, ref } from 'vue';
import { useAnimateOnScroll } from '../composables/useAnimateOnScroll';
import GlowBackground from '../components/anims/GlowBackground.vue';
const Aurora = defineAsyncComponent(() => import('../components/vue-bits/Aurora.vue'));
// rampa Carbono/Neo-Mint (brand-kit cores.css)
const auroraStops = ['#36a880', '#43cb9c', '#6ae5bb'];
const sectionRef = ref(null);
const { isVisible } = useAnimateOnScroll(sectionRef);

const { t } = useTranslations();

import LedBar from '../components/LedBar.vue';
const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};
</script>
<template>
  <section id="home"
    class="hero-section relative w-full min-h-screen snap-start flex flex-col justify-center items-center text-center px-6 overflow-hidden">

    <GlowBackground />
    <div class="absolute inset-0 z-0 opacity-50">
      <div v-for="n in 30" :key="n" class="particle" :style="{
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 10}s`,
        animationDuration: `${Math.random() * 10 + 10}s`
      }">
      </div>
    </div>

    <div data-animate="badge"
      class="relative group mb-10 px-4 py-2 rounded-full border border-white/10 overflow-hidden bg-white/[0.08] transition-all duration-500 hover:border-[var(--wl-accent)]">

      <div class="relative z-20 flex items-center gap-4 text-[11px] font-semibold tracking-[0.18em]">
        <span class="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span class="status-ping absolute inline-flex h-full w-full rounded-full bg-[var(--wl-accent)]"></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-[var(--wl-accent)]"></span>
        </span>
        <span class="text-white/70 uppercase">{{ t('hero.badge') }}</span>
      </div>
    </div>

    <h1 data-animate="title"
      class="hero-title font-black uppercase italic tracking-tighter text-white mb-8 leading-[0.95] max-w-4xl">
      {{ t('hero.title').split('{0}')[0] }}
      <span
        class="text-transparent bg-clip-text bg-gradient-to-br from-[#43cb9c] via-[#36a880] to-[#1a4d3b] drop-shadow-[0_0_30px_rgba(67,203,156,0.2)]">
        {{ t('hero.titleHighlight') }}
      </span>
      {{ t('hero.title').split('{0}')[1] }}
    </h1>

    <p data-animate="description"
      class="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-12 font-light leading-relaxed">
      <span class="text-accent font-mono mr-2">></span>
      {{ t('hero.description') }}
    </p>

    <div data-animate="buttons" class="flex flex-col sm:flex-row justify-center gap-6 mb-16">
      <a href="#portfolio" @click.prevent="scrollToSection('portfolio')"
        class="group relative overflow-hidden px-10 py-4 rounded-full bg-white text-black font-black uppercase italic tracking-widest text-xs transition-all duration-300 hover:bg-accent hover:text-white hover:-translate-y-1 shadow-[0_12px_30px_-12px_rgb(var(--wl-accent-rgb)/0.6)]">
        <span class="relative z-10">{{ t('hero.buttonStart') }}</span>
      </a>

      <a href="#contato" @click.prevent="scrollToSection('contato')"
        class="group px-10 py-4 rounded-full border border-white/15 bg-white/[0.08] text-white font-black uppercase italic tracking-widest text-xs transition-all duration-300 hover:border-[var(--wl-accent)] hover:text-[var(--wl-accent)] hover:-translate-y-1">
        {{ t('hero.buttonContact') }}
      </a>
    </div>

    <Aurora class="!absolute inset-x-0 bottom-0 z-0 h-[50%] pointer-events-none" direction="bottom" :color-stops="auroraStops"
      :height="0.35" :brightness="0.7" :glow="0.3" :opacity="0.6" :mouse-interaction="false" />
    <div
      class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
      <span class="text-[10px] uppercase tracking-[0.2em] text-white">Scroll</span>
      <div class="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent"></div>
    </div>
  </section>
  <LedBar></LedBar>
</template>



<style scoped>

[data-animate="title"] {
  text-shadow: 0 0 40px rgba(255, 255, 255, 0.1);
}

@keyframes enter-animation {
  from {
    opacity: 0;
    transform: translateY(40px) skewY(2deg);
  }

  to {
    opacity: 1;
    transform: translateY(0) skewY(0);
  }
}

@keyframes enter-animation {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

[data-animate="badge"] {
  animation: enter-animation 0.7s 0.2s ease-out forwards;
  opacity: 0;
}

[data-animate="title"] {
  animation: enter-animation 0.7s 0.4s ease-out forwards;
  opacity: 0;
}

[data-animate="description"] {
  animation: enter-animation 0.7s 0.6s ease-out forwards;
  opacity: 0;
}

[data-animate="buttons"] {
  animation: enter-animation 0.7s 0.8s ease-out forwards;
  opacity: 0;
}

.particle {
  position: absolute;
  width: 3px;
  height: 3px;
  background-color: rgb(var(--wl-accent-rgb) / 0.5);
  border-radius: 50%;
  animation-name: float;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

@keyframes float {
  0% {
    transform: translateY(0) scale(1);
    opacity: 0.5;
  }

  50% {
    transform: translateY(-25px) scale(1.3);
    opacity: 1;
  }

  100% {
    transform: translateY(0) scale(1);
    opacity: 0.5;
  }
}

/* reserva espaço da navbar (topo) e do indicador de scroll (base) para o conteúdo nunca sobrepor */
.hero-section {
  padding-top: 8rem;
  padding-bottom: 6rem;
}

/* o título escala pela largura E pela altura da tela (notebooks com zoom 125% têm ~730px de altura) */
.hero-title {
  font-size: clamp(3rem, min(9vw, 11.5vh), 6rem);
}

/* telas baixas: compacta os espaçamentos verticais do hero */
@media (max-height: 800px) and (min-width: 769px) {
  .hero-section {
    padding-top: 7rem;
    padding-bottom: 5rem;
  }

  .hero-section [data-animate="badge"] {
    margin-bottom: 1.5rem;
  }

  .hero-section [data-animate="title"] {
    margin-bottom: 1.25rem;
  }

  .hero-section [data-animate="description"] {
    margin-bottom: 1.75rem;
  }

  .hero-section [data-animate="buttons"] {
    margin-bottom: 0;
  }
}

@media (max-width: 768px) {
  .hero-section {
    justify-content: flex-start;
    padding-top: 10rem;
  }
}

/* anel redondo que pulsa só com transform/opacity (o glifo ● com animate-pulse virava um quadrado no celular) */
.status-ping {
  animation: status-ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes status-ping {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }

  75%,
  100% {
    transform: scale(2.6);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .status-ping {
    animation: none;
    opacity: 0;
  }
}

</style>
