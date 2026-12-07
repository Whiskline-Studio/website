<script setup lang="ts">
import { computed } from 'vue';
import { useTranslations } from '../composables/useTranslations';
import { useProjectStore } from '../stores/projectStore';
import { communityProjects, communitySections } from '../data/community';
import GlowBackground from '../components/anims/GlowBackground.vue';
import CommunityHubCard from '../components/CommunityHubCard.vue';
import CommunityFeatured from '../components/CommunityFeatured.vue';
import CommunityLibraryCard from '../components/CommunityLibraryCard.vue';

const { t } = useTranslations();
const projectStore = useProjectStore();

// Une cada entrada do Community ao projeto correspondente (ignora ids inexistentes)
const entries = computed(() =>
    communityProjects.flatMap((entry) => {
        const project = projectStore.getProjectById(entry.projectId);
        return project ? [{ entry, project }] : [];
    })
);
const featured = computed(() => entries.value.find((e) => e.entry.featured) ?? entries.value[0]);
const library = computed(() => entries.value.filter((e) => e !== featured.value));
</script>

<template>
    <div class="page-enter relative">
        <GlowBackground class="fixed" style="position:fixed" />
        <div class="relative py-24 px-6 text-white overflow-hidden pt-32">

            <section class="mb-16 relative max-w-6xl mx-auto">
                <!-- barra de status -->
                <div class="inline-flex items-center gap-3 px-4 py-2 mb-8 rounded-2xl md:rounded-full bg-white/5 border border-white/10 backdrop-blur-md max-w-full">
                    <span class="status-dot w-1.5 h-1.5 rounded-full bg-[#43cb9c] shadow-[0_0_10px_#43cb9c] shrink-0"></span>
                    <span class="font-mono text-[10px] md:text-[11px] font-bold text-[#43cb9c] tracking-[0.15em] break-words">
                        {{ t('community.status') }}
                    </span>
                </div>

                <h1 class="text-5xl md:text-8xl font-black uppercase italic tracking-tighter text-white leading-[0.9] mb-6">
                    {{ t('community.title') }}<span class="text-[#43cb9c]">.</span>
                </h1>
                <p class="text-gray-300 text-lg md:text-xl max-w-2xl leading-relaxed">
                    {{ t('community.subtitle') }}
                </p>
            </section>

            <div class="max-w-6xl mx-auto space-y-20">
                <!-- destaque -->
                <section v-if="featured">
                    <CommunityFeatured :project="featured.project" :entry="featured.entry" />
                </section>

                <!-- biblioteca: demais projetos com conteúdo na Community -->
                <section v-if="library.length">
                    <h2 class="section-title">{{ t('community.hub.library') }}</h2>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        <CommunityLibraryCard v-for="item in library" :key="item.project.id" :project="item.project" :entry="item.entry" />
                    </div>
                </section>

                <!-- seções do módulo -->
                <section>
                    <h2 class="section-title">{{ t('community.hub.explore') }}</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <CommunityHubCard v-for="(section, index) in communitySections" :key="section.id"
                            :section="section" :index="index" />
                    </div>
                </section>

                <!-- últimas novidades: preenchido quando o feed (#3) existir -->
                <section>
                    <h2 class="section-title">{{ t('community.hub.latest') }}</h2>
                    <div class="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-8 py-10 text-center text-gray-400">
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
    animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
