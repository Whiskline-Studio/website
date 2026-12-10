<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from "vue";
import { useTranslations } from "../composables/useTranslations";
import type { WallpaperItem } from "../composables/useWallpaperGallery";

const props = defineProps<{ item: WallpaperItem | null }>();
const emit = defineEmits<{ close: [] }>();

const { t } = useTranslations();
const panel = ref<HTMLElement | null>(null);
const closeBtn = ref<HTMLButtonElement | null>(null);

// Overlay comum (não <dialog>.showModal): a top layer do navegador ficaria acima do cursor da marca (CustomCursor).
// Por isso o foco, o Esc e a rolagem são tratados aqui.
let opener: HTMLElement | null = null;

const FOCUSABLE = "a[href], button:not([disabled])";

const onKey = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    event.preventDefault();
    emit("close");
    return;
  }
  if (event.key !== "Tab" || !panel.value) return;
  // prende o foco dentro do modal
  const items = Array.from(panel.value.querySelectorAll<HTMLElement>(FOCUSABLE));
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  if (event.shiftKey && (active === first || !panel.value.contains(active))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (active === last || !panel.value.contains(active))) {
    event.preventDefault();
    first.focus();
  }
};

watch(
  () => props.item,
  async (item, previous) => {
    if (item && !previous) {
      opener = document.activeElement as HTMLElement | null;
      document.documentElement.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
      await nextTick();
      closeBtn.value?.focus();
    } else if (!item && previous) {
      release();
    }
  },
);

function release() {
  document.documentElement.style.overflow = "";
  window.removeEventListener("keydown", onKey);
  opener?.focus();
  opener = null;
}

onBeforeUnmount(() => {
  if (props.item) release();
});
</script>

<template>
  <Teleport to="body">
    <!-- z abaixo do cursor da marca (99999) e acima da navbar -->
    <div
      v-if="item"
      class="fixed inset-0 z-[9000] flex items-center justify-center bg-[rgba(3,8,6,0.85)] p-4"
      @click.self="emit('close')"
    >
      <div
        ref="panel"
        role="dialog"
        aria-modal="true"
        :aria-label="item.title"
        class="flex max-h-[92vh] w-[min(92vw,72rem)] flex-col gap-4 overflow-hidden rounded-2xl border border-white/15 bg-[var(--wl-ink-2)] p-4 text-white md:p-6"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="min-w-0">
            <h2 class="truncate text-xl font-black uppercase italic tracking-tight md:text-2xl">{{ item.title }}</h2>
            <p class="font-mono text-xs text-[var(--wl-mint)]">
              {{ t(`community.vault.format.${item.format}`) }} · {{ item.width }}×{{ item.height }}
              <template v-if="item.projectName"> · {{ item.projectName }}</template>
            </p>
          </div>
          <button
            ref="closeBtn"
            type="button"
            class="shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs font-black uppercase tracking-widest hover:border-[var(--wl-mint)] hover:text-[var(--wl-mint)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
            :aria-label="t('community.vault.close')"
            @click="emit('close')"
          >
            ✕
          </button>
        </div>

        <div class="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-black/40">
          <img
            v-img-skeleton
            :src="item.previewUrl"
            :alt="t('community.vault.alt', { title: item.title, format: t(`community.vault.format.${item.format}`) })"
            :width="item.width"
            :height="item.height"
            decoding="async"
            class="max-h-[62vh] w-auto max-w-full object-contain"
          />
        </div>

        <a
          :href="item.fileUrl"
          :download="item.fileName"
          class="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[var(--wl-mint)] px-6 py-3 text-xs font-black uppercase italic tracking-widest text-[var(--wl-ink)] transition-colors hover:bg-[var(--wl-mint-light)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wl-mint)]"
        >
          {{ t("community.vault.download") }} <span aria-hidden="true">↓</span>
        </a>
      </div>
    </div>
  </Teleport>
</template>
