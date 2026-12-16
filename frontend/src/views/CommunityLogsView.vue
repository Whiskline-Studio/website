<script setup lang="ts">
import { computed, ref } from 'vue';
import { useSeo } from '../composables/useSeo';
import { useTranslations } from '../composables/useTranslations';
import { useCommunityManifest } from '../composables/useCommunityManifest';
import { useAnimateOnScroll } from '../composables/useAnimateOnScroll';
import { useLogFilters } from '../composables/useLogFilters';
import { useLogFocus, useLogShare } from '../composables/useLogShare';
import { useProjectStore } from '../stores/projectStore';
import GlowBackground from '../components/anims/GlowBackground.vue';
import CommunityLogTimeline from '../components/CommunityLogTimeline.vue';
import CommunityLogFilters from '../components/CommunityLogFilters.vue';

const { t, currentLocale } = useTranslations();
const projectStore = useProjectStore();
const { logs, loading, error, reload } = useCommunityManifest();

// nome do projeto no idioma ativo (usado nos chips e na busca)
const projectName = (id: string) => {
    const project = projectStore.getProjectById(id);
    return project ? project[currentLocale.value ?? 'pt'].title : id;
};
const { project, status, query, mode, filtered, projectIds, hasFilters, clear } = useLogFilters(logs, currentLocale, projectName);
const projectOptions = computed(() =>
    projectIds.value.map((id) => {
        const info = projectStore.getProjectById(id);
        return {
            id,
            name: projectName(id),
            accent: info?.accentColor ?? 'var(--wl-mint)',
            icon: info?.icon,
            count: logs.value.filter((log) => log.projectId === id).length,
        };
    }),
);

const { focusedId } = useLogFocus(logs, filtered, clear);
const { notice, copyLink } = useLogShare();

// destaque no lançamento mais recente, só quando o feed está completo (sem filtros)
const latestId = computed(() => (hasFilters.value ? '' : (logs.value[0]?.id ?? '')));

useSeo({ title: () => `${t('community.logs.title')} | Community`, description: () => t('seo.community.logs.description'), breadcrumb: () => [{ name: t('community.title'), path: '/community' }, { name: t('community.logs.title') }] });

// entrada suave só no cabeçalho e na lista (nada animado por item, para o feed longo rolar leve)
const headerRef = ref<HTMLElement | null>(null);
const listRef = ref<HTMLElement | null>(null);
const { isVisible: headerVisible } = useAnimateOnScroll(headerRef);
const { isVisible: listVisible } = useAnimateOnScroll(listRef);
</script>

<template>
    <div class="relative">
        <GlowBackground class="fixed" style="position:fixed" />
        <div class="relative py-24 px-6 text-white overflow-hidden pt-32">
            <div class="max-w-5xl mx-auto">
                <header ref="headerRef" class="mb-12 reveal" :class="{ shown: headerVisible }">
                    <router-link
                        to="/community"
                        class="inline-flex items-center gap-2 mb-10 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[11px] font-black uppercase italic tracking-widest hover:bg-[var(--wl-mint)] hover:text-[var(--wl-ink)] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
                    >
                        <span aria-hidden="true">←</span>
                        {{ t('community.logs.back') }}
                    </router-link>

                    <h1 class="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-[0.85] mb-6">
                        {{ t('community.logs.title') }}<span class="text-[var(--wl-mint)]">.</span>
                    </h1>
                    <p class="max-w-xl text-lg leading-relaxed text-gray-300 md:text-xl">{{ t('community.logs.subtitle') }}</p>
                </header>

                <!-- wrapper sempre presente: o observer de entrada precisa dele já montado (a lista só aparece após carregar) -->
                <div ref="listRef" class="reveal" :class="{ shown: listVisible }">
                <!-- carregando: esqueleto leve -->
                <div v-if="loading && !logs.length" class="space-y-6" role="status" aria-busy="true" :aria-label="t('community.logs.loading')">
                    <div v-for="n in 3" :key="n" class="h-44 rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse"></div>
                </div>

                <!-- erro: tentar de novo -->
                <div v-else-if="error && !logs.length" role="alert" class="rounded-2xl border border-white/15 bg-white/[0.03] px-8 py-12 text-center">
                    <p class="text-gray-300 mb-6">{{ t('community.logs.error') }}</p>
                    <button
                        type="button"
                        class="px-5 py-2 rounded-xl border border-white/15 text-xs font-black uppercase italic tracking-widest hover:border-[#43cb9c]/50 hover:text-[#43cb9c] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#43cb9c]"
                        @click="reload()"
                    >
                        {{ t('community.logs.retry') }}
                    </button>
                </div>

                <!-- vazio -->
                <div v-else-if="!logs.length" class="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-8 py-12 text-center text-gray-400">
                    {{ t('community.logs.empty') }}
                </div>

                <!-- feed -->
                <template v-else>
                    <CommunityLogFilters
                        v-model:project="project"
                        v-model:status="status"
                        v-model:query="query"
                        v-model:mode="mode"
                        :project-options="projectOptions"
                        :total-all="logs.length"
                        :total="filtered.length"
                        :has-filters="hasFilters"
                        @clear="clear"
                    />

                    <!-- filtros sem resultado -->
                    <div v-if="!filtered.length" class="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-8 py-12 text-center">
                        <p class="text-gray-400 mb-5">{{ t('community.logs.emptyFiltered') }}</p>
                        <button
                            type="button"
                            class="px-5 py-2 rounded-xl border border-white/15 text-xs font-black uppercase italic tracking-widest hover:border-white/40 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
                            @click="clear()"
                        >
                            {{ t('community.logs.clear') }}
                        </button>
                    </div>

                    <CommunityLogTimeline v-else :logs="filtered" :mode="mode" :latest-id="latestId" :focused-id="focusedId" @share="copyLink" />
                </template>
                </div>
            </div>
        </div>
        <!-- aviso do botão "Copiar link" (leitores de tela anunciam via aria-live) -->
        <div class="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4" role="status" aria-live="polite">
            <p v-if="notice" class="pointer-events-auto rounded-full border border-white/15 bg-[var(--wl-ink)] px-5 py-2 text-sm text-white shadow-lg">
                <template v-if="notice.kind === 'copied'">✓ {{ t('community.logs.linkCopied') }}</template>
                <template v-else>{{ t('community.logs.copyFailed') }} <span class="select-all font-mono text-xs">{{ notice.url }}</span></template>
            </p>
        </div>
    </div>
</template>

<style scoped>
.reveal {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.shown {
    opacity: 1;
    transform: none;
}

@media (prefers-reduced-motion: reduce) {
    .reveal {
        opacity: 1;
        transform: none;
        transition: none;
    }
}
</style>
