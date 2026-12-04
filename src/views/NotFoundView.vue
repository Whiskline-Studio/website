<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from "vue";
import { useTranslations } from "../composables/useTranslations";
import MascotCat from '../components/MascotCat.vue';
import AuroraBackground from '../components/anims/AuroraBackground.vue';
const { t } = useTranslations();

// ---- mini-jogo: pegue o laser ----
const DURATION = 30;
const playing = ref(false);
const finished = ref(false);
const score = ref(0);
const timeLeft = ref(DURATION);
const best = ref(Number(localStorage.getItem('laser-best') || 0));
const newRecord = ref(false);
const burst = ref(0);
const arena = ref<HTMLElement | null>(null);
const catEl = ref<HTMLElement | null>(null);
const dot = ref({ x: 50, y: 50 });
const look = ref({ x: 0, y: 0 });
let hop = 0, tick = 0;

const catMood = computed(() => (finished.value ? 'wink' : 'lost'));
const hopMs = () => Math.max(420, 950 - score.value * 22);

function moveDot() {
    const el = arena.value; if (!el) return;
    const pad = 28;
    dot.value = { x: pad + Math.random() * (el.clientWidth - pad * 2), y: pad + Math.random() * (el.clientHeight - pad * 2) };
    aim();
    clearTimeout(hop);
    hop = window.setTimeout(moveDot, hopMs());
}
function aim() {
    const a = arena.value, c = catEl.value; if (!a || !c) return;
    const ar = a.getBoundingClientRect(), cr = c.getBoundingClientRect();
    const dx = ar.left + dot.value.x - (cr.left + cr.width / 2);
    const dy = ar.top + dot.value.y - (cr.top + cr.height / 2);
    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 220);
    look.value = { x: (dx / d) * k, y: (dy / d) * k };
}
function start() {
    score.value = 0; timeLeft.value = DURATION; newRecord.value = false;
    finished.value = false; playing.value = true;
    setTimeout(moveDot, 50);
    clearInterval(tick);
    tick = window.setInterval(() => { if (--timeLeft.value <= 0) end(); }, 1000);
}
function end() {
    playing.value = false; finished.value = true;
    clearTimeout(hop); clearInterval(tick);
    if (score.value > best.value) {
        best.value = score.value; newRecord.value = true;
        localStorage.setItem('laser-best', String(best.value)); burst.value++;
    }
    look.value = { x: 0, y: 0 };
}
function hit() {
    if (!playing.value) return;
    score.value++; burst.value++;
    moveDot();
}
onBeforeUnmount(() => { clearTimeout(hop); clearInterval(tick); });
</script>

<template>
    <div class="not-found-container">
        <AuroraBackground/>

        <div class="content-container">
            <div class="w-40 md:w-52 mb-2"><MascotCat :mood="catMood" :burst="playing ? 0 : burst" /></div>
            <div class="flex items-center gap-3 mb-4 opacity-50 font-mono text-[10px] tracking-[0.5em] text-[#43cb9c]">
                <span>ERROR_CODE // 404</span>
                <div class="h-[1px] w-12 bg-[#43cb9c]/30"></div>
            </div>

            <div class="glitch-container">
                <div class="glitch font-black italic tracking-tighter" data-text="404">404</div>
            </div>

            <h1 class="text-4xl md:text-6xl font-black uppercase italic text-white mt-8 mb-4 leading-none tracking-tighter">
                {{ t('notFound.title') }}<span class="text-[#43cb9c]">_</span>
            </h1>
            
            <p class="text-gray-400 max-w-md mb-12 font-light text-lg leading-relaxed">
                <span class="text-[#43cb9c] font-mono mr-2">></span>
                {{ t('notFound.description') }}
            </p>

            <router-link to="/"
                class="group relative rounded-xl inline-flex items-center gap-4 px-12 py-5 bg-white text-black font-black uppercase italic tracking-widest text-xs transition-all duration-300 hover:bg-[#43cb9c] hover:text-white hover:skew-x-[-10deg] shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <span class="relative z-10">{{ t('notFound.buttonBack') }}</span>
                <svg class="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
            </router-link>

            <div class="mt-10 w-full flex flex-col items-center">
                <button v-if="!playing && !finished" type="button" @click="start"
                    class="font-mono text-[11px] uppercase tracking-[0.3em] text-[#43cb9c] border border-[#43cb9c]/40 rounded-xl px-8 py-4 hover:bg-[#43cb9c]/10 transition-colors">
                    <span class="text-red-500">●</span> {{ t('game.play') }}
                </button>

                <div v-if="playing || finished" class="w-[min(92vw,640px)]">
                    <div class="flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-[#43cb9c] mb-3">
                        <span>{{ t('game.score') }}: {{ score }}</span>
                        <span class="text-white/40">{{ t('game.best') }}: {{ best }}</span>
                        <span>{{ timeLeft }}s</span>
                    </div>
                    <div ref="arena" class="arena relative h-[300px] rounded-2xl border border-dashed border-[#43cb9c]/40 bg-[#07110d]/80 overflow-hidden"
                        :class="{ 'cursor-crosshair': playing }">
                        <div ref="catEl" class="absolute bottom-[-18px] left-1/2 -translate-x-1/2 w-24 pointer-events-none"><MascotCat mood="wide" :look-x="look.x" :look-y="look.y" :burst="burst" /></div>
                        <button v-if="playing" type="button" class="dot" :style="{ transform: `translate(${dot.x - 16}px, ${dot.y - 16}px)` }"
                            aria-label="laser" @pointerdown.prevent="hit"></button>
                        <div v-if="finished" class="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
                            <div class="text-3xl font-black italic uppercase text-white">{{ score }} {{ t('game.points') }}</div>
                            <div v-if="newRecord" class="font-mono text-[11px] tracking-[0.3em] text-[#43cb9c] uppercase">{{ t('game.record') }}</div>
                            <button type="button" @click="start"
                                class="mt-2 font-mono text-[11px] uppercase tracking-[0.3em] text-black bg-white rounded-xl px-8 py-3 hover:bg-[#43cb9c] transition-colors">{{ t('game.again') }}</button>
                        </div>
                    </div>
                    <p v-if="playing" class="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">{{ t('game.hint') }}</p>
                </div>
            </div>

            <div class="mt-20 font-mono text-[8px] text-white/10 uppercase tracking-[0.3em] hidden md:block">
                System_Recovery_Protocol: INITIATED // Location_Unknown
            </div>
        </div>
    </div>
</template>

<style scoped>
.not-found-container {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    text-align: center;
    padding: 8rem 2rem 2rem;
    background-color: #050505;
    color: #fff;
    overflow: hidden;
}

.content-container {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.glitch-container {
    position: relative;
    font-size: clamp(8rem, 20vw, 15rem);
    line-height: 0.8;
}

.glitch {
    position: relative;
    color: #fff;
    animation: glitch-animation 3s infinite linear alternate-reverse;
}

/* Customização do Glitch para as cores da marca */
.glitch::before,
.glitch::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: transparent;
    overflow: hidden;
}

.glitch::before {
    left: 4px;
    text-shadow: -3px 0 #43cb9c;
    clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
    animation: glitch-anim-1 2s infinite linear alternate-reverse;
    opacity: 0.8;
}

.glitch::after {
    left: -4px;
    text-shadow: 3px 0 #2d8a6a;
    clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
    animation: glitch-anim-2 3s infinite linear alternate-reverse;
    opacity: 0.8;
}

@keyframes glitch-animation {
    0%, 100% { transform: translate(0); }
    10% { transform: translate(-2px, 2px); }
    20% { transform: translate(2px, -2px); }
    30% { transform: translate(-1px, 0); }
}

@keyframes glitch-anim-1 {
    0%, 100% { clip-path: inset(10% 0 80% 0); }
    20% { clip-path: inset(40% 0 30% 0); }
    40% { clip-path: inset(70% 0 10% 0); }
    60% { clip-path: inset(20% 0 60% 0); }
    80% { clip-path: inset(50% 0 40% 0); }
}

@keyframes glitch-anim-2 {
    0%, 100% { clip-path: inset(80% 0 5% 0); }
    25% { clip-path: inset(10% 0 70% 0); }
    50% { clip-path: inset(60% 0 20% 0); }
    75% { clip-path: inset(30% 0 40% 0); }
}

.dot {
    position: absolute; left: 0; top: 0; width: 32px; height: 32px; border-radius: 50%; border: 0; padding: 0;
    background: radial-gradient(circle, #ff8a8a 0 25%, #ff2d2d 55%, rgba(255, 45, 45, .0) 72%);
    box-shadow: 0 0 22px 6px rgba(255, 45, 45, .6);
    transition: transform .22s cubic-bezier(.3, 1.4, .5, 1); cursor: crosshair; touch-action: manipulation;
}
</style>