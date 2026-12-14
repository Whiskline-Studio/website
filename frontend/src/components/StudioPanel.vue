<script setup lang="ts">
import { useTranslations } from "../composables/useTranslations";
import { useStudioAuth } from "../composables/useStudioAuth";
import StudioChangePin from "./StudioChangePin.vue";
import StudioPatchNotes from "./StudioPatchNotes.vue";

const { t } = useTranslations();
const { logout } = useStudioAuth();

// ferramentas do Studio que entram nos cards seguintes (#22 validações, #23 exportar JSON)
const TOOLS = ["limits", "export"] as const;
</script>

<template>
  <div class="space-y-8">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <p class="rounded-xl border border-dashed border-white/15 px-4 py-2 text-xs leading-relaxed text-gray-300">
        {{ t("community.studio.notice") }}
      </p>
      <button
        type="button"
        class="rounded-xl border border-white/15 px-5 py-2 text-xs font-black uppercase italic tracking-widest transition-colors hover:border-[var(--wl-mint)]/60 hover:text-[var(--wl-mint)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
        @click="logout()"
      >
        {{ t("community.studio.logout") }}
      </button>
    </div>

    <StudioPatchNotes />

    <ul class="grid gap-6 sm:grid-cols-2">
      <li v-for="tool in TOOLS" :key="tool" class="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-6">
        <span class="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">{{ t("community.soon") }}</span>
        <h3 class="font-black uppercase italic tracking-tight">{{ t(`community.studio.tools.${tool}`) }}</h3>
      </li>
    </ul>

    <StudioChangePin />
  </div>
</template>
