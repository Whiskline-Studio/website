<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useHead } from "@vueuse/head";
import { useTranslations } from "../composables/useTranslations";
import { useGuide } from "../composables/useGuide";
import { useCommunityManifest } from "../composables/useCommunityManifest";
import { useProjectStore } from "../stores/projectStore";
import CommunityPageShell from "../components/CommunityPageShell.vue";
import CommunityStateBox from "../components/CommunityStateBox.vue";
import LogStatusBadge from "../components/LogStatusBadge.vue";
import GuideCategorySection from "../components/GuideCategorySection.vue";
import GuideChecklists from "../components/GuideChecklists.vue";

type Tab = "guide" | "checklist";
const TABS: Tab[] = ["guide", "checklist"];

const route = useRoute();
const router = useRouter();
const { t, currentLocale } = useTranslations();
const projectStore = useProjectStore();
const { logs } = useCommunityManifest();

const projectId = computed(() => String(route.params.projectId));
const project = computed(() => projectStore.getProjectById(projectId.value));
const projectName = computed(() => (project.value ? project.value[currentLocale.value ?? "pt"].title : projectId.value));
// status do projeto = o do patch note mais recente (o feed já vem do mais novo para o mais antigo)
const status = computed(() => logs.value.find((log) => log.projectId === projectId.value)?.status);
const accent = computed(() => project.value?.accentColor ?? "#43cb9c");
// projeto inexistente: título genérico em vez do id digitado na URL
const pageTitle = computed(() => (project.value ? t("community.archives.guideOf", { name: projectName.value }) : t("community.archives.title")));

const { guide, loading, error, noGuide, reload } = useGuide(projectId);

// aba na URL (?aba=checklist): o link abre direto na aba certa
const tab = ref<Tab>(route.query.aba === "checklist" ? "checklist" : "guide");
watch(tab, (value) => router.replace({ query: value === "guide" ? {} : { aba: value } }));
const tabId = (value: Tab) => `guide-tab-${value}`;
const onTabKey = (event: KeyboardEvent) => {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  tab.value = tab.value === "guide" ? "checklist" : "guide";
  document.getElementById(tabId(tab.value))?.focus();
};

const updatedAt = computed(() =>
  guide.value
    ? new Intl.DateTimeFormat(currentLocale.value === "en" ? "en-US" : currentLocale.value === "es" ? "es-ES" : "pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(guide.value.updatedAt))
    : "",
);

useHead({ title: () => `${pageTitle.value} | Whiskline Community` });
</script>

<template>
  <CommunityPageShell back-to="/community/archives" :back-label="t('community.archives.back')">
    <template #header>
      <div v-if="project" class="flex flex-wrap items-center gap-4 mb-6" :style="{ '--accent': accent }">
        <img v-if="project.icon" :src="project.icon" alt="" class="h-12 md:h-14 w-auto max-w-[12rem] object-contain" />
        <LogStatusBadge v-if="status" :status="status" />
        <router-link
          :to="`/projeto/${project.id}`"
          class="ml-auto text-[11px] font-black uppercase italic tracking-widest text-[var(--wl-mint-light)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
        >
          {{ t("community.archives.openProject") }} <span aria-hidden="true">→</span>
        </router-link>
      </div>
      <h1 class="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-[0.9] mb-4 break-words">
        {{ pageTitle }}<span class="text-[var(--wl-mint)]">.</span>
      </h1>
      <p v-if="guide" class="font-mono text-[11px] text-white/60">{{ t("community.archives.updated", { date: updatedAt }) }}</p>
    </template>

    <!-- projeto que não existe -->
    <CommunityStateBox v-if="!project" :message="t('community.archives.notFound')" />

    <!-- carregando -->
    <div v-else-if="loading" class="space-y-6" role="status" aria-busy="true" :aria-label="t('community.archives.loading')">
      <div v-for="n in 2" :key="n" class="h-44 rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse"></div>
    </div>

    <!-- erro (ex.: JSON inválido): tentar de novo -->
    <CommunityStateBox v-else-if="error" tone="error" :message="t('community.archives.error')" :action-label="t('community.archives.retry')" @action="reload()" />

    <!-- projeto sem guia: estado normal, não é erro -->
    <CommunityStateBox v-else-if="noGuide || !guide" :message="t('community.archives.noGuide')" />

    <template v-else>
      <div class="mb-8 inline-flex gap-1 rounded-full border border-white/10 bg-black/30 p-1" role="tablist" :aria-label="t('community.archives.tabsLabel')" @keydown="onTabKey">
        <button
          v-for="value in TABS"
          :id="tabId(value)"
          :key="value"
          type="button"
          role="tab"
          :aria-selected="tab === value"
          :aria-controls="`guide-panel-${value}`"
          :tabindex="tab === value ? 0 : -1"
          class="rounded-full px-5 py-2 text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
          :class="tab === value ? 'bg-[var(--wl-mint)] text-[var(--wl-ink)]' : 'text-white/70 hover:text-white'"
          @click="tab = value"
        >
          {{ t(value === "guide" ? "community.archives.tabGuide" : "community.archives.tabChecklist") }}
        </button>
      </div>

      <div id="guide-panel-guide" role="tabpanel" :aria-labelledby="tabId('guide')" :hidden="tab !== 'guide'">
        <div class="space-y-6">
          <GuideCategorySection v-for="category in guide.categories" :key="category.id" :category="category" />
        </div>
      </div>
      <div id="guide-panel-checklist" role="tabpanel" :aria-labelledby="tabId('checklist')" :hidden="tab !== 'checklist'">
        <GuideChecklists v-if="guide.checklists.length" :checklists="guide.checklists" />
        <CommunityStateBox v-else :message="t('community.archives.noChecklist')" />
      </div>
    </template>
  </CommunityPageShell>
</template>
