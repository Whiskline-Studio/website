<script setup lang="ts">
import { ref } from "vue";
import { useTranslations } from "../composables/useTranslations";
import { PIN_MAX, PIN_MIN, useStudioAuth } from "../composables/useStudioAuth";

const { t } = useTranslations();
const auth = useStudioAuth();

const current = ref("");
const next = ref("");
const confirm = ref("");
const message = ref<{ ok: boolean; text: string } | null>(null);
const busy = ref(false);

const digits = (target: typeof current) => (event: Event) => {
  target.value = (event.target as HTMLInputElement).value.replace(/\D/g, "").slice(0, PIN_MAX);
};

async function submit() {
  message.value = null;
  if (!auth.isValidPin(next.value)) message.value = { ok: false, text: t("community.studio.errInvalid", { min: PIN_MIN, max: PIN_MAX }) };
  else if (next.value !== confirm.value) message.value = { ok: false, text: t("community.studio.errMismatch") };
  else {
    busy.value = true;
    try {
      const done = await auth.changePin(current.value, next.value);
      message.value = done ? { ok: true, text: t("community.studio.changeDone") } : { ok: false, text: t("community.studio.errCurrent") };
      if (done) current.value = next.value = confirm.value = "";
    } catch {
      message.value = { ok: false, text: t("community.studio.errUnsupported") };
    } finally {
      busy.value = false;
    }
  }
}

const input =
  "w-full rounded-xl border border-white/15 bg-black/30 px-4 py-2 font-mono tracking-[0.3em] text-white focus:border-[var(--wl-mint)] focus:outline-none";
const fields = [
  { id: "studio-cur", model: current, label: "community.studio.currentLabel" },
  { id: "studio-new", model: next, label: "community.studio.newLabel" },
  { id: "studio-new2", model: confirm, label: "community.studio.confirmLabel" },
] as const;
</script>

<template>
  <form class="rounded-2xl border border-white/10 bg-white/[0.04] p-6" novalidate @submit.prevent="submit">
    <h3 class="mb-4 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[var(--wl-mint)]">{{ t("community.studio.changeTitle") }}</h3>
    <div class="grid gap-4 sm:grid-cols-3">
      <div v-for="field in fields" :key="field.id">
        <label class="mb-1 block text-xs text-gray-400" :for="field.id">{{ t(field.label) }}</label>
        <input :id="field.id" :value="field.model.value" type="password" inputmode="numeric" autocomplete="off" :class="input" @input="digits(field.model)($event)" />
      </div>
    </div>
    <div class="mt-4 flex flex-wrap items-center gap-4">
      <button type="submit" :disabled="busy" class="rounded-xl border border-white/15 px-5 py-2 text-xs font-black uppercase italic tracking-widest transition-colors hover:border-[var(--wl-mint)]/60 hover:text-[var(--wl-mint)] disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]">
        {{ t("community.studio.changeSubmit") }}
      </button>
      <p v-if="message" role="status" class="text-sm" :class="message.ok ? 'text-[var(--wl-mint)]' : 'text-amber-300'">{{ message.text }}</p>
    </div>
  </form>
</template>
