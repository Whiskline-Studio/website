<script setup lang="ts">
import { useNavbar } from '../../composables/useNavbar';
const { t, communityLinks, isActive, isOpen } = useNavbar();
</script>

<template>
    <div class="w-full h-full flex items-center justify-between gap-4">
        <!-- identidade: o hub do módulo é a "casa" desta navbar -->
        <router-link to="/community" class="flex items-center gap-3 shrink-0">
            <img src="@/assets/brand/mark.svg" alt="" class="w-9 h-9 md:w-10 md:h-10 object-contain" />
            <img src="@/assets/brand/lettering.webp" loading="lazy" alt="Whiskline" class="h-8 md:h-9 object-contain" />
            <span
                class="hidden sm:inline-flex px-2 py-0.5 rounded-full border border-accent/30 bg-accent/10 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                {{ t('nav.community') }}
            </span>
        </router-link>

        <nav class="hidden lg:flex items-center space-x-8 text-white font-medium" aria-label="Community">
            <router-link v-for="(item, index) in communityLinks" :key="item.href" :to="item.to!"
                class="nav-link-pc group relative flex items-center gap-2" :class="{ active: isActive(item) }">
                <span class="num font-mono text-[9px] text-accent/40 group-hover:text-accent transition-colors duration-300">
                    0{{ index + 1 }}
                </span>
                <span
                    class="label text-sm uppercase font-black italic tracking-widest transition-all duration-300 group-hover:skew-x-[-12deg] group-hover:text-accent">
                    {{ t(item.labelKey) }}
                </span>
                <div class="absolute -bottom-2 left-0 h-[2px] bg-accent shadow-[0_0_8px_rgb(var(--wl-accent-rgb))] transition-all duration-300 group-hover:w-full"
                    :class="isActive(item) ? 'w-full' : 'w-0'"></div>
            </router-link>
        </nav>

        <div class="flex items-center gap-2 shrink-0">
            <!-- volta ao site principal -->
            <router-link :to="{ name: 'home' }"
                class="hidden sm:inline-flex items-center gap-2 text-white font-black uppercase italic text-[10px] tracking-widest px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-accent hover:text-black transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor" stroke-width="3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                </svg>
                {{ t('community.nav.site') }}
            </router-link>

            <button @click="isOpen = !isOpen" class="lg:hidden text-white p-2 rounded-full hover:bg-white/10 transition z-50"
                aria-label="Abrir menu" :aria-expanded="isOpen" aria-controls="mobile-menu">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
        </div>
    </div>
</template>

<style scoped>
.nav-link-pc {
    text-decoration: none;
}

.nav-link-pc.active .label {
    color: var(--wl-accent);
    text-shadow: 0 0 15px rgb(var(--wl-accent-rgb) / 0.4);
}

.nav-link-pc.active .num {
    color: var(--wl-accent);
}

@media (prefers-reduced-motion: reduce) {
    .nav-link-pc .label {
        transition: none;
    }
}
</style>
