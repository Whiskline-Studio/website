<script setup lang="ts">
import { ref } from "vue";
import { useTranslations } from "../composables/useTranslations";
import type { LogLocale } from "../data/community";
import type { TranslationError } from "../composables/usePatchTranslation";

defineProps<{ tab: LogLocale; canTranslate: boolean; translating: boolean; translateError: TranslationError | null }>();
const emit = defineEmits<{ import: [raw: string]; summary: []; translate: [] }>();

const { t } = useTranslations();
const raw = ref("");

function onImport() {
  if (!raw.value.trim()) return;
  emit("import", raw.value);
  raw.value = "";
}

const btn =
  "rounded-lg border border-white/15 px-4 py-1.5 text-[11px] font-black uppercase italic tracking-widest transition-colors hover:border-[var(--wl-mint)]/60 hover:text-[var(--wl-mint)] disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]";
</script>

<template>
  <div class="space-y-3 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4">
    <label :for="`patch-raw-${tab}`" class="block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">{{ t("community.studio.patch.pasteLabel") }}</label>
    <textarea
      :id="`patch-raw-${tab}`"
      v-model="raw"
      rows="4"
      :placeholder="t('community.studio.patch.pasteHint')"
      class="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
    />
    <div class="flex flex-wrap items-center gap-3">
      <button type="button" :class="btn" :disabled="!raw.trim()" @click="onImport">{{ t("community.studio.patch.pasteButton") }}</button>
      <button type="button" :class="btn" @click="emit('summary')">{{ t("community.studio.patch.autoSummary") }}</button>
      <button v-if="tab !== 'pt' && canTranslate" type="button" :class="btn" :disabled="translating" @click="emit('translate')">
        {{ translating ? t("community.studio.patch.translating") : t("community.studio.patch.translate") }}
      </button>
    </div>
    <p v-if="tab !== 'pt' && !canTranslate" class="text-xs text-white/50">{{ t("community.studio.patch.translateUnsupported") }}</p>
    <p v-else-if="tab !== 'pt'" class="text-xs text-white/50">{{ t("community.studio.patch.translateNote") }}</p>
    <p v-if="translateError" role="alert" class="text-xs text-[var(--wl-cream)]">{{ t(`community.studio.patch.translate_${translateError}`) }}</p>
  </div>
</template>
