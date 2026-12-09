<script setup lang="ts">
// Caixa de estado (vazio, erro, não encontrado) das páginas do Community.
defineProps<{ message: string; tone?: "error" | "empty"; actionLabel?: string }>();
defineEmits<{ action: [] }>();
</script>

<template>
  <div
    :role="tone === 'error' ? 'alert' : 'status'"
    class="rounded-2xl border px-8 py-12 text-center"
    :class="tone === 'error' ? 'border-white/15 bg-white/[0.03]' : 'border-dashed border-white/15 bg-white/[0.02]'"
  >
    <p class="text-gray-300" :class="{ 'mb-6': actionLabel }">{{ message }}</p>
    <slot />
    <button
      v-if="actionLabel"
      type="button"
      class="px-5 py-2 rounded-xl border border-white/15 text-xs font-black uppercase italic tracking-widest hover:border-[#43cb9c]/50 hover:text-[#43cb9c] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#43cb9c]"
      @click="$emit('action')"
    >
      {{ actionLabel }}
    </button>
  </div>
</template>
