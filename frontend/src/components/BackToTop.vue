<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useTranslations } from '../composables/useTranslations';

const { t } = useTranslations();
const show = ref(false);
const progress = ref(0);
const R = 20, C = 2 * Math.PI * R;
let raf = 0;

const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    show.value = window.scrollY > 600;
};
const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); update(); });
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); });
</script>

<template>
    <transition name="btt">
        <button v-if="show" type="button" class="btt" :aria-label="t('nav.backToTop')" :title="t('nav.backToTop')" @click="toTop">
            <svg class="btt-ring" viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" :r="R" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2.5" />
                <circle cx="24" cy="24" :r="R" fill="none" class="stroke-accent" stroke-width="2.5" stroke-linecap="round"
                    :stroke-dasharray="C" :stroke-dashoffset="C * (1 - progress)" transform="rotate(-90 24 24)" />
            </svg>
            <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
        </button>
    </transition>
</template>

<style scoped>
.btt {
    position: fixed; right: 20px; bottom: 20px; z-index: 950;
    width: 52px; height: 52px; border-radius: 50%; color: #fff;
    display: flex; align-items: center; justify-content: center;
    background: rgba(255, 255, 255, .06); border: 1px solid rgba(255, 255, 255, .14);
    -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .16), 0 18px 30px -14px rgba(0, 0, 0, .7);
    transition: background .3s, transform .3s cubic-bezier(.34, 1.56, .64, 1), color .3s;
}
@media (min-width: 768px) { .btt { right: 28px; bottom: 64px; } }
.btt { outline: none; -webkit-tap-highlight-color: transparent; }
.btt:focus-visible { box-shadow: 0 0 0 2px #07110d, 0 0 0 4px var(--wl-accent); }
.btt:hover { background: rgb(var(--wl-accent-rgb) / .22); color: var(--wl-accent); transform: translateY(-4px); }
.btt:active { transform: scale(.92); }
.btt-ring { position: absolute; inset: 2px; width: calc(100% - 4px); height: calc(100% - 4px); }
.arrow { position: relative; width: 20px; height: 20px; transition: transform .3s; }
.btt:hover .arrow { transform: translateY(-2px); }
.btt-enter-active, .btt-leave-active { transition: opacity .3s, transform .4s cubic-bezier(.34, 1.56, .64, 1); }
.btt-enter-from, .btt-leave-to { opacity: 0; transform: translateY(20px) scale(.6); }
</style>
