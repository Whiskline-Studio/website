<script setup lang="ts">
import { useNavbar } from '../../composables/useNavbar';
const { t } = useNavbar();
</script>

<template>
    <div class="w-full h-full flex items-center justify-between gap-4">
        <button @click="$router.back()"
            class="group flex-shrink-0 flex items-center gap-2 text-white font-black uppercase italic text-[10px] tracking-widest px-5 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-[#43cb9c] hover:text-black transition-all duration-300">

            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
            </svg>

            <span class="hidden sm:inline">{{ t('nav.back') }}</span>
        </button>

        <router-link :to="{ name: 'home' }" class="flex items-center gap-3">
            <img src="@/assets/brand/mark.svg" alt="" class="w-9 h-9 object-contain" />
            <img src="@/assets/brand/labs-horizontal.webp" loading="lazy" alt="Whiskline" class="h-8 md:h-10 object-contain" />
        </router-link>
    </div>
</template>

<style scoped>
</style>
