<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watchEffect } from "vue";
import { useTranslations } from "../composables/useTranslations";
import { PIN_MAX, PIN_MIN, useStudioAuth } from "../composables/useStudioAuth";

const { t } = useTranslations();
const auth = useStudioAuth();

const pin = ref("");
const confirm = ref("");
const error = ref("");
const busy = ref(false);
const confirmingReset = ref(false);

// contagem regressiva do bloqueio (o relógio só roda enquanto há bloqueio)
const now = ref(Date.now());
const secondsLeft = computed(() => Math.max(0, Math.ceil((auth.lockedUntil() - now.value) / 1000)));
const locked = computed(() => secondsLeft.value > 0);
let timer = 0;
watchEffect(() => {
  window.clearInterval(timer);
  if (auth.lockedUntil() > Date.now()) {
    now.value = Date.now();
    timer = window.setInterval(() => (now.value = Date.now()), 1000);
  }
});
onBeforeUnmount(() => window.clearInterval(timer));

const digitsOnly = (event: Event, target: "pin" | "confirm") => {
  const value = (event.target as HTMLInputElement).value.replace(/\D/g, "").slice(0, PIN_MAX);
  (target === "pin" ? pin : confirm).value = value;
};

async function submit() {
  error.value = "";
  if (!auth.isValidPin(pin.value)) {
    error.value = t("community.studio.errInvalid", { min: PIN_MIN, max: PIN_MAX });
    return;
  }
  busy.value = true;
  try {
    if (!auth.configured.value) {
      if (pin.value !== confirm.value) error.value = t("community.studio.errMismatch");
      else await auth.setPin(pin.value);
    } else {
      const result = await auth.unlock(pin.value);
      if (result === "wrong") error.value = t("community.studio.errWrong", { n: auth.attemptsLeft() });
      else if (result === "locked") error.value = "";
    }
  } catch {
    error.value = t("community.studio.errUnsupported");
  } finally {
    busy.value = false;
    pin.value = "";
    confirm.value = "";
  }
}

const reset = () => {
  auth.resetPin();
  confirmingReset.value = false;
  error.value = "";
};

const input =
  "w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 font-mono text-lg tracking-[0.4em] text-white placeholder:text-white/30 focus:border-[var(--wl-mint)] focus:outline-none";
</script>

<template>
  <form class="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/[0.06] p-6 md:p-8" novalidate @submit.prevent="submit">
    <h2 class="mb-2 text-2xl font-black uppercase italic tracking-tight">
      {{ auth.configured.value ? t("community.studio.unlockTitle") : t("community.studio.setupTitle") }}
    </h2>
    <p v-if="!auth.configured.value" class="mb-6 text-sm leading-relaxed text-gray-300">
      {{ t("community.studio.setupHint", { min: PIN_MIN, max: PIN_MAX }) }}
    </p>

    <label class="mb-2 block font-mono text-[11px] uppercase tracking-widest text-[var(--wl-mint)]" for="studio-pin">
      {{ t("community.studio.pinLabel") }}
    </label>
    <input id="studio-pin" :value="pin" type="password" inputmode="numeric" autocomplete="off" :disabled="busy || locked" :class="input" @input="digitsOnly($event, 'pin')" />

    <template v-if="!auth.configured.value">
      <label class="mb-2 mt-4 block font-mono text-[11px] uppercase tracking-widest text-[var(--wl-mint)]" for="studio-pin-confirm">
        {{ t("community.studio.confirmLabel") }}
      </label>
      <input id="studio-pin-confirm" :value="confirm" type="password" inputmode="numeric" autocomplete="off" :disabled="busy" :class="input" @input="digitsOnly($event, 'confirm')" />
    </template>

    <p v-if="locked" role="alert" class="mt-4 text-sm text-amber-300">{{ t("community.studio.errLocked", { s: secondsLeft }) }}</p>
    <p v-else-if="error" role="alert" class="mt-4 text-sm text-amber-300">{{ error }}</p>

    <button
      type="submit"
      :disabled="busy || locked"
      class="mt-6 w-full rounded-xl bg-[var(--wl-mint)] px-6 py-3 text-xs font-black uppercase italic tracking-widest text-[var(--wl-ink)] transition-colors hover:bg-[var(--wl-mint-light)] disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wl-mint)]"
    >
      {{ auth.configured.value ? t("community.studio.unlockSubmit") : t("community.studio.setupSubmit") }}
    </button>

    <div v-if="auth.configured.value" class="mt-6 border-t border-white/10 pt-4 text-xs text-gray-400">
      <button v-if="!confirmingReset" type="button" class="underline underline-offset-4 hover:text-white" @click="confirmingReset = true">
        {{ t("community.studio.forgot") }}
      </button>
      <div v-else role="group" :aria-label="t('community.studio.forgot')">
        <p class="mb-3 leading-relaxed">{{ t("community.studio.forgotWarning") }}</p>
        <div class="flex gap-3">
          <button type="button" class="rounded-lg border border-amber-300/50 px-3 py-1.5 font-bold text-amber-300 hover:bg-amber-300/10" @click="reset">
            {{ t("community.studio.forgotConfirm") }}
          </button>
          <button type="button" class="rounded-lg border border-white/15 px-3 py-1.5 hover:text-white" @click="confirmingReset = false">
            {{ t("community.studio.cancel") }}
          </button>
        </div>
      </div>
    </div>
  </form>
</template>
