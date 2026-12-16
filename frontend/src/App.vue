<script setup lang="ts">
import { ref, onMounted, defineAsyncComponent } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import FullScreenLoader from './components/FullScreenLoader.vue';
import NavbarMain from './sections/NavbarMain.vue';
import FooterMain from './sections/FooterMain.vue';
const LanguageModal = defineAsyncComponent(() => import('./components/LanguageModal.vue'));
import { useTranslations } from './composables/useTranslations';
const WhisklineCLI = defineAsyncComponent(() => import('./components/WhisklineCLI.vue'));
import CustomCursor from './components/CustomCursor.vue';
const BackToTop = defineAsyncComponent(() => import('./components/BackToTop.vue'));
const MascotGuide = defineAsyncComponent(() => import('./components/MascotGuide.vue'));
// seletor de cor de contraste (experimento): só em dev
const showAccentPicker = import.meta.env.DEV;
const AccentPicker = defineAsyncComponent(() => import('./components/AccentPicker.vue'));
const ConsentBanner = defineAsyncComponent(() => import('./components/ConsentBanner.vue'));

const isLoading = ref(true);
const showLanguageModal = ref(false);
const route = useRoute(); 

const { setLocale } = useTranslations();

onMounted(() => {
  setTimeout(() => {
    isLoading.value = false;

    const saved = localStorage.getItem("user-language") as "pt" | "en" | "es" | null;

    if (saved) {
      setLocale(saved);
    } else {
      showLanguageModal.value = true;
    }
  }, 1000);
});


const handleLanguageSelect = (lang: "pt" | "en"| "es") => {
  setLocale(lang);
  showLanguageModal.value = false;
};
</script>

<template>
  
    <WhisklineCLI />
    <CustomCursor />
  <LanguageModal
  v-if="showLanguageModal"
  @selectLanguage="handleLanguageSelect"
  />
  <FullScreenLoader :show="isLoading" />

  <div v-if="!isLoading" class="relative bg-[#07110d] text-white font-sans min-h-screen overflow-hidden flex flex-col">
    <NavbarMain />
    <main class="relative z-10 flex-grow">
      <RouterView :key="route.path" />
    </main>
    <FooterMain />
    <MascotGuide />
    <BackToTop />
    <AccentPicker v-if="showAccentPicker" />
    <ConsentBanner v-if="!showLanguageModal" />
  </div>
</template>
