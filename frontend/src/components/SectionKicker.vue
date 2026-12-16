<script setup lang="ts">
// Indicador numerado de seção ("02 / 05"): neutro em idioma, então não depende dos locales.
defineProps<{ index: number; total?: number }>();
const pad = (n: number) => String(n).padStart(2, '0');
</script>

<template>
    <div class="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-accent">
        <span>{{ pad(index) }}<span class="text-accent/40"> / {{ pad(total ?? 5) }}</span></span>
        <div class="h-[1px] w-12 bg-accent/30"></div>
    </div>
</template>
