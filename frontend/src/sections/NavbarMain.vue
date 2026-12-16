<script setup lang="ts">
import { watch, computed } from 'vue';
import { useNavbar } from '../composables/useNavbar';
import NavbarHome from '../components/navbars/NavbarHome.vue';
import NavbarProject from '../components/navbars/NavbarProject.vue';
import NavBarLabs from '../components/navbars/NavbarLabs.vue';
import NavbarCommunity from '../components/navbars/NavbarCommunity.vue';
import NavbarAbout from '../components/navbars/NavbarAbout.vue';
import NavbarMobileMenu from '../components/navbars/NavbarMobileMenu.vue';

const { route, isScrolled, currentProject, accentColor, isOpen, isCommunity } = useNavbar();
const shrunk = computed(() => isScrolled.value && route.name === 'home');

watch(isOpen, (val) => {
  document.body.style.overflow = val ? 'hidden' : '';
  // pausa as animações da página por trás do menu (ver styles/main.css)
  document.documentElement.classList.toggle('menu-open', val);
});
</script>

<template>
  <div>
    <header
      class="fixed left-1/2 -translate-x-1/2 w-[92%] md:w-[90%] z-50 flex items-center border header-enter-animation nav-vt"
      :class="[
        shrunk ? 'top-3 lg:max-w-4xl rounded-full px-3 py-1.5' : 'top-5 max-w-7xl rounded-2xl p-2 md:p-3',
        isScrolled || route.name !== 'home' ? 'bg-[#07110d]/90 shadow-2xl' : 'bg-white/[0.08] border-white/10'
      ]" 
      :style="{
        boxShadow: `inset 0 0 20px ${accentColor}30`,
        borderColor: isScrolled || route.name !== 'home' ? `${accentColor}60` : 'rgba(255,255,255,0.1)'
      }">
      
      <transition name="nav-content-swap" mode="out-in">
        <NavbarProject v-if="currentProject" :key="currentProject.id" />
        <NavbarAbout v-else-if="route.name === 'about' || route.name === 'brand'" key="about-nav" :title="route.name === 'brand' ? 'Brand' : 'About'" />
        <NavBarLabs v-else-if="route.name === 'labs'" key="labs-nav" />
        <NavbarCommunity v-else-if="isCommunity" key="community-nav" />
        <NavbarHome v-else key="home-nav" :compact="shrunk" />
      </transition>
    </header>

    <NavbarMobileMenu />
  </div>
</template>

<style scoped>
header {
  opacity: 0;
  transform: translate(-50%, -100%);
  /* só o que muda de verdade: evita animar sombra/borda/transform durante o scroll */
  transition: top 0.5s cubic-bezier(0.16, 1, 0.3, 1), max-width 0.5s cubic-bezier(0.16, 1, 0.3, 1), padding 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-radius 0.5s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s, border-color 0.4s;
}

.nav-content-swap-enter-active,
.nav-content-swap-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-content-swap-enter-from {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}

.nav-content-swap-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(1.02);
}

@keyframes navbar-enter {
  from {
    opacity: 0;
    transform: translate(-50%, -120%) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0) scale(1);
  }
}

.header-enter-animation {
  animation: navbar-enter 1s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards;
}
</style>