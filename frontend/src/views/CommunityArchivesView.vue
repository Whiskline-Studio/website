<script setup lang="ts">
import { computed } from "vue";
import { useSeo } from "../composables/useSeo";
import { useTranslations } from "../composables/useTranslations";
import { useCommunityManifest } from "../composables/useCommunityManifest";
import { useProjectStore } from "../stores/projectStore";
import CommunityPageShell from "../components/CommunityPageShell.vue";
import CommunityStateBox from "../components/CommunityStateBox.vue";
import LogStatusBadge from "../components/LogStatusBadge.vue";

const { t, currentLocale } = useTranslations();
const projectStore = useProjectStore();
const { guides, logs, loading, error, reload } = useCommunityManifest();

// só projetos que existem no site; status = o do patch note mais recente
const items = computed(() =>
  guides.value.flatMap((guide) => {
    const project = projectStore.getProjectById(guide.projectId);
    if (!project) return [];
    return [
      {
        id: project.id,
        name: project[currentLocale.value ?? "pt"].title,
        description: project[currentLocale.value ?? "pt"].shortDescription,
        icon: project.icon,
        accent: project.accentColor,
        status: logs.value.find((log) => log.projectId === project.id)?.status,
      },
    ];
  }),
);

useSeo({ title: () => `${t("community.archives.title")} | Community`, description: () => t("community.archives.subtitle"), breadcrumb: () => [{ name: t("community.title"), path: "/community" }, { name: t("community.archives.title") }] });
</script>

<template>
  <CommunityPageShell back-to="/community" :back-label="t('community.archives.backHub')">
    <template #header>
      <h1 class="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-[0.85] mb-6">
        {{ t("community.archives.title") }}<span class="text-[var(--wl-mint)]">.</span>
      </h1>
      <p class="max-w-xl text-lg leading-relaxed text-gray-300 md:text-xl">{{ t("community.archives.subtitle") }}</p>
    </template>

    <div v-if="loading && !guides.length" class="grid gap-6 sm:grid-cols-2" role="status" aria-busy="true" :aria-label="t('community.archives.loading')">
      <div v-for="n in 2" :key="n" class="h-44 rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse"></div>
    </div>
    <CommunityStateBox v-else-if="error && !guides.length" tone="error" :message="t('community.archives.error')" :action-label="t('community.archives.retry')" @action="reload()" />
    <CommunityStateBox v-else-if="!items.length" :message="t('community.archives.empty')" />

    <ul v-else class="grid gap-6 sm:grid-cols-2">
      <li v-for="item in items" :key="item.id">
        <router-link
          :to="`/community/archives/${item.id}`"
          class="guide-card group flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-6 md:p-8 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
          :style="{ '--accent': item.accent }"
        >
          <div class="flex items-center gap-4">
            <img v-if="item.icon" :src="item.icon" alt="" loading="lazy" decoding="async" class="h-10 w-auto max-w-[9rem] object-contain" />
            <span v-else class="font-black uppercase italic tracking-tight">{{ item.name }}</span>
            <LogStatusBadge v-if="item.status" :status="item.status" class="ml-auto" />
          </div>
          <p class="text-sm leading-relaxed text-gray-300">{{ item.description }}</p>
          <span class="mt-auto text-[11px] font-black uppercase italic tracking-widest text-[var(--wl-mint-light)]">
            {{ t("community.archives.open") }} <span aria-hidden="true">→</span>
          </span>
        </router-link>
      </li>
    </ul>
  </CommunityPageShell>
</template>

<style scoped>
.guide-card:hover {
  border-color: color-mix(in srgb, var(--accent) 60%, transparent);
}
</style>
