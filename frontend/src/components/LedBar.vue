<template>
    <div class="led-bar-container">
        <div class="led-bar"></div>
    </div>
</template>

<style>
.led-bar-container {
    display: flex;
    justify-content: center;
}

.led-bar {
    bottom: 0rem;
    width: 100%;
    height: 0.25rem;
    background-color: var(--wl-accent);
    box-shadow: 0 0 10px var(--wl-accent), 0 0 20px var(--wl-accent);
    border-radius: 9999px;
    z-index: 10;
    animation: pulse 2s infinite ease-in-out;
}

@keyframes pulse {
    50% {
        opacity: 0.75;
        box-shadow: 0 0 12px var(--wl-accent), 0 0 24px var(--wl-accent);
    }
}
</style>