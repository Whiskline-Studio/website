<script setup lang="ts">
import { computed } from 'vue';

export type MascotMood = 'wink' | 'wide' | 'sleep' | 'lost';

const props = withDefaults(defineProps<{
    mood?: MascotMood;
    lookX?: number;   // -1..1
    lookY?: number;   // -1..1
    burst?: number;   // muda => solta estrelinhas
}>(), { mood: 'wink', lookX: 0, lookY: 0, burst: 0 });

const pupil = computed(() => {
    const k = props.mood === 'lost' ? 0 : 1;
    return `translate(${props.lookX * 16 * k}px, ${props.lookY * 12 * k}px)`;
});
const headT = computed(() => `translate(${props.lookX * 8}px, ${props.lookY * 5}px) rotate(${props.lookX * 4}deg)`);
const wide = computed(() => props.mood === 'wide' || props.mood === 'lost');
const sleeping = computed(() => props.mood === 'sleep');
const stars = [
    { dx: -150, dy: -140 }, { dx: 10, dy: -190 }, { dx: 160, dy: -130 },
    { dx: -190, dy: 10 }, { dx: 190, dy: 20 }, { dx: 90, dy: -90 },
];
</script>

<template>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="10 225 750 750" class="mc" :class="`mc-${mood}`" aria-hidden="true">
        <defs>
            <linearGradient id="mc-g" gradientUnits="userSpaceOnUse" x1="227" y1="790" x2="420" y2="262"><stop offset="0" stop-color="#6AE5BB"/><stop offset="1" stop-color="#36B58A"/></linearGradient>
            <linearGradient id="mc-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2FA57F"/><stop offset="1" stop-color="#4CCFA2"/></linearGradient>
            <filter id="mc-s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity=".35"/></filter>
            <clipPath id="mc-c"><path id="mc-h" d="M330 392C288 346 222 300 176 282Q138 268 116 304C98 348 94 424 108 496C96 540 90 600 110 660C135 740 230 790 370 790C510 790 605 740 630 660C645 610 640 560 620 518C632 462 646 396 628 344Q612 298 572 302L558 306L565 338L536 322C510 334 470 365 430 398Q380 394 330 392Z"/></clipPath>
            <mask id="mc-m" maskUnits="userSpaceOnUse" x="-80" y="90" width="900" height="860"><rect x="-80" y="90" width="900" height="860" fill="#000"/><use href="#mc-h" fill="#fff" stroke="#fff" stroke-width="136" stroke-linejoin="round"/><use href="#mc-h" fill="#000" stroke="#000" stroke-width="56" stroke-linejoin="round"/></mask>
            <clipPath id="mc-k"><path d="M370 560L104 752V960H636V752Z"/></clipPath>
            <filter id="mc-r" filterUnits="userSpaceOnUse" x="-80" y="90" width="900" height="860"><feGaussianBlur stdDeviation="7"/><feComponentTransfer><feFuncA type="linear" slope="14" intercept="-6.5"/></feComponentTransfer></filter>
        </defs>
        <g class="breath"><g class="headg" :style="{ transform: headT }">
        <g transform="rotate(8 370 560)">
            <use href="#mc-h" filter="url(#mc-s)" fill="url(#mc-g)"/>
            <g filter="url(#mc-r)"><g clip-path="url(#mc-k)"><rect x="-80" y="90" width="900" height="860" fill="#43CB9C" mask="url(#mc-m)"/></g></g>
            <g fill="#C9F5E4" opacity=".85"><path d="M146 456C136 410 134 365 150 330Q160 316 172 326C195 345 215 370 222 392C190 410 165 432 146 456Z"/><path d="M532 410C550 388 575 366 596 364Q608 366 606 385C606 420 600 450 596 475C575 458 552 435 532 410Z"/></g>

            <!-- olho esquerdo -->
            <g v-if="!sleeping" class="eye">
                <ellipse cx="235" cy="598" rx="92" ry="108" fill="#fff"/>
                <g class="pupil" :style="{ transform: pupil }" :class="{ scan: mood === 'lost' }"><ellipse cx="267" cy="602" :rx="wide ? 46 : 41" :ry="wide ? 70 : 64" fill="url(#mc-p)"/></g>
            </g>
            <path v-else d="M143 598Q235 676 327 598Q235 636 143 598Z" fill="#1A4D3B" stroke="#1A4D3B" stroke-width="10" stroke-linejoin="round"/>

            <!-- olho direito: piscadinha / arregalado / dormindo -->
            <g v-if="wide" class="eye eye2">
                <ellipse cx="497" cy="598" rx="92" ry="108" fill="#fff"/>
                <g class="pupil" :class="{ scan: mood === 'lost' }" :style="{ transform: pupil }"><ellipse cx="529" cy="602" rx="46" ry="70" fill="url(#mc-p)"/></g>
            </g>
            <path v-else-if="sleeping" d="M408 598Q497 676 586 598Q497 636 408 598Z" fill="#1A4D3B" stroke="#1A4D3B" stroke-width="10" stroke-linejoin="round"/>
            <path v-else d="M408 618Q497 516 586 618Q497 570 408 618Z" fill="#1A4D3B" stroke="#1A4D3B" stroke-width="10" stroke-linejoin="round"/>

            <g stroke="#2FA57F" stroke-width="15" stroke-linecap="round" opacity=".85" fill="none"><path d="M380 414V466M338 424L326 458M422 424L434 458"/></g>
            <g stroke="#43CB9C" stroke-width="24" stroke-linecap="round" fill="none"><path class="wl" d="M62 664L82 656M64 722L96 694"/><path class="wr" d="M656 658L676 666M644 694L672 722"/></g>
            <g v-if="!sleeping && !wide" fill="#fff"><g class="sp sp1"><path transform="translate(556 520) scale(.78) translate(-668 -256)" d="M668 214Q672 252 708 256Q672 260 668 298Q664 260 628 256Q664 252 668 214Z"/></g><g class="sp sp2"><path transform="translate(614 566) scale(.38) translate(-668 -256)" d="M668 214Q672 252 708 256Q672 260 668 298Q664 260 628 256Q664 252 668 214Z"/></g></g>
        </g>

        <g class="tag"><circle cx="329" cy="855" r="17" fill="none" stroke="#43CB9C" stroke-width="8"/><circle cx="329" cy="907" r="40" fill="#43CB9C"/><image href="@/assets/brand/w-script.png" x="300" y="886" width="58" height="43.9"/></g>
        </g></g>

        <!-- ponto de interrogação (perdido) / zzz (dormindo) -->
        <text v-if="mood === 'lost'" class="q" x="610" y="300" font-size="150" font-weight="900" fill="#43CB9C" font-family="Montserrat, Arial, sans-serif">?</text>
        <g v-if="sleeping" class="zzz" fill="#43CB9C" font-family="Montserrat, Arial, sans-serif" font-weight="800">
            <text x="600" y="330" font-size="90">z</text><text x="650" y="260" font-size="64">z</text><text x="690" y="205" font-size="44">z</text>
        </g>

        <!-- explosão de estrelinhas -->
        <g v-if="burst > 0" :key="burst" fill="#fff">
            <path v-for="(s, i) in stars" :key="i" class="bst" :style="{ '--dx': s.dx + 'px', '--dy': s.dy + 'px', animationDelay: i * 40 + 'ms' }"
                transform="translate(370 560)" d="M0 -34Q4 -4 34 0Q4 4 0 34Q-4 4 -34 0Q-4 -4 0 -34Z"/>
        </g>
    </svg>
</template>

<style scoped>
.mc { display: block; overflow: visible; }
.pupil { transition: transform .45s cubic-bezier(.34, 1.56, .64, 1); }
.headg { transform-origin: 370px 900px; transition: transform .6s cubic-bezier(.22, 1.2, .36, 1); }
.breath { transform-origin: 370px 900px; animation: breath 3.6s ease-in-out infinite; }
.wl { transform-origin: 110px 690px; animation: wig 4.5s ease-in-out infinite; }
.wr { transform-origin: 620px 690px; animation: wig 4.5s ease-in-out infinite reverse; animation-delay: .4s; }
.pupil.scan { animation: scan 3.2s ease-in-out infinite; transition: none; }
.eye { transform-box: fill-box; transform-origin: center; animation: blink 6s infinite; }
.eye2 { animation-delay: .05s; }
.tag { transform-origin: 329px 842px; animation: swing 2.6s ease-in-out infinite; }
.sp { transform-box: fill-box; transform-origin: center; animation: twinkle 2s ease-in-out infinite; }
.sp2 { animation-delay: .7s; }
.q { animation: pop 1.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.zzz text { animation: zz 2.4s ease-in-out infinite; }
.zzz text:nth-child(2) { animation-delay: .5s; }
.zzz text:nth-child(3) { animation-delay: 1s; }
.bst { transform-box: fill-box; transform-origin: center; opacity: 0; animation: burst .95s ease-out forwards; }

@keyframes blink { 0%, 90%, 94%, 100% { transform: scaleY(1); } 92%, 96% { transform: scaleY(.08); } 93% { transform: scaleY(1); } }
@keyframes breath { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.012, 1.02); } }
@keyframes wig { 0%, 70%, 100% { transform: rotate(0); } 80% { transform: rotate(-5deg); } 90% { transform: rotate(3deg); } }
@keyframes swing { 0%, 100% { transform: rotate(7deg); } 50% { transform: rotate(-7deg); } }
@keyframes twinkle { 0%, 100% { opacity: .3; transform: scale(.7) rotate(0); } 50% { opacity: 1; transform: scale(1.15) rotate(25deg); } }
@keyframes scan { 0%, 100% { transform: translate(-22px, 2px); } 50% { transform: translate(22px, 2px); } }
@keyframes pop { 0%, 100% { transform: scale(1) rotate(-6deg); } 50% { transform: scale(1.15) rotate(6deg); } }
@keyframes zz { 0%, 100% { opacity: 0; transform: translateY(10px); } 50% { opacity: 1; transform: translateY(-8px); } }
@keyframes burst { 0% { opacity: 1; transform: translate(0, 0) scale(.3); } 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1.2) rotate(90deg); } }

@media (prefers-reduced-motion: reduce) {
    .eye, .tag, .sp, .q, .zzz text, .pupil.scan, .bst, .breath, .wl, .wr { animation: none; }
    .zzz text { opacity: 1; }
}
</style>
