<script setup lang="ts">
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useSeo } from "../composables/useSeo";
import { useTranslations } from "../composables/useTranslations";
import CommunityPageShell from "../components/CommunityPageShell.vue";
import CommunityStateBox from "../components/CommunityStateBox.vue";
import VaultWallpapers from "../components/VaultWallpapers.vue";

const TABS = ["mimos", "terminal"] as const;
type Tab = (typeof TABS)[number];

const { t } = useTranslations();
const route = useRoute();
const router = useRouter();

useSeo({ title: () => `${t("community.vault.title")} | Community`, description: () => t("seo.community.vault.description"), breadcrumb: () => [{ name: t("community.title"), path: "/community" }, { name: t("community.vault.title") }] });

// aba na URL (?aba=terminal): o link abre direto na área certa
const tab = ref<Tab>(route.query.aba === "terminal" ? "terminal" : "mimos");
watch(tab, (current) => {
  router.replace({ query: current === "terminal" ? { aba: current } : {} });
});

const tabId = (value: Tab) => `vault-tab-${value}`;
const onTabKey = (event: KeyboardEvent) => {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  tab.value = tab.value === "mimos" ? "terminal" : "mimos";
  document.getElementById(tabId(tab.value))?.focus();
};
</script>

<template>
  <CommunityPageShell back-to="/community" :back-label="t('community.vault.backHub')">
    <template #header>
      <h1 class="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-[0.85] mb-6">
        {{ t("community.vault.title") }}<span class="text-[var(--wl-mint)]">.</span>
      </h1>
      <p class="max-w-xl text-lg leading-relaxed text-gray-300 md:text-xl">{{ t("community.vault.subtitle") }}</p>
    </template>

    <div class="mb-8 inline-flex gap-1 rounded-full border border-white/10 bg-black/30 p-1" role="tablist" :aria-label="t('community.vault.tabsLabel')" @keydown="onTabKey">
      <button
        v-for="value in TABS"
        :id="tabId(value)"
        :key="value"
        type="button"
        role="tab"
        :aria-selected="tab === value"
        :aria-controls="`vault-panel-${value}`"
        :tabindex="tab === value ? 0 : -1"
        class="rounded-full px-5 py-2 text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
        :class="tab === value ? 'bg-[var(--wl-mint)] text-[var(--wl-ink)]' : 'text-white/70 hover:text-white'"
        @click="tab = value"
      >
        {{ t(`community.vault.tab.${value}`) }}
      </button>
    </div>

    <!-- Terminal entra no card #19 -->
    <div id="vault-panel-mimos" role="tabpanel" :aria-labelledby="tabId('mimos')" :hidden="tab !== 'mimos'">
      <VaultWallpapers />
    </div>
    <div id="vault-panel-terminal" role="tabpanel" :aria-labelledby="tabId('terminal')" :hidden="tab !== 'terminal'">
      <CommunityStateBox :message="t('community.vault.terminalSoon')" />
    </div>
  </CommunityPageShell>
</template>
