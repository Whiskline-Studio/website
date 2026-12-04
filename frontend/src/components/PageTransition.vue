<script setup lang="ts">
import MascotCat from './MascotCat.vue';
import { transitionPhase, transitionDir } from '../composables/usePageTransition';
</script>

<template>
    <div v-if="transitionPhase !== 'idle'" class="pt" :class="{ back: transitionDir === 'back' }" aria-hidden="true">
        <!-- entrada: faixa menta + painel escuro com o gato; saida: so o painel liso -->
        <div v-if="transitionPhase === 'in'" class="panel edge p-in"></div>
        <div class="panel body" :class="`p-${transitionPhase}`">
            <template v-if="transitionPhase === 'in'">
                <div class="grain"></div>
                <div class="runner in">
                    <MascotCat mood="wide" :look-x="1" :look-y="0" class="cat" />
                </div>
            </template>
        </div>
    </div>
</template>

<style scoped>
.pt { position: fixed; inset: 0; z-index: 9500; pointer-events: all; overflow: hidden; contain: strict; }
.pt.back { transform: scaleX(-1); }

/* paineis mais largos que a tela, com pontas arredondadas, para nao aparecerem cantos */
.panel {
    position: absolute; top: -2vh; bottom: -2vh; left: 0; width: 135vw;
    border-radius: 50vh; will-change: transform; backface-visibility: hidden; transform: translate3d(-135vw, 0, 0);
}
.edge { background: linear-gradient(90deg, #36a880, #6ae5bb); }
.body { background: #07110d; overflow: hidden; }
.grain {
    position: absolute; inset: 0;
    background: radial-gradient(60% 80% at 70% 50%, rgba(67, 203, 156, .16), transparent 70%);
}

.p-in.edge { animation: in .55s cubic-bezier(.7, 0, .25, 1) forwards; }
.p-in.body { animation: in .55s cubic-bezier(.7, 0, .25, 1) .07s forwards; }
.p-out.body { animation: out 1s cubic-bezier(.45, 0, .15, 1) forwards; }
/* fim: cobre (direita em 112vw); inicio: fora (esquerda) */
@keyframes in { from { transform: translate3d(-135vw, 0, 0); } to { transform: translate3d(-23vw, 0, 0); } }
@keyframes out { from { transform: translate3d(-23vw, 0, 0); } to { transform: translate3d(135vw, 0, 0); } }

.runner { position: absolute; top: 50%; width: clamp(120px, 20vw, 210px); }
.runner.in { right: 7vw; transform: translateY(-50%); }
.runner.out { left: 7vw; transform: translateY(-50%) scaleX(1); }
.cat { animation: run .24s ease-in-out infinite alternate; transform-origin: 50% 85%; filter: drop-shadow(0 12px 18px rgba(0, 0, 0, .45)); }
@keyframes run { from { transform: translateY(-6%) rotate(-5deg); } to { transform: translateY(6%) rotate(5deg); } }
@media (prefers-reduced-motion: reduce) { .cat { animation: none; } }
</style>
