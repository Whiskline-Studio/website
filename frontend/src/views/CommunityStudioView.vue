<script setup lang="ts">
import { useSeo } from "../composables/useSeo";
import { useTranslations } from "../composables/useTranslations";
import { useStudioAuth } from "../composables/useStudioAuth";
import CommunityPageShell from "../components/CommunityPageShell.vue";
import StudioPinGate from "../components/StudioPinGate.vue";
import StudioPanel from "../components/StudioPanel.vue";

const { t } = useTranslations();
const { unlocked } = useStudioAuth();

// área interna: fora do menu e do sitemap, e pede aos buscadores para não indexar
useSeo({ title: () => `${t("community.studio.title")} | Community`, description: () => t("community.studio.subtitle"), noindex: true });
</script>

<template>
  <CommunityPageShell back-to="/community" :back-label="t('community.vault.backHub')">
    <template #header>
      <p class="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--wl-mint)]">{{ t("community.studio.internal") }}</p>
      <h1 class="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-[0.85] mb-6">
        {{ t("community.studio.title") }}<span class="text-[var(--wl-mint)]">.</span>
      </h1>
      <p class="max-w-xl text-lg leading-relaxed text-gray-300 md:text-xl">{{ t("community.studio.subtitle") }}</p>
    </template>

    <!-- sem PIN, o conteúdo do Studio nem é renderizado -->
    <StudioPanel v-if="unlocked" />
    <StudioPinGate v-else />
  </CommunityPageShell>
</template>
