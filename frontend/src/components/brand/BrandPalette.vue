<script setup lang="ts">
import { ref } from "vue";
import { useTranslations } from "../../composables/useTranslations";
import { copyText } from "../../composables/useClipboard";
import { brandColors, paletteFiles, toRgb } from "../../data/brand";

const { t } = useTranslations();

// cor copiada no momento (feedback de 1,8 s) e se a cópia falhou
const copied = ref("");
const failed = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

async function copyHex(hex: string) {
  failed.value = !(await copyText(hex));
  copied.value = hex;
  clearTimeout(timer);
  timer = setTimeout(() => (copied.value = ""), 1800);
}

// gera o arquivo no navegador a partir dos mesmos dados da paleta
function downloadPalette(kind: keyof typeof paletteFiles, fileName: string) {
  const url = URL.createObjectURL(new Blob([paletteFiles[kind]()], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

const downloads = [
  { kind: "css", fileName: "whiskline-cores.css", label: ".css" },
  { kind: "txt", fileName: "whiskline-cores.txt", label: ".txt" },
  { kind: "gpl", fileName: "whiskline.gpl", label: ".gpl (GIMP)" },
] as const;
</script>

<template>
  <div>
    <ul class="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
      <li v-for="color in brandColors" :key="color.id">
        <button
          type="button"
          class="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#43cb9c]"
          :aria-label="t('brand.copyHex', { hex: color.hex })"
          @click="copyHex(color.hex)"
        >
          <span class="flex h-24 items-end p-3 text-xs font-bold" :style="{ background: color.hex, color: color.onDark ? '#E8FBF4' : '#07110D' }">
            <span v-if="copied === color.hex" role="status">{{ failed ? t("brand.copyFailed") : t("brand.copied") }}</span>
            <span v-else class="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{{ t("brand.copyHex", { hex: "" }).trim() }}</span>
          </span>
          <span class="flex flex-1 flex-col gap-1 bg-white/[0.04] p-3">
            <span class="text-sm font-black uppercase italic tracking-tight text-white">{{ color.name }}</span>
            <span class="font-mono text-xs text-[#43cb9c]">{{ color.hex }}</span>
            <span class="font-mono text-[10px] text-white/50">rgb({{ toRgb(color.hex).join(", ") }})</span>
            <span class="mt-1 text-xs leading-snug text-gray-400">{{ t(`brand.roles.${color.id}`) }}</span>
          </span>
        </button>
      </li>
    </ul>

    <div class="mt-8 flex flex-wrap items-center gap-3">
      <span class="text-[11px] font-black uppercase italic tracking-widest text-white/60">{{ t("brand.paletteDownload") }}</span>
      <button
        v-for="file in downloads"
        :key="file.kind"
        type="button"
        class="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-white transition-colors duration-300 hover:bg-[#43cb9c] hover:text-[#07110d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#43cb9c]"
        @click="downloadPalette(file.kind, file.fileName)"
      >
        {{ file.label }}
      </button>
    </div>
  </div>
</template>
