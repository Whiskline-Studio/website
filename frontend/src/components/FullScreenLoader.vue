<script setup lang="ts">
import { computed } from "vue";
import { useTranslations } from "../composables/useTranslations";
const { t, currentLocale } = useTranslations();
defineProps<{
    show: boolean;
}>();
const label = computed(() => (currentLocale.value ? t('loader.loading') : 'Loading').replace(/\.+$/, ''));
</script>

<template>
    <transition name="fade">
        <div v-if="show" class="fullscreen-loader" role="status" aria-live="polite">
            <div class="glow"></div>
            <div class="loader-content">
                <div class="cat">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 225 750 750" class="cat-svg" aria-hidden="true">
<defs>
<linearGradient id="wl-g" gradientUnits="userSpaceOnUse" x1="227" y1="790" x2="420" y2="262"><stop offset="0" stop-color="#6AE5BB"/><stop offset="1" stop-color="#36B58A"/></linearGradient>
<linearGradient id="wl-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2FA57F"/><stop offset="1" stop-color="#4CCFA2"/></linearGradient>
<radialGradient id="wl-w" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#43CB9C" stop-opacity=".55"/><stop offset=".55" stop-color="#43CB9C" stop-opacity=".18"/><stop offset="1" stop-color="#43CB9C" stop-opacity="0"/></radialGradient>
<filter id="wl-s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#1A4D3B" flood-opacity=".16"/></filter>
<clipPath id="wl-c"><path id="wl-h" d="M330 392C288 346 222 300 176 282Q138 268 116 304C98 348 94 424 108 496C96 540 90 600 110 660C135 740 230 790 370 790C510 790 605 740 630 660C645 610 640 560 620 518C632 462 646 396 628 344Q612 298 572 302L558 306L565 338L536 322C510 334 470 365 430 398Q380 394 330 392Z"/></clipPath>
<mask id="wl-m" maskUnits="userSpaceOnUse" x="-80" y="90" width="900" height="860"><rect x="-80" y="90" width="900" height="860" fill="#000"/><use href="#wl-h" fill="#fff" stroke="#fff" stroke-width="136" stroke-linejoin="round"/><use href="#wl-h" fill="#000" stroke="#000" stroke-width="56" stroke-linejoin="round"/></mask>
<mask id="wl-m2" maskUnits="userSpaceOnUse" x="-80" y="90" width="900" height="860"><rect x="-80" y="90" width="900" height="860" fill="#000"/><use href="#wl-h" fill="#fff" stroke="#fff" stroke-width="88" stroke-linejoin="round"/><use href="#wl-h" fill="#000" stroke="#000" stroke-width="56" stroke-linejoin="round"/></mask>
<clipPath id="wl-k"><path d="M370 560L104 752V960H636V752Z"/></clipPath>
<filter id="wl-r" filterUnits="userSpaceOnUse" x="-80" y="90" width="900" height="860"><feGaussianBlur stdDeviation="7"/><feComponentTransfer><feFuncA type="linear" slope="14" intercept="-6.5"/></feComponentTransfer></filter>
</defs>
<g transform="rotate(8 370 560)">
<use href="#wl-h" filter="url(#wl-s)" fill="url(#wl-g)"/>
<g filter="url(#wl-r)"><g clip-path="url(#wl-k)"><rect x="-80" y="90" width="900" height="860" fill="#43CB9C" mask="url(#wl-m)"/></g></g>
<g fill="#C9F5E4" opacity=".85"><path d="M146 456C136 410 134 365 150 330Q160 316 172 326C195 345 215 370 222 392C190 410 165 432 146 456Z"/><path d="M532 410C550 388 575 366 596 364Q608 366 606 385C606 420 600 450 596 475C575 458 552 435 532 410Z"/></g>
<g fill="#fff"><ellipse cx="235" cy="598" rx="92" ry="108"/></g>
<g class="pupil"><g fill="url(#wl-p)"><ellipse cx="267" cy="602" rx="41" ry="64"/></g></g>
<path d="M408 618Q497 516 586 618Q497 570 408 618Z" fill="#1A4D3B" stroke="#1A4D3B" stroke-width="10" stroke-linejoin="round"/>
<g stroke="#2FA57F" stroke-width="15" stroke-linecap="round" opacity=".85" fill="none"><path d="M380 414V466M338 424L326 458M422 424L434 458"/></g>
<g stroke="#43CB9C" stroke-width="24" stroke-linecap="round" fill="none"><path d="M62 664L82 656M64 722L96 694M656 658L676 666M644 694L672 722"/></g>
<g fill="#fff"><g class="sp sp1"><path transform="translate(556 520) scale(.78) translate(-668 -256)" d="M668 214Q672 252 708 256Q672 260 668 298Q664 260 628 256Q664 252 668 214Z"/></g><g class="sp sp2"><path transform="translate(614 566) scale(.38) translate(-668 -256)" d="M668 214Q672 252 708 256Q672 260 668 298Q664 260 628 256Q664 252 668 214Z"/></g></g>
</g>
<g class="tag"><circle cx="329" cy="855" r="17" fill="none" stroke="#43CB9C" stroke-width="8"/>
<circle cx="329" cy="907" r="40" fill="#43CB9C"/><image href="@/assets/brand/w-script.png" x="300.0" y="886.0" width="58" height="43.9"/></g>
</svg>
                </div>
                <p class="loading-text">{{ label }}<span class="dots"><i></i><i></i><i></i></span></p>
            </div>
        </div>
    </transition>
</template>

<style scoped>
.fullscreen-loader {
    position: fixed;
    inset: 0;
    background-color: #07110d;
    z-index: 9999;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.glow {
    position: absolute;
    left: 50%;
    top: 50%;
    width: min(90vw, 44rem);
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
    background: radial-gradient(closest-side, rgb(var(--wl-accent-rgb) / 0.30), rgb(var(--wl-accent-rgb) / 0.12) 40%, rgb(var(--wl-accent-rgb) / 0.03) 75%, transparent 100%);
    animation: glow-pulse 3s ease-in-out infinite;
}

.loader-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.cat {
    width: clamp(15rem, 46vw, 24rem);
    animation: bob 3s ease-in-out infinite;
}

.cat-svg {
    width: 100%;
    height: auto;
    display: block;
    overflow: visible;
}

.tag {
    transform-origin: 329px 842px;
    animation: swing 2.4s ease-in-out infinite;
}

.pupil {
    animation: look 4s ease-in-out infinite;
}

.sp {
    transform-box: fill-box;
    transform-origin: center;
    animation: twinkle 1.8s ease-in-out infinite;
}

.sp2 {
    animation-delay: 0.7s;
}

.loading-text {
    margin-top: 1.5rem;
    font-size: 1.125rem;
    letter-spacing: 0.04em;
    color: rgba(232, 251, 244, 0.8);
}

.dots i {
    display: inline-block;
    width: 0.32em;
    height: 0.32em;
    margin-left: 0.28em;
    border-radius: 50%;
    background: var(--wl-accent);
    animation: dot 1.2s ease-in-out infinite;
}

.dots i:nth-child(2) { animation-delay: 0.18s; }
.dots i:nth-child(3) { animation-delay: 0.36s; }

@keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
@keyframes swing { 0%, 100% { transform: rotate(7deg); } 50% { transform: rotate(-7deg); } }
@keyframes look { 0%, 100% { transform: translate(0, 0); } 30% { transform: translate(-14px, 4px); } 65% { transform: translate(8px, -6px); } }
@keyframes twinkle { 0%, 100% { opacity: 0.25; transform: scale(0.7) rotate(0deg); } 50% { opacity: 1; transform: scale(1.15) rotate(25deg); } }
@keyframes glow-pulse { 0%, 100% { opacity: 0.6; transform: translate(-50%, -50%) scale(0.95); } 50% { opacity: 1; transform: translate(-50%, -50%) scale(1.05); } }
@keyframes dot { 0%, 60%, 100% { transform: translateY(0); opacity: 0.4; } 30% { transform: translateY(-0.4em); opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
    .cat, .tag, .pupil, .sp, .glow, .dots i { animation: none; }
}
</style>
