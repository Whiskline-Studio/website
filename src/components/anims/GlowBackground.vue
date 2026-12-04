<template>
    <div class="glow-bg" aria-hidden="true">
        <span class="orb o1"></span>
        <span class="orb o2"></span>
        <span class="orb o3"></span>
    </div>
</template>

<style scoped>
.glow-bg { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.orb { position: absolute; border-radius: 50%; filter: blur(90px); will-change: transform; }
.o1 { width: 42rem; height: 42rem; left: -10rem; top: -8rem; background: rgba(67, 203, 156, .20); animation: drift1 22s ease-in-out infinite alternate; }
.o2 { width: 36rem; height: 36rem; right: -8rem; top: 25%; background: rgba(54, 168, 128, .16); animation: drift2 26s ease-in-out infinite alternate; }
.o3 { width: 30rem; height: 30rem; left: 30%; bottom: -10rem; background: rgba(106, 229, 187, .10); animation: drift1 30s ease-in-out infinite alternate-reverse; }
@keyframes drift1 { to { transform: translate(6rem, 4rem) scale(1.1); } }
@keyframes drift2 { to { transform: translate(-5rem, 5rem) scale(.9); } }
@media (prefers-reduced-motion: reduce) { .orb { animation: none; } }
</style>
