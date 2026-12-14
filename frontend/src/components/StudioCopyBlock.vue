<script setup lang="ts">
import { ref } from "vue";
import { useTranslations } from "../composables/useTranslations";

const props = defineProps<{ title: string; content: string }>();

const { t } = useTranslations();
const state = ref<"idle" | "done" | "failed">("idle");

async function copy() {
  try {
    await navigator.clipboard.writeText(props.content);
    state.value = "done";
  } catch {
    state.value = "failed"; // sem permissão/HTTPS: a pessoa ainda pode selecionar o texto abaixo
  }
  setTimeout(() => (state.value = "idle"), 2000);
}
</script>

<template>
  <div class="space-y-2">
    <div class="flex items-center justify-between gap-4">
      <h3 class="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--wl-mint)]">{{ title }}</h3>
      <button
        type="button"
        class="rounded-lg border border-white/15 px-4 py-1.5 text-[11px] font-black uppercase italic tracking-widest transition-colors hover:border-[var(--wl-mint)]/60 hover:text-[var(--wl-mint)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
        @click="copy"
      >
        {{ state === "done" ? t("community.studio.patch.copied") : state === "failed" ? t("community.studio.patch.copyFailed") : t("community.studio.patch.copy") }}
      </button>
    </div>
    <pre class="max-h-72 overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-xs leading-relaxed text-gray-300" tabindex="0">{{ content }}</pre>
  </div>
</template>
