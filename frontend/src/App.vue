<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import FullScreenLoader from './components/FullScreenLoader.vue';
import NavbarMain from './sections/NavbarMain.vue';
import FooterMain from './sections/FooterMain.vue';
import LanguageModal from './components/LanguageModal.vue';
import { useTranslations } from './composables/useTranslations';
import WhisklineCLI from './components/WhisklineCLI.vue';
import CustomCursor from './components/CustomCursor.vue';
import PageTransition from './components/PageTransition.vue';
import BackToTop from './components/BackToTop.vue';
import MascotGuide from './components/MascotGuide.vue';
import ConsentBanner from './components/ConsentBanner.vue';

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
    <PageTransition />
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
    <ConsentBanner v-if="!showLanguageModal" />
  </div>
</template>
