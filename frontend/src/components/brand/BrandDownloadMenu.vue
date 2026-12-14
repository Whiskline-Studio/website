<script setup lang="ts">
import { computed, ref } from "vue";
import { onClickOutside } from "@vueuse/core";
import { useTranslations } from "../../composables/useTranslations";
import { convertAsset, exportFormats, fileNameFor, originalFormat, saveFile, type ExportFormat } from "../../composables/useImageConvert";
import type { BrandAsset } from "../../data/brand";

const props = defineProps<{ asset: BrandAsset }>();
const { t } = useTranslations();

const root = ref<HTMLElement | null>(null);
const toggle = ref<HTMLButtonElement | null>(null);
const open = ref(false);
const status = ref<"idle" | "busy" | "failed">("idle");

const original = computed(() => originalFormat(props.asset));
const formats = computed(() => exportFormats(props.asset));

onClickOutside(root, () => (open.value = false));

function close(refocus = false) {
  open.value = false;
  if (refocus) toggle.value?.focus();
}

async function pick(format: ExportFormat) {
  close(true);
  // o original sai direto do site; os outros são convertidos agora, no navegador
  if (format === original.value) return saveFile(props.asset.src, props.asset.fileName);
  status.value = "busy";
  try {
    saveFile(await convertAsset(props.asset, format), fileNameFor(props.asset, format));
    status.value = "idle";
  } catch {
    status.value = "failed";
  }
}
</script>

<template>
  <div ref="root" class="relative mt-auto" @keydown.esc="close(true)">
    <!-- botão dividido: o clique principal baixa o original, a setinha escolhe outro formato -->
    <div class="flex overflow-hidden rounded-lg border border-white/10 bg-white/5">
      <a
        :href="asset.src"
        :download="asset.fileName"
        class="flex flex-1 items-center justify-between gap-2 px-4 py-2 text-[11px] font-black uppercase italic tracking-widest text-white transition-colors duration-300 hover:bg-[#43cb9c] hover:text-[#07110d] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#43cb9c]"
      >
        <span>{{ t("brand.download") }}</span>
        <span class="font-mono not-italic opacity-70">{{ asset.format }}</span>
      </a>
      <button
        ref="toggle"
        type="button"
        class="border-l border-white/10 px-3 text-white transition-colors duration-300 hover:bg-[#43cb9c] hover:text-[#07110d] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#43cb9c]"
        aria-haspopup="menu"
        :aria-expanded="open"
        :aria-label="t('brand.formatMenu')"
        :disabled="status === 'busy'"
        @click="open = !open"
      >
        <span class="inline-block text-[10px] transition-transform duration-200" :class="open ? 'rotate-180' : ''" aria-hidden="true">▾</span>
      </button>
    </div>

    <!-- abre para cima: o card corta tudo que passa da borda de baixo -->
    <ul v-if="open" role="menu" class="absolute bottom-full right-0 z-20 mb-2 w-full min-w-[11rem] overflow-hidden rounded-xl border border-white/15 bg-[#0d1b15] shadow-2xl">
      <li v-for="format in formats" :key="format" role="none">
        <button
          type="button"
          role="menuitem"
          class="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-xs text-white transition-colors hover:bg-[#43cb9c] hover:text-[#07110d] focus-visible:bg-[#43cb9c] focus-visible:text-[#07110d] focus-visible:outline-none"
          @click="pick(format)"
        >
          <span class="font-mono font-bold uppercase">{{ format }}</span>
          <span v-if="format === original" class="text-[10px] uppercase opacity-60">{{ t("brand.original") }}</span>
          <span v-else-if="format === 'jpg'" class="text-[10px] opacity-60">{{ t("brand.jpgNote") }}</span>
        </button>
      </li>
    </ul>

    <p v-if="status !== 'idle'" role="status" class="mt-2 text-[11px]" :class="status === 'failed' ? 'text-red-300' : 'text-gray-400'">
      {{ status === "busy" ? t("brand.converting") : t("brand.convertFailed") }}
    </p>
  </div>
</template>
