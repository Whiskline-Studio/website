<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useSeo } from "../composables/useSeo";
import { ogImagePath } from "../data/seo";
import { useTranslations } from "../composables/useTranslations";
import { useGuide } from "../composables/useGuide";
import { useChecklistProgress } from "../composables/useChecklistProgress";
import { useGuideSearch } from "../composables/useGuideSearch";
import { useCommunityManifest } from "../composables/useCommunityManifest";
import { useProjectStore } from "../stores/projectStore";
import CommunityPageShell from "../components/CommunityPageShell.vue";
import CommunityStateBox from "../components/CommunityStateBox.vue";
import LogStatusBadge from "../components/LogStatusBadge.vue";
import GuideTable from "../components/GuideTable.vue";
import GuideChecklists from "../components/GuideChecklists.vue";
import GuidePicker from "../components/GuidePicker.vue";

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
const pageTitle = computed(() => {
  if (!project.value) return t("community.archives.title");
  return guide.value ? text(guide.value.title) : t("community.archives.guideOf", { name: projectName.value });
});

const { guides, version, updatedAt: updatedIso, loading, error, noGuide, reload, text } = useGuide(projectId);

// progresso dos checklists: salvo no navegador, um por projeto
const progress = useChecklistProgress(projectId, () => (guides.value.length ? { version: version.value, guides: guides.value } : null));

// guia e aba na URL (?guia=receitas-de-crafting&aba=checklist): o link abre direto no lugar certo
const guideId = ref(String(route.query.guia ?? ""));
const guide = computed(() => guides.value.find((g) => g.id === guideId.value) ?? guides.value[0]);
const tab = ref<Tab>(route.query.aba === "checklist" ? "checklist" : "guide");
// sem checklists no guia escolhido, só há a aba "Guia" (e as abas nem aparecem)
const hasChecklists = computed(() => !!guide.value?.checklists.length);
const activeTab = computed<Tab>(() => (hasChecklists.value ? tab.value : "guide"));
// busca (?q=) e categoria (?cat=) também ficam na URL; esta página é a única dona da query string
const search = useGuideSearch(guide, currentLocale);
watch([() => guide.value?.id, activeTab, search.term, search.category], ([id, current, q, cat]) => {
  const query: Record<string, string> = {};
  if (id && id !== guides.value[0]?.id) query.guia = id;
  if (current === "checklist") query.aba = current;
  if (q) query.q = q;
  if (cat) query.cat = cat;
  router.replace({ query });
});
const tabId = (value: Tab) => `guide-tab-${value}`;
const onTabKey = (event: KeyboardEvent) => {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  tab.value = tab.value === "guide" ? "checklist" : "guide";
  document.getElementById(tabId(tab.value))?.focus();
};

const updatedAt = computed(() =>
  updatedIso.value
    ? new Intl.DateTimeFormat(currentLocale.value === "en" ? "en-US" : currentLocale.value === "es" ? "es-ES" : "pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(updatedIso.value))
    : "",
);

useSeo({ title: () => `${pageTitle.value} | Community`, description: () => t("seo.community.guide.description", { name: projectName.value }), image: () => (project.value ? ogImagePath('guia', project.value.id) : undefined),
  breadcrumb: () => [{ name: t("community.title"), path: "/community" }, { name: t("community.archives.title"), path: "/community/archives" }, { name: pageTitle.value }] });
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
        {{ pageTitle }}<span v-if="!/[!?.]$/.test(pageTitle)" class="text-[var(--wl-mint)]">.</span>
      </h1>
      <p v-if="guide" class="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-white/60">
        <span v-if="guide.author">{{ t("community.archives.by", { author: guide.author }) }}</span>
        <a v-if="guide.sourceUrl" :href="guide.sourceUrl" target="_blank" rel="noopener noreferrer" class="text-[var(--wl-mint-light)] hover:underline">
          {{ t("community.archives.source") }} <span aria-hidden="true">↗</span>
        </a>
        <span>{{ t("community.archives.updated", { date: updatedAt }) }}</span>
      </p>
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
      <GuidePicker v-if="guides.length > 1" :model-value="guide.id" :guides="guides" @update:model-value="guideId = $event" />

      <div v-if="hasChecklists" class="mb-8 inline-flex gap-1 rounded-full border border-white/10 bg-black/30 p-1" role="tablist" :aria-label="t('community.archives.tabsLabel')" @keydown="onTabKey">
        <button
          v-for="value in TABS"
          :id="tabId(value)"
          :key="value"
          type="button"
          role="tab"
          :aria-selected="activeTab === value"
          :aria-controls="`guide-panel-${value}`"
          :tabindex="activeTab === value ? 0 : -1"
          class="rounded-full px-5 py-2 text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
          :class="activeTab === value ? 'bg-[var(--wl-mint)] text-[var(--wl-ink)]' : 'text-white/70 hover:text-white'"
          @click="tab = value"
        >
          {{ t(value === "guide" ? "community.archives.tabGuide" : "community.archives.tabChecklist") }}
        </button>
      </div>

      <div id="guide-panel-guide" role="tabpanel" :aria-labelledby="tabId('guide')" :hidden="activeTab !== 'guide'">
        <GuideTable :search="search" />
      </div>
      <div id="guide-panel-checklist" role="tabpanel" :aria-labelledby="tabId('checklist')" :hidden="activeTab !== 'checklist'">
        <GuideChecklists v-if="hasChecklists" :guide-id="guide.id" :checklists="guide.checklists" :progress="progress" />
      </div>
    </template>
  </CommunityPageShell>
</template>
