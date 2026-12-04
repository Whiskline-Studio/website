<script setup lang="ts">
import MascotCat from './MascotCat.vue';
import { transitionPhase, transitionDir } from '../composables/usePageTransition';
</script>

<template>
    <div v-if="transitionPhase !== 'idle'" class="pt" :class="{ back: transitionDir === 'back' }" aria-hidden="true">
        <!-- faixa menta na frente, painel escuro logo atras; o gato corre na ponta -->
        <div class="panel edge" :class="`p-${transitionPhase}`"></div>
        <div class="panel body" :class="`p-${transitionPhase}`">
            <div class="grain"></div>
            <div class="runner" :class="transitionPhase">
                <MascotCat :mood="transitionPhase === 'in' ? 'wide' : 'wink'" :look-x="1" :look-y="0" class="cat" />
            </div>
        </div>
    </div>
</template>

<style scoped>
.pt { position: fixed; inset: 0; z-index: 9500; pointer-events: all; overflow: hidden; }
.pt.back { transform: scaleX(-1); }

/* paineis mais largos que a tela, com pontas arredondadas, para nao aparecerem cantos */
.panel {
    position: absolute; top: -2vh; bottom: -2vh; left: 0; width: 135vw;
    border-radius: 50vh; will-change: transform;
}
.edge { background: linear-gradient(90deg, #36a880, #6ae5bb); box-shadow: 0 0 80px rgba(67, 203, 156, .55); }
.body { background: #07110d; overflow: hidden; }
.grain {
    position: absolute; inset: 0;
    background: radial-gradient(60% 80% at 70% 50%, rgba(67, 203, 156, .16), transparent 70%);
}

.p-in.edge { animation: in .55s cubic-bezier(.7, 0, .25, 1) forwards; }
.p-in.body { animation: in .55s cubic-bezier(.7, 0, .25, 1) .07s forwards; }
.p-out.edge { animation: out .6s cubic-bezier(.7, 0, .25, 1) .07s forwards; }
.p-out.body { animation: out .6s cubic-bezier(.7, 0, .25, 1) forwards; }
/* fim: cobre (direita em 112vw); inicio: fora (esquerda) */
@keyframes in { from { transform: translateX(-135vw); } to { transform: translateX(-23vw); } }
@keyframes out { from { transform: translateX(-23vw); } to { transform: translateX(135vw); } }

.runner { position: absolute; top: 50%; width: clamp(120px, 20vw, 210px); }
.runner.in { right: 7vw; transform: translateY(-50%); }
.runner.out { left: 7vw; transform: translateY(-50%) scaleX(1); }
.cat { animation: run .24s ease-in-out infinite alternate; transform-origin: 50% 85%; filter: drop-shadow(0 12px 18px rgba(0, 0, 0, .45)); }
@keyframes run { from { transform: translateY(-6%) rotate(-5deg); } to { transform: translateY(6%) rotate(5deg); } }
@media (prefers-reduced-motion: reduce) { .cat { animation: none; } }
</style>
