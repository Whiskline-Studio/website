<script setup lang="ts">
import { computed, ref } from "vue";
import { useTranslations } from "../composables/useTranslations";
import { localizedText } from "../composables/useGuide";
import { itemKey, type useChecklistProgress } from "../composables/useChecklistProgress";
import type { Checklist } from "../data/community";

const props = defineProps<{ guideId: string; checklists: Checklist[]; progress: ReturnType<typeof useChecklistProgress> }>();
const { t, currentLocale } = useTranslations();

const total = computed(() => props.checklists.reduce((sum, list) => sum + list.items.length, 0));
const done = computed(() => props.checklists.reduce((sum, list) => sum + props.progress.doneIn(props.guideId, list), 0));
const percent = (d: number, n: number) => (n ? Math.round((d / n) * 100) : 0);

// "limpar progresso" pede confirmação inline (sem window.confirm, que trava a página)
const confirming = ref(false);
const clearAll = () => {
  props.progress.clear(props.guideId);
  confirming.value = false;
};
</script>

<template>
  <div class="space-y-6">
    <p v-if="!progress.storageOk.value" role="alert" class="rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
      {{ t("community.archives.storageWarning") }}
    </p>

    <div class="rounded-2xl border border-white/10 bg-white/[0.06] p-6 md:p-8">
      <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p class="font-mono text-xs text-white/80">
          <span class="font-black text-[var(--wl-mint-light)]">{{ t("community.archives.progressTotal") }}</span>
          · {{ t("community.archives.progressCount", { done, total }) }}
        </p>
        <div v-if="!confirming">
          <button
            type="button"
            :disabled="done === 0"
            class="rounded-full border border-white/20 px-4 py-1.5 text-xs font-bold text-white/80 transition-colors hover:border-white/50 hover:text-white disabled:opacity-40 disabled:hover:border-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
            @click="confirming = true"
          >
            {{ t("community.archives.clearProgress") }}
          </button>
        </div>
        <div v-else class="flex items-center gap-2" role="group" :aria-label="t('community.archives.clearConfirm')">
          <span class="text-xs text-white/80">{{ t("community.archives.clearConfirm") }}</span>
          <button type="button" class="rounded-full bg-red-400 px-4 py-1.5 text-xs font-bold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" @click="clearAll">
            {{ t("community.archives.clearYes") }}
          </button>
          <button type="button" class="rounded-full border border-white/20 px-4 py-1.5 text-xs font-bold text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]" @click="confirming = false">
            {{ t("community.archives.clearNo") }}
          </button>
        </div>
      </div>
      <div class="h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" :aria-label="t('community.archives.progressTotal')" aria-valuemin="0" :aria-valuemax="total" :aria-valuenow="done">
        <div class="h-full rounded-full bg-[var(--wl-mint)] transition-[width] duration-300 motion-reduce:transition-none" :style="{ width: `${percent(done, total)}%` }"></div>
      </div>
    </div>

    <section v-for="list in checklists" :key="list.id" :aria-labelledby="`chk-${list.id}`" class="rounded-2xl border border-white/10 bg-white/[0.06] p-6 md:p-8">
      <div class="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 :id="`chk-${list.id}`" class="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">
          {{ localizedText(list.title, currentLocale) }}
        </h2>
        <span class="font-mono text-[11px] text-white/60">{{ t("community.archives.progressCount", { done: progress.doneIn(guideId, list), total: list.items.length }) }}</span>
      </div>
      <div
        class="mb-5 h-1.5 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        :aria-labelledby="`chk-${list.id}`"
        aria-valuemin="0"
        :aria-valuemax="list.items.length"
        :aria-valuenow="progress.doneIn(guideId, list)"
      >
        <div class="h-full rounded-full bg-[var(--wl-mint)] transition-[width] duration-300 motion-reduce:transition-none" :style="{ width: `${percent(progress.doneIn(guideId, list), list.items.length)}%` }"></div>
      </div>

      <ul class="space-y-3">
        <li v-for="item in list.items" :key="item.id">
          <label class="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              class="peer mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--wl-mint)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wl-mint)]"
              :checked="progress.isChecked(itemKey(guideId, list.id, item.id))"
              @change="progress.toggle(itemKey(guideId, list.id, item.id))"
            />
            <span class="min-w-0 peer-checked:opacity-60">
              <span class="block text-white peer-checked:line-through">{{ localizedText(item.label, currentLocale) }}</span>
              <span v-if="item.hint" class="mt-0.5 block text-sm text-gray-400">{{ localizedText(item.hint, currentLocale) }}</span>
            </span>
          </label>
        </li>
      </ul>
    </section>
  </div>
</template>
