<script setup lang="ts">
import { computed, ref } from "vue";
import { useTranslations } from "../composables/useTranslations";
import { useCommunityManifest } from "../composables/useCommunityManifest";
import { useStudioPatchNotes } from "../composables/useStudioPatchNotes";
import { useProjectStore } from "../stores/projectStore";
import { LOG_STATUSES, LOG_SUMMARY_MAX, type DevLog, type LogLocale } from "../data/community";
import { CHANGE_KINDS, STUDIO_LOCALES } from "../data/studioPatchNotes";
import DevLogCard from "./DevLogCard.vue";
import StudioCopyBlock from "./StudioCopyBlock.vue";
import StudioPatchHelpers from "./StudioPatchHelpers.vue";

const { t } = useTranslations();
const projectStore = useProjectStore();
const { projects } = useCommunityManifest();
const { draft, log, json, text, filled, storageOk, summaryTooLong, reset, importRaw, fillSummary, translation } = useStudioPatchNotes();

const tab = ref<LogLocale>("pt");
const confirmReset = ref(false);

const projectOptions = computed(() => projects.value.map((p) => ({ id: p.id, name: projectStore.getProjectById(p.id)?.pt.title ?? p.id })));

// A prévia usa o próprio DevLogCard do feed. Ele escolhe o idioma pelo site, então a aba ativa
// entra no lugar do `pt` (que é o idioma que o card usa quando falta tradução).
const previewLog = computed<DevLog>(() => ({ ...log.value, pt: log.value[tab.value] ?? log.value.pt }));

const field = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]";
const label = "mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/60";

function onReset() {
  if (!confirmReset.value) {
    confirmReset.value = true;
    return;
  }
  reset();
  confirmReset.value = false;
}
</script>

<template>
  <section class="space-y-8" aria-labelledby="patch-title">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 id="patch-title" class="text-2xl font-black uppercase italic tracking-tight">{{ t("community.studio.tools.patch") }}</h2>
      <p class="text-xs text-white/60">{{ storageOk ? t("community.studio.patch.draftSaved") : t("community.studio.patch.storageFail") }}</p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <label for="patch-project" :class="label">{{ t("community.studio.patch.project") }}</label>
        <select id="patch-project" v-model="draft.projectId" :class="field">
          <option value="" disabled>{{ t("community.studio.patch.projectPlaceholder") }}</option>
          <option v-for="p in projectOptions" :key="p.id" :value="p.id" class="bg-black">{{ p.name }}</option>
        </select>
      </div>
      <div>
        <label for="patch-version" :class="label">{{ t("community.studio.patch.version") }}</label>
        <input id="patch-version" v-model="draft.version" type="text" inputmode="decimal" placeholder="1.2.0" :class="field" />
      </div>
      <div>
        <label for="patch-date" :class="label">{{ t("community.studio.patch.date") }}</label>
        <input id="patch-date" v-model="draft.date" type="date" :class="field" />
      </div>
      <div>
        <label for="patch-status" :class="label">{{ t("community.studio.patch.status") }}</label>
        <select id="patch-status" v-model="draft.status" :class="field">
          <option v-for="s in LOG_STATUSES" :key="s" :value="s" class="bg-black">{{ t(`community.status.${s}`) }}</option>
        </select>
      </div>
    </div>

    <div role="tablist" :aria-label="t('community.studio.patch.languages')" class="flex gap-2">
      <button
        v-for="lang in STUDIO_LOCALES"
        :id="`patch-tab-${lang}`"
        :key="lang"
        type="button"
        role="tab"
        :aria-selected="tab === lang"
        :aria-controls="`patch-panel-${lang}`"
        class="rounded-full border px-4 py-1.5 text-xs font-black uppercase tracking-widest transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
        :class="tab === lang ? 'border-[var(--wl-mint)] text-[var(--wl-mint)]' : 'border-white/15 text-white/60 hover:text-white'"
        @click="tab = lang"
      >
        {{ lang }}<span v-if="!filled[lang]" class="ml-1.5 text-white/40" :title="t('community.studio.patch.empty')">○</span>
      </button>
    </div>

    <div :id="`patch-panel-${tab}`" role="tabpanel" :aria-labelledby="`patch-tab-${tab}`" class="space-y-4">
      <p v-if="!filled[tab]" role="note" class="rounded-lg border border-dashed border-white/15 px-4 py-2 text-xs text-gray-300">
        {{ tab === "pt" ? t("community.studio.patch.missingPt") : t("community.studio.patch.missingLang", { lang: tab.toUpperCase() }) }}
      </p>

      <StudioPatchHelpers
        :tab="tab"
        :can-translate="translation.supported"
        :translating="translation.busy.value"
        :translate-error="translation.error.value"
        @import="importRaw(tab, $event)"
        @summary="fillSummary(tab)"
        @translate="tab !== 'pt' && translation.fillFromPt(tab)"
      />

      <div>
        <label :for="`patch-title-${tab}`" :class="label">{{ t("community.studio.patch.titleLabel") }}</label>
        <input :id="`patch-title-${tab}`" v-model="draft.langs[tab].title" type="text" :class="field" />
      </div>

      <div>
        <label :for="`patch-summary-${tab}`" :class="label">{{ t("community.studio.patch.summary") }}</label>
        <textarea :id="`patch-summary-${tab}`" v-model="draft.langs[tab].summary" rows="2" :class="field" />
        <p class="mt-1 text-right font-mono text-[11px]" :class="summaryTooLong(tab) ? 'text-[var(--wl-cream)]' : 'text-white/50'">
          {{ t("community.studio.patch.counter", { n: draft.langs[tab].summary.trim().length, max: LOG_SUMMARY_MAX }) }}
        </p>
      </div>

      <div v-for="kind in CHANGE_KINDS" :key="kind">
        <label :for="`patch-${kind}-${tab}`" :class="label">{{ t(`community.studio.patch.kind.${kind}`) }}</label>
        <textarea :id="`patch-${kind}-${tab}`" v-model="draft.langs[tab][kind]" rows="3" :placeholder="t('community.studio.patch.linesHint')" :class="field" />
      </div>
    </div>

    <div class="space-y-3">
      <h3 class="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--wl-mint)]">{{ t("community.studio.patch.preview") }}</h3>
      <DevLogCard :log="previewLog" mode="full" />
    </div>

    <StudioCopyBlock :title="t('community.studio.patch.outputText')" :content="text" />
    <StudioCopyBlock :title="t('community.studio.patch.outputJson')" :content="json" />

    <button
      type="button"
      class="rounded-xl border border-white/15 px-5 py-2 text-xs font-black uppercase italic tracking-widest transition-colors hover:border-[var(--wl-cream)]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
      @click="onReset"
      @blur="confirmReset = false"
    >
      {{ confirmReset ? t("community.studio.patch.clearConfirm") : t("community.studio.patch.clear") }}
    </button>
  </section>
</template>
