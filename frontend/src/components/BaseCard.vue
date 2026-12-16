<script setup lang="ts">
defineProps<{
  moduleId?: string;
}>();
</script>

<template>
  <div class="card-wrapper group h-full">
    <div
      class="relative overflow-hidden bg-white/[0.06] border border-white/10 p-8 md:p-10 rounded-3xl transition-[transform,border-color] duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] group-hover:border-accent/40 group-hover:-translate-y-2 h-full flex flex-col shadow-2xl">

      

      

      <div class="relative z-10 flex-grow flex flex-col justify-center">
        <slot></slot>
      </div>

      <div
        class="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-accent to-[#36a880] transition-[width] duration-[var(--duration-slow)] ease-[var(--ease-smooth-out)] w-0 group-hover:w-full opacity-80 shadow-[0_0_15px_rgb(var(--wl-accent-rgb))]">
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-wrapper {
  perspective: 1000px;
}
</style>