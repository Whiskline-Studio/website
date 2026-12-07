import { computed, ref } from "vue";
import { clarityEnabled, initClarity } from "./useClarity";

type ConsentChoice = "granted" | "denied";

const STORAGE_KEY = "analytics-consent";

const choice = ref<ConsentChoice | null>(
  localStorage.getItem(STORAGE_KEY) as ConsentChoice | null
);

// Só pergunta se há analytics configurado e o usuário ainda não decidiu.
const needsConsent = computed(() => clarityEnabled && choice.value === null);

function setConsent(value: ConsentChoice) {
  choice.value = value;
  localStorage.setItem(STORAGE_KEY, value);
  if (value === "granted") initClarity();
}

// Chamado no boot: respeita uma escolha anterior.
export function initConsent() {
  if (choice.value === "granted") initClarity();
}

export function useConsent() {
  return {
    needsConsent,
    accept: () => setConsent("granted"),
    decline: () => setConsent("denied"),
  };
}
