<script setup lang="ts">
import MascotCat from './MascotCat.vue';
import { transitionPhase, transitionDir } from '../composables/usePageTransition';
</script>

<template>
    <div v-if="transitionPhase !== 'idle'" class="pt" :class="[`pt-${transitionPhase}`, { back: transitionDir === 'back' }]" aria-hidden="true">
        <div class="trail"></div>
        <div class="runner">
            <div class="flip"><MascotCat mood="wide" :look-x="1" :look-y="0" class="cat" /></div>
        </div>
    </div>
</template>

<style scoped>
.pt {
    position: fixed; inset: 0; z-index: 9500; pointer-events: all;
    background: #07110d; border-right: 4px solid #43cb9c;
    box-shadow: 10px 0 60px rgba(67, 203, 156, .35);
    will-change: transform;
}
.pt-in { animation: cover .52s cubic-bezier(.65, 0, .35, 1) forwards; }
.pt-out { animation: uncover .62s cubic-bezier(.65, 0, .35, 1) forwards; }
.trail {
    position: absolute; inset: 0;
    background: repeating-linear-gradient(0deg, transparent 0 46px, rgba(67, 203, 156, .08) 46px 48px);
}
.runner { position: absolute; right: -4px; top: 50%; width: clamp(110px, 18vw, 190px); transform: translate(30%, -50%); }
.cat { animation: run .26s ease-in-out infinite alternate; transform-origin: 50% 80%; }
@keyframes run { from { transform: translateY(-5%) rotate(-5deg); } to { transform: translateY(5%) rotate(5deg); } }
.pt.back { border-right: 0; border-left: 4px solid #43cb9c; box-shadow: -10px 0 60px rgba(67, 203, 156, .35); }
.pt.back.pt-in { animation-name: cover-back; }
.pt.back.pt-out { animation-name: uncover-back; }
.back .runner { right: auto; left: -4px; transform: translate(-30%, -50%); }
.back .flip { transform: scaleX(-1); }
@keyframes cover-back { from { transform: translateX(100%); } to { transform: translateX(0); } }
@keyframes uncover-back { from { transform: translateX(0); } to { transform: translateX(-100%); } }
@keyframes cover { from { transform: translateX(-100%); } to { transform: translateX(0); } }
@keyframes uncover { from { transform: translateX(0); } to { transform: translateX(100%); } }
</style>
