<script setup lang="ts">
import HeroSection from '../sections/HeroSection.vue';
import AboutSection from '../sections/AboutSection.vue';
import ProjectsSection from '../sections/ProjectsSection.vue';
import ContactSection from '../sections/ContactSection.vue';
import LabsSection from '../sections/LabsSection.vue';
import { useTranslations } from '../composables/useTranslations';
import { useSeo } from '../composables/useSeo';

const { t } = useTranslations();
useSeo({ title: () => t('seo.home.title'), description: () => t('seo.home.description'), raw: true });
</script>

<template>
    <div>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <LabsSection />
        <ContactSection />
    </div>
</template>