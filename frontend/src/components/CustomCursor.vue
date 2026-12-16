<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

// cursor da marca: ponto menta + anel de vidro que segue suavemente; vira a estrelinha da logo sobre links
const dot = ref<HTMLElement | null>(null);
const ring = ref<HTMLElement | null>(null);
const hover = ref(false);
const text = ref(false);
const down = ref(false);
const visible = ref(false);

let mx = 0, my = 0, rx = 0, ry = 0, raf = 0, hoverRaf = 0;
let lastTarget: EventTarget | null = null;

// so classifica o alvo (closest e caro) uma vez por frame
const classify = () => {
    hoverRaf = 0;
    const el = lastTarget as HTMLElement | null;
    if (!el || !el.closest) return;
    text.value = !!el.closest('input, textarea, [contenteditable="true"]');
    hover.value = !text.value && !!el.closest('a, button, [role="button"], summary, label, select, .cursor-pointer');
};

const onMove = (e: MouseEvent) => {
    mx = e.clientX; my = e.clientY;
    if (!visible.value) { visible.value = true; rx = mx; ry = my; }
    lastTarget = e.target;
    if (!hoverRaf) hoverRaf = requestAnimationFrame(classify);
    if (dot.value) dot.value.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    // acorda o loop do anel se estava dormindo
    if (!raf) raf = requestAnimationFrame(tick);
};

// o anel segue com suavizacao; quando alcanca o ponto o loop dorme (sem custo parado)
const tick = () => {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    if (ring.value) ring.value.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    if (Math.abs(mx - rx) < 0.1 && Math.abs(my - ry) < 0.1) { raf = 0; return; }
    raf = requestAnimationFrame(tick);
};

const onDown = () => (down.value = true);
const onUp = () => (down.value = false);
const onLeave = () => (visible.value = false);

onMounted(() => {
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
});
onUnmounted(() => {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mousedown', onDown);
    window.removeEventListener('mouseup', onUp);
    document.documentElement.removeEventListener('mouseleave', onLeave);
    cancelAnimationFrame(raf);
    cancelAnimationFrame(hoverRaf);
});
</script>

<template>
    <div class="cursor-root hidden lg:block" :class="{ visible, hover, text, down }" aria-hidden="true">
        <div ref="ring" class="pos"><div class="c-ring"></div></div>
        <div ref="dot" class="pos">
            <div class="dot"></div>
            <svg class="star" viewBox="0 0 40 40"><path d="M20 2Q22 17 38 20Q22 23 20 38Q18 23 2 20Q18 17 20 2Z" fill="#fff" /></svg>
        </div>
    </div>
</template>

<style scoped>
.cursor-root { opacity: 0; transition: opacity .25s; pointer-events: none; }
.cursor-root.visible { opacity: 1; }
.cursor-root.text { opacity: 0; }
.pos { position: fixed; top: 0; left: 0; z-index: 99999; pointer-events: none; will-change: transform; }

.dot, .star { position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); transition: transform .25s cubic-bezier(.34, 1.56, .64, 1), opacity .2s; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--wl-accent); box-shadow: 0 0 12px rgb(var(--wl-accent-rgb) / .8); }
.star { width: 22px; height: 22px; opacity: 0; transform: translate(-50%, -50%) scale(.3) rotate(-45deg); filter: drop-shadow(0 0 6px rgb(var(--wl-accent-rgb) / .9)); }

.c-ring {
    position: absolute; left: 0; top: 0; width: 34px; height: 34px; transform: translate(-50%, -50%);
    border-radius: 50%; border: 1.5px solid rgb(var(--wl-accent-rgb) / .55);
    background: rgba(255, 255, 255, .03); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px);
    transition: width .35s cubic-bezier(.34, 1.4, .64, 1), height .35s cubic-bezier(.34, 1.4, .64, 1), background .3s, border-color .3s;
}

.hover .c-ring { width: 56px; height: 56px; background: rgb(var(--wl-accent-rgb) / .16); border-color: rgb(var(--wl-accent-rgb) / .9); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
.hover .dot { transform: translate(-50%, -50%) scale(0); }
.hover .star { opacity: 1; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
.down .c-ring { width: 24px; height: 24px; background: rgb(var(--wl-accent-rgb) / .3); }
.down.hover .c-ring { width: 44px; height: 44px; }

@media (prefers-reduced-motion: reduce) { .c-ring, .dot, .star { transition: none; } }
</style>
