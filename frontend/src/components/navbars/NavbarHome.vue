<script setup lang="ts">
import { useNavbar } from '../../composables/useNavbar';
import type { NavLink } from '../../data/config';
const { routeList, activeSection, handleLinkClick, t, isOpen } = useNavbar();
defineProps<{ compact?: boolean }>();

// Âncoras rolam até a seção da home; itens com `to` navegam pelo router-link.
const onLinkClick = (e: Event, item: NavLink) => {
    if (item.to) return;
    e.preventDefault();
    handleLinkClick(item.href);
};
</script>

<template>
    <div class="w-full h-full flex items-center justify-between">
        <router-link :to="{ name: 'home' }" class="flex items-center">
            <img src="@/assets/brand/mark.svg" loading="lazy" alt="Whiskline" :class="compact ? 'w-8 h-8 mr-2' : 'w-11 h-11 mr-3'" class="object-contain transition-all duration-500" />
            <img src="@/assets/brand/lettering.webp" loading="lazy" alt="Whiskline" :class="compact ? 'h-7 md:h-8' : 'h-10 md:h-12'" class="object-contain transition-all duration-500" />
        </router-link>
        <div class="flex items-center">
            <div class="flex items-center lg:hidden">
                <button @click="isOpen = !isOpen" class="text-white p-2 rounded-full hover:bg-white/10 transition z-50"
                    aria-label="Abrir menu" :aria-expanded="isOpen" aria-controls="mobile-menu">
                    <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <nav :class="compact ? 'space-x-7 mr-3' : 'space-x-10 mr-6'" class="hidden lg:flex items-center text-white font-medium transition-all duration-500">
                <component :is="item.to ? 'router-link' : 'a'" v-for="(item, index) in routeList" :key="item.labelKey"
                    v-bind="item.to ? { to: item.to } : { href: `#${item.href}` }"
                    @click="onLinkClick($event, item)"
                    class="nav-link-pc group relative flex items-center gap-2"
                    :class="{ 'active': activeSection === item.href }">

                    <span
                        class="font-mono text-[9px] text-accent/40 group-hover:text-accent transition-colors duration-300">
                        0{{ index + 1 }}
                    </span>

                    <span
                        class="text-sm uppercase font-black italic tracking-widest transition-all duration-300 group-hover:skew-x-[-12deg] group-hover:text-accent">
                        {{ t(item.labelKey) }}
                    </span>

                    <span v-if="item.badgeKey"
                        class="px-1.5 py-0.5 rounded-full bg-[var(--wl-accent)] text-[#07110d] text-[8px] font-black tracking-wider leading-none">
                        {{ t(item.badgeKey) }}
                    </span>

                    <div class="absolute -bottom-2 left-0 w-0 h-[2px] bg-accent shadow-[0_0_8px_rgb(var(--wl-accent-rgb))] transition-all duration-300 group-hover:w-full"
                        :class="{ 'w-full': activeSection === item.href }">
                    </div>
                </component>
            </nav>
        </div>
    </div>
</template>
<style scoped>
.nav-link-pc {
    text-decoration: none;
    perspective: 1000px;
}

.nav-link-pc.active span:last-child {
    color: var(--wl-accent);
    text-shadow: 0 0 15px rgb(var(--wl-accent-rgb) / 0.4);
}

.nav-link-pc span:last-child {
    will-change: transform, color;
}

.nav-link-pc.active span:first-child {
    color: var(--wl-accent);
    opacity: 1;
    animation: pulse-opacity 2s infinite;
}

@keyframes pulse-opacity {

    0%,
    100% {
        opacity: 0.4;
    }

    50% {
        opacity: 1;
    }
}
</style>
<style scoped>
.nav-link {
    position: relative;
    transition: color 0.3s ease;
}

.nav-link:hover {
    color: var(--wl-accent);
}

.nav-link::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 2px;
    background-color: var(--wl-accent);
    bottom: -6px;
    left: 0;
    transform: scaleX(0);
    transform-origin: bottom right;
    transition: transform 0.3s ease-out;
}

.nav-link:hover::after,
.nav-link.active::after {
    transform: scaleX(1);
    transform-origin: bottom left;
}

.nav-link.active {
    color: var(--wl-accent);
}
</style>