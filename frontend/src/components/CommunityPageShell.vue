<script setup lang="ts">
import { ref } from "vue";
import { useAnimateOnScroll } from "../composables/useAnimateOnScroll";
import GlowBackground from "./anims/GlowBackground.vue";

defineProps<{ backTo: string; backLabel: string }>();

// entrada suave só no cabeçalho e no conteúdo (nada animado por item)
const headerRef = ref<HTMLElement | null>(null);
const bodyRef = ref<HTMLElement | null>(null);
const { isVisible: headerVisible } = useAnimateOnScroll(headerRef);
const { isVisible: bodyVisible } = useAnimateOnScroll(bodyRef);
</script>

<template>
  <div class="relative">
    <GlowBackground class="fixed" style="position:fixed" />
    <div class="relative py-24 px-6 text-white overflow-hidden pt-32">
      <div class="max-w-5xl mx-auto">
        <header ref="headerRef" class="mb-12 reveal" :class="{ shown: headerVisible }">
          <router-link
            :to="backTo"
            class="inline-flex items-center gap-2 mb-10 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[11px] font-black uppercase italic tracking-widest hover:bg-[var(--wl-mint)] hover:text-[var(--wl-ink)] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
          >
            <span aria-hidden="true">←</span>
            {{ backLabel }}
          </router-link>
          <slot name="header" />
        </header>

        <!-- sempre presente: o observer de entrada precisa dele montado, mesmo durante o carregamento -->
        <div ref="bodyRef" class="reveal" :class="{ shown: bodyVisible }">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.shown {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
