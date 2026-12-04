<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import MascotCat, { type MascotMood } from './MascotCat.vue';
import { useTranslations } from '../composables/useTranslations';
import { mascotBurst, mascotCelebrate } from '../composables/useMascot';

const { t } = useTranslations();
const route = useRoute();

const visible = computed(() => route.name === 'home');

const SECTIONS = ['home', 'sobre', 'portfolio', 'labs', 'contato'] as const;
type Sec = typeof SECTIONS[number];
const section = ref<Sec>('home');
const asleep = ref(false);
const celebrating = ref(false);
const bubble = ref('');
const typed = ref('');
const boing = ref(false);
let typeTimer = 0;
const root = ref<HTMLElement | null>(null);
const look = ref({ x: 0, y: 0 });
const mouse = { x: -1, y: -1 };

const mood = computed<MascotMood>(() => {
    if (asleep.value) return 'sleep';
    if (celebrating.value) return 'wink';
    return section.value === 'portfolio' || section.value === 'labs' ? 'wide' : 'wink';
});

let bubbleTimer = 0;
function say(text: string, ms = 4200) {
    bubble.value = text;
    typed.value = '';
    clearInterval(typeTimer);
    let i = 0;
    typeTimer = window.setInterval(() => {
        typed.value = text.slice(0, ++i);
        if (i >= text.length) clearInterval(typeTimer);
    }, 32);
    clearTimeout(bubbleTimer);
    if (ms) bubbleTimer = window.setTimeout(() => (bubble.value = ''), ms);
}

// seção atual conforme o scroll
function currentSection(): Sec {
    let found: Sec = 'home';
    for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) found = id;
    }
    return found;
}

watch(section, (s) => {
    if (s === 'portfolio') say(t('mascot.projects'));
    else if (s === 'labs') say(t('mascot.labs'));
    else if (s === 'contato') say(t('mascot.contact'), 0);
    else bubble.value = '';
});

// olhar: segue o mouse; na seção de contato aponta para o botão enviar
function updateLook() {
    if (!root.value) return;
    const r = root.value.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height * 0.4;
    let tx = mouse.x, ty = mouse.y;
    const target = section.value === 'contato' && !celebrating.value
        ? document.querySelector('[data-mascot-target]') as HTMLElement | null : null;
    if (target) {
        const b = target.getBoundingClientRect();
        if (b.bottom > 0 && b.top < window.innerHeight) { tx = b.left + b.width / 2; ty = b.top + b.height / 2; }
    }
    if (tx < 0) return;
    const dx = tx - cx, dy = ty - cy, d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 260);
    look.value = { x: (dx / d) * k, y: (dy / d) * k };
}

let raf = 0, sleepTimer = 0;
function wake() {
    asleep.value = false;
    clearTimeout(sleepTimer);
    sleepTimer = window.setTimeout(() => (asleep.value = true), 25000);
}
function onMove(e: MouseEvent) { mouse.x = e.clientX; mouse.y = e.clientY; wake(); schedule(); }
function onScroll() { wake(); schedule(); }
function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; section.value = currentSection(); updateLook(); });
}

function onClick() {
    boing.value = false;
    requestAnimationFrame(() => { boing.value = true; setTimeout(() => (boing.value = false), 600); });
    mascotBurst.value++;
    say(t('mascot.click'), 1800);
}

// formulário enviado => comemora
watch(mascotCelebrate, () => {
    celebrating.value = true;
    say(t('mascot.sent'), 5000);
    setTimeout(() => (celebrating.value = false), 5000);
});

onMounted(() => {
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', wake);
    wake(); schedule();
});
onBeforeUnmount(() => {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('keydown', wake);
    clearTimeout(sleepTimer); clearTimeout(bubbleTimer); clearInterval(typeTimer); cancelAnimationFrame(raf);
});
</script>

<template>
    <transition name="peek">
        <div v-if="visible" ref="root" class="mascot" :class="{ boing }" @click="onClick">
            <transition name="bub">
                <div v-if="bubble" class="bubble"><span class="pr">&gt;</span> {{ typed }}<i class="caret" v-if="typed.length < bubble.length"></i></div>
            </transition>
            <div class="clip">
                <MascotCat :mood="mood" :look-x="look.x" :look-y="look.y" :burst="mascotBurst" />
            </div>

        </div>
    </transition>
</template>

<style scoped>
.mascot {
    --w: 100px;
    position: fixed; left: 16px; bottom: 0; z-index: 900;
    width: var(--w); cursor: pointer; user-select: none;
}
@media (min-width: 768px) { .mascot { --w: 150px; left: 32px; } }
.clip {
    height: calc(var(--w) * .8); overflow: visible; clip-path: inset(-260px -260px 0 -260px);
    transition: height .5s cubic-bezier(.34, 1.4, .64, 1); transform-origin: 50% 100%;
}
.mascot:hover .clip { height: calc(var(--w) * .88); }
.clip :deep(svg) { width: var(--w); height: auto; margin-top: calc(var(--w) * -.12); filter: drop-shadow(0 10px 18px rgba(0, 0, 0, .5)); }
.boing .clip { animation: boing .6s cubic-bezier(.3, 1.6, .5, 1); }
@keyframes boing { 0% { transform: scale(1, 1); } 25% { transform: scale(1.1, .88); } 55% { transform: scale(.95, 1.08); } 100% { transform: scale(1, 1); } }
.bubble {
    position: absolute; left: calc(100% - 6px); bottom: calc(var(--w) * .5); min-width: 6.5rem;
    background: #0d1b15; color: #e8fbf4; border: 1px solid rgba(67, 203, 156, .55); border-radius: 14px;
    font: 600 11px/1.3 ui-monospace, 'JetBrains Mono', Consolas, monospace; letter-spacing: .04em;
    padding: 10px 14px; white-space: nowrap; transform-origin: 0 100%;
    box-shadow: 0 0 26px rgba(67, 203, 156, .22), 0 12px 24px -10px rgba(0, 0, 0, .7);
}
.bubble::before {
    content: ''; position: absolute; left: -7px; bottom: 12px; width: 12px; height: 12px;
    background: #0d1b15; border-left: 1px solid rgba(67, 203, 156, .55); border-bottom: 1px solid rgba(67, 203, 156, .55);
    transform: rotate(45deg);
}
.pr { color: #43cb9c; }
.caret { display: inline-block; width: 6px; height: 11px; margin-left: 2px; background: #43cb9c; vertical-align: -1px; animation: cr .7s steps(1) infinite; }
@keyframes cr { 50% { opacity: 0; } }
.peek-enter-active { transition: transform .8s cubic-bezier(.34, 1.56, .64, 1), opacity .3s; }
.peek-leave-active { transition: transform .4s ease-in, opacity .3s; }
.peek-enter-from, .peek-leave-to { transform: translateY(100%); opacity: 0; }
.bub-enter-active { transition: opacity .2s, transform .45s cubic-bezier(.34, 1.7, .64, 1); }
.bub-leave-active { transition: opacity .2s, transform .2s; }
.bub-enter-from, .bub-leave-to { opacity: 0; transform: scale(.6) translateX(-8px); }
</style>
