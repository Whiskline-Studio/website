<script setup lang="ts">
import { useSeo } from '../composables/useSeo';
import { useTranslations } from "../composables/useTranslations";
import AuroraBackground from '../components/anims/AuroraBackground.vue';
import PillarsTimeline from '../components/PillarsTimeline.vue';
import SectionKicker from '../components/SectionKicker.vue';
import PlatformsStrip from '../components/PlatformsStrip.vue';
import AboutStats from '../components/AboutStats.vue';
import TechMarquee from '../components/TechMarquee.vue';
import { team } from '../data/team';

const { t } = useTranslations();

useSeo({ title: () => t('about.title'), description: () => t('aboutPage.metaDescription'), breadcrumb: () => [{ name: t('about.title') }] });
</script>

<template>
    <div class="relative min-h-screen bg-[#07110d]">
        <AuroraBackground />

        <div class="page-enter py-24 px-6 text-white overflow-hidden pt-32 relative z-10">
            <div class="max-w-6xl mx-auto">

                <section class="mb-32 text-left max-w-4xl">
                    <SectionKicker :index="1" />
                    <h1 class="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-8 leading-[0.85]"
                        v-html="t('aboutPage.title').replace('Ideias', '<span class=\'text-transparent bg-clip-text bg-gradient-to-r from-[#43cb9c] to-[#36a880] drop-shadow-[0_0_25px_rgba(67,203,156,0.3)]\'>Ideias</span>')">
                    </h1>
                    <p class="text-gray-400 text-xl md:text-2xl font-light leading-relaxed max-w-2xl">
                        
                        {{ t('aboutPage.subtitle') }}
                    </p>
                </section>

                <section class="flex flex-col md:flex-row items-center gap-16 mb-24">

                    <div class="relative group flex-shrink-0">
                        <div
                            class="absolute inset-0 bg-[#43cb9c]/20 blur-[60px] rounded-full group-hover:bg-[#43cb9c]/40 transition-colors duration-700">
                        </div>
                        <img src="@/assets/brand/icon-no-glow.webp" alt="Whiskline Icon" fetchpriority="high"
                            class="relative z-10 w-56 h-56 animate-float" />
                    </div>

                    <div class="text-left">
                        <SectionKicker :index="2" />
                        <h2
                            class="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-white mb-6 leading-none">
                            {{ t('aboutPage.missionTitle') }}
                        </h2>
                        <p class="text-gray-400 text-lg font-light leading-relaxed max-w-xl">
                            {{ t('aboutPage.missionText') }}
                        </p>
                        <PlatformsStrip />
                    </div>
                </section>

                <section class="mb-40">
                    <AboutStats />
                    <TechMarquee />
                </section>

                <section class="mb-40">

                    <div class="mb-12 text-left">
                        <SectionKicker :index="3" />
                        <h2
                            class="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-white leading-none">
                            {{ t('aboutPage.originTitle') }}<span class="text-[#43cb9c]">.</span>
                        </h2>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div class="space-y-6">
                            <p class="text-gray-300 text-lg leading-relaxed font-light">
                                
                                {{ t('aboutPage.originText') }}
                            </p>

                        </div>

                        <div class="flex gap-6">
                            <div class="relative group flex-1">
                                <div
                                    class="absolute -inset-2 bg-[#43cb9c]/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                </div>
                                <div
                                    class="relative overflow-hidden rounded-xl border border-white/10 bg-black aspect-[3/4] shadow-2xl">
                                    <img v-img-skeleton loading="lazy" decoding="async" src="@/assets/cat1.webp" alt="Ollie"
                                        class="w-full h-full object-cover grayscale-2 group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" />
                                </div>
                                <p class="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">{{ t('aboutPage.cat1Note') }}</p>
                            </div>
                            <div class="relative group flex-1 mt-12">
                                <div
                                    class="absolute -inset-2 bg-[#43cb9c]/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                </div>
                                <div
                                    class="relative overflow-hidden rounded-xl border border-white/10 bg-black aspect-[3/4] shadow-2xl">
                                    <img v-img-skeleton loading="lazy" decoding="async" src="@/assets/cat2.webp" alt="Smoke"
                                        class="w-full h-full object-cover grayscale-2 group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" />
                                </div>
                                <p class="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">{{ t('aboutPage.cat2Note') }}</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="mb-40">
                    <div class="mb-12 text-left">
                        <SectionKicker :index="4" />
                        <h2
                            class="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-white leading-none">
                            {{ t('aboutPage.teamTitle') }}<span class="text-[#43cb9c]">.</span>
                        </h2>
                        <p class="text-gray-400 text-lg font-light mt-4">{{ t('aboutPage.teamSubtitle') }}</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16 md:items-start">
                        <article v-for="(member, i) in team" :key="member.id" class="team-card group relative"
                            :class="['md:mt-0', 'md:mt-20', 'md:mt-8'][i]" :style="{ '--accent': member.accent }">
                            <span
                                class="absolute -top-10 -right-2 z-0 font-black italic text-[7rem] leading-none text-white/[0.04] select-none pointer-events-none">0{{ i + 1 }}</span>
                            <div class="team-glow"></div>
                            <div class="team-photo" :class="['-rotate-3', 'rotate-2', '-rotate-2'][i]">
                                <img v-img-skeleton :src="member.avatar" :alt="member.name" loading="lazy" class="w-full h-full object-contain" />
                            </div>
                            <div
                                class="relative z-10 -mt-10 mx-4 rounded-2xl bg-[#0d1b15]/80 backdrop-blur-xl border border-white/10 p-6 transition-all duration-500 team-info">
                                <h3 class="text-3xl font-black uppercase italic tracking-tight text-white">{{ member.name }}</h3>
                                <p class="inline-block font-mono text-[10px] uppercase tracking-[0.25em] mt-2 mb-3 px-3 py-1 rounded-full border"
                                    :style="{ color: member.accent, borderColor: member.accent + '55' }">{{ t(member.roleKey) }}</p>
                                <p class="text-gray-400 font-light text-sm leading-relaxed">{{ t(member.textKey) }}</p>
                            </div>
                        </article>
                    </div>
                </section>

                <PillarsTimeline />

                <section class="text-center py-20 border-t border-white/5">
                    <h2 class="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-white mb-6">{{
                        t('aboutPage.ctaTitle') }}</h2>
                    <p class="text-gray-500 text-lg mb-12 font-light max-w-xl mx-auto">{{ t('aboutPage.ctaSubtitle') }}
                    </p>

                    <div class="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <router-link :to="{ path: '/', hash: '#portfolio' }"
                        class="group relative rounded-lg  inline-flex items-center gap-4 px-12 py-5 bg-white text-black font-black uppercase italic tracking-widest text-xs transition-all duration-300 hover:bg-[#43cb9c] hover:text-white hover:skew-x-[-6deg] hover:shadow-[0_0_30px_rgba(67,203,156,0.4)]">
                        <span class="relative z-10">{{ t('aboutPage.ctaButton') }}</span>
                        <svg class="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="4"
                                d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </router-link>
                    <router-link :to="{ path: '/', hash: '#contato' }"
                        class="inline-flex items-center gap-4 rounded-lg border border-white/15 px-12 py-5 text-xs font-black uppercase italic tracking-widest text-white transition-all duration-[var(--duration-fast)] hover:border-[#43cb9c] hover:text-[#43cb9c]">
                        {{ t('aboutPage.ctaContact') }}
                    </router-link>
                </div>
                </section>
            </div>
        </div>
    </div>
</template>

<style scoped>
.team-photo {
    position: relative;
    z-index: 5;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    border-radius: 1.75rem;
    background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--accent) 30%, #0d1b15) 0%, #0d1b15 75%);
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.team-card:hover .team-photo {
    transform: rotate(0deg) translateY(-8px) scale(1.03);
}

.team-card:hover .team-info {
    border-color: color-mix(in srgb, var(--accent) 60%, transparent);
}

.team-glow {
    position: absolute;
    inset: 10% 5% auto;
    height: 70%;
    background: var(--accent);
    opacity: 0.18;
    filter: blur(60px);
    border-radius: 9999px;
    transition: opacity 0.6s;
}

.team-card:hover .team-glow {
    opacity: 0.35;
}

.page-enter {
    animation: page-enter-animation 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes page-enter-animation {
    from {
        opacity: 0;
        transform: translateY(40px) skewY(2deg);
    }

    to {
        opacity: 1;
        transform: translateY(0) skewY(0);
    }
}

.animate-float {
    animation: float 6s ease-in-out infinite;
}

@keyframes float {

    0%,
    100% {
        transform: translateY(0px) rotate(0deg);
    }

    50% {
        transform: translateY(-20px) rotate(5deg);
    }
}

.grayscale-2 {
    --tw-grayscale: grayscale(60%);
    filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);
}
</style>
