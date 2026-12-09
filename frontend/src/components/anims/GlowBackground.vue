<template>
    <div ref="root" class="glow-bg" aria-hidden="true">
        <span class="orb o1"></span>
        <span class="orb o2"></span>
        <span class="orb o3"></span>
        <span class="glass g1"></span>
        <span class="glass g2"></span>
        <span class="glass g3"></span>
        <span class="glass g4"></span>
        <span class="glass g5"></span>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useOffscreenPause } from '../../composables/useOffscreenPause';

const root = ref<HTMLElement | null>(null);
useOffscreenPause(root);
</script>

<style scoped>
.glow-bg {
    position: absolute; inset: 0; overflow: hidden; pointer-events: none;
    /* esmaece nas bordas da secao para nao aparecer corte seco */
    -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 16%, #000 84%, transparent 100%);
    mask-image: linear-gradient(to bottom, transparent 0, #000 16%, #000 84%, transparent 100%);
}
.orb { position: absolute; border-radius: 50%; will-change: transform; }
.o1 { width: 42rem; height: 42rem; left: -10rem; top: -8rem; background: radial-gradient(closest-side, rgba(67, 203, 156, .22) 0%, rgba(67, 203, 156, .22) 40%, transparent 100%); animation: drift1 22s ease-in-out infinite alternate; }
.o2 { width: 36rem; height: 36rem; right: -8rem; top: 25%; background: radial-gradient(closest-side, rgba(54, 168, 128, .18) 0%, rgba(54, 168, 128, .18) 40%, transparent 100%); animation: drift2 26s ease-in-out infinite alternate; }
.o3 { width: 30rem; height: 30rem; left: 30%; bottom: -10rem; background: radial-gradient(closest-side, rgba(106, 229, 187, .12) 0%, rgba(106, 229, 187, .12) 40%, transparent 100%); animation: drift1 30s ease-in-out infinite alternate-reverse; }

/* paineis de vidro fosco flutuando sobre o brilho */
.glass {
    position: absolute; will-change: transform;
    background: linear-gradient(135deg, rgba(255, 255, 255, .11), rgba(255, 255, 255, .02));
    border: 1px solid rgba(255, 255, 255, .14);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .18), 0 30px 60px -30px rgba(0, 0, 0, .6);
}
.g1 { width: 15rem; height: 15rem; left: 6%; top: 14%; border-radius: 2.5rem; transform: rotate(-14deg); animation: fl1 14s ease-in-out infinite alternate; }
.g2 { width: 9rem; height: 9rem; right: 9%; top: 10%; border-radius: 50%; animation: fl2 11s ease-in-out infinite alternate; background: linear-gradient(135deg, rgba(67, 203, 156, .22), rgba(67, 203, 156, .03)); border-color: rgba(67, 203, 156, .3); }
.g3 { width: 20rem; height: 11rem; right: 4%; top: 52%; border-radius: 3rem; transform: rotate(10deg); animation: fl1 17s ease-in-out infinite alternate-reverse; }
.g4 { width: 7rem; height: 7rem; left: 14%; bottom: 12%; border-radius: 1.6rem; transform: rotate(22deg); animation: fl2 12s ease-in-out infinite alternate-reverse; background: linear-gradient(135deg, rgba(67, 203, 156, .2), rgba(67, 203, 156, .02)); border-color: rgba(67, 203, 156, .28); }
.g5 { width: 12rem; height: 12rem; left: 46%; top: 6%; border-radius: 50%; border-width: 2px; background: transparent; box-shadow: inset 0 0 40px rgba(255, 255, 255, .05); animation: fl2 19s ease-in-out infinite alternate; }

@keyframes drift1 { to { transform: translate(6rem, 4rem) scale(1.1); } }
@keyframes drift2 { to { transform: translate(-5rem, 5rem) scale(.9); } }
@keyframes fl1 { to { translate: 1.5rem -2rem; rotate: 6deg; } }
@keyframes fl2 { to { translate: -1.8rem 1.6rem; rotate: -8deg; } }
@media (max-width: 768px) { .g1, .g3, .g5 { display: none; } .g2 { width: 5rem; height: 5rem; } }
@media (prefers-reduced-motion: reduce) { .orb, .glass { animation: none; } }
</style>
