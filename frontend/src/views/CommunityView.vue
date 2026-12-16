<script setup lang="ts">
import { computed } from 'vue';
import { useTranslations } from '../composables/useTranslations';
import { useSeo } from '../composables/useSeo';
import { useProjectStore } from '../stores/projectStore';
import { communityProjects, communitySections } from '../data/community';
import GlowBackground from '../components/anims/GlowBackground.vue';
import CommunityHubCard from '../components/CommunityHubCard.vue';
import CommunityFeatured from '../components/CommunityFeatured.vue';
import CommunityLibraryCard from '../components/CommunityLibraryCard.vue';
import DevLogCard from '../components/DevLogCard.vue';
import { useCommunityManifest } from '../composables/useCommunityManifest';

const { t } = useTranslations();
useSeo({ title: () => t('seo.community.hub.title'), description: () => t('seo.community.hub.description'), breadcrumb: () => [{ name: t('community.title') }] });
const projectStore = useProjectStore();
const { logs, guides, wallpapers, loading, error, reload } = useCommunityManifest();
const latestLogs = computed(() => logs.value.slice(0, 3));

// Une cada entrada do Community ao projeto correspondente (ignora ids inexistentes)
const entries = computed(() =>
    communityProjects.flatMap((entry) => {
        const project = projectStore.getProjectById(entry.projectId);
        return project ? [{ entry, project }] : [];
    })
);
// números reais do módulo (só aparecem quando o manifest carregou)
const hubCounts = computed<Record<string, number>>(() => ({ updates: logs.value.length, archives: guides.value.length, vault: wallpapers.value.length }));
const stats = computed(() =>
    communitySections.map((s) => ({ key: s.id, value: hubCounts.value[s.id] ?? 0, label: t(`community.hub.${(hubCounts.value[s.id] ?? 0) === 1 ? 'unitsOne' : 'units'}.${s.id}`) }))
);
const loaded = computed(() => !loading.value && !error.value);
const featured = computed(() => entries.value.find((e) => e.entry.featured) ?? entries.value[0]);
const library = computed(() => entries.value.filter((e) => e !== featured.value));
</script>

<template>
    <div class="page-enter relative">
        <GlowBackground class="fixed" style="position:fixed" />
        <div class="relative py-24 px-6 text-white overflow-hidden pt-32">

            <section class="mb-16 relative max-w-6xl mx-auto">
                <!-- barra de status -->
                <div class="inline-flex items-center gap-3 px-4 py-2 mb-8 rounded-2xl md:rounded-full bg-white/[0.08] border border-white/10 max-w-full">
                    <span class="status-dot w-1.5 h-1.5 rounded-full bg-[#43cb9c] shadow-[0_0_10px_#43cb9c] shrink-0"></span>
                    <span class="font-mono text-[10px] md:text-[11px] font-bold text-[#43cb9c] tracking-[0.15em] break-words">
                        {{ t('community.statusBar') }}
                    </span>
                </div>

                <h1 class="text-5xl md:text-8xl font-black uppercase italic tracking-tighter text-white leading-[0.9] mb-6">
                    {{ t('community.title') }}<span class="text-[#43cb9c]">.</span>
                </h1>
                <p class="text-gray-300 text-lg md:text-xl max-w-2xl leading-relaxed">
                    {{ t('community.subtitle') }}
                </p>
                <ul v-if="loaded" class="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">
                    <li v-for="item in stats" :key="item.key">
                        <span class="text-base font-black text-[#43cb9c]">{{ item.value }}</span> {{ item.label }}
                    </li>
                </ul>
            </section>

            <div class="max-w-6xl mx-auto space-y-20">
                <!-- destaque -->
                <section v-if="featured">
                    <CommunityFeatured :project="featured.project" :entry="featured.entry" />
                </section>

                <!-- biblioteca: demais projetos com conteúdo na Community -->
                <section v-if="library.length">
                    <h2 class="section-title"><span class="text-[#43cb9c]/40">01 / 03 · </span>{{ t('community.hub.library') }}</h2>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        <CommunityLibraryCard v-for="item in library" :key="item.project.id" :project="item.project" :entry="item.entry" />
                    </div>
                </section>

                <!-- seções do módulo -->
                <section>
                    <h2 class="section-title"><span class="text-[#43cb9c]/40">02 / 03 · </span>{{ t('community.hub.explore') }}</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <CommunityHubCard v-for="(section, index) in communitySections" :key="section.id"
                            :section="section" :index="index" :count="loaded ? hubCounts[section.id] : 0" />
                    </div>
                </section>

                <!-- últimas novidades (feed completo na página de novidades, issue #3) -->
                <section>
                    <h2 class="section-title"><span class="text-[#43cb9c]/40">03 / 03 · </span>{{ t('community.hub.latest') }}</h2>

                    <div v-if="loading && !latestLogs.length" class="space-y-6" aria-busy="true">
                        <div v-for="n in 2" :key="n" class="h-40 rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse"></div>
                    </div>

                    <div v-else-if="error" class="rounded-2xl border border-white/15 bg-white/[0.03] px-8 py-10 text-center">
                        <p class="text-gray-300 mb-5">{{ t('community.hub.latestError') }}</p>
                        <button type="button" class="px-5 py-2 rounded-xl border border-white/15 text-xs font-black uppercase italic tracking-widest hover:border-[#43cb9c]/50 hover:text-[#43cb9c] transition-colors" @click="reload()">
                            {{ t('community.hub.retry') }}
                        </button>
                    </div>

                    <div v-else-if="latestLogs.length" class="space-y-6">
                        <DevLogCard v-for="log in latestLogs" :key="log.id" :log="log" />
                    </div>

                    <div v-else class="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-8 py-10 text-center text-gray-400">
                        {{ t('community.hub.latestEmpty') }}
                    </div>
                </section>
            </div>
        </div>
    </div>
</template>

<style scoped>
.section-title {
    margin-bottom: 1.5rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.3em;
    color: #43cb9c;
}

.page-enter {
    /* backwards: ao terminar não deixa `transform` na página (um ancestral com transform quebra o position:fixed do GlowBackground e cria uma camada do tamanho da página inteira) */
    animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}

@keyframes fade-in {
    from { opacity: 0; transform: translateY(40px) skewY(2deg); }
    to { opacity: 1; transform: translateY(0) skewY(0); }
}

.status-dot {
    animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
    .page-enter,
    .status-dot {
        animation: none;
    }
}
</style>
