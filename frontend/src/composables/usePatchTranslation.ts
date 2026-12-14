import { ref } from "vue";
import type { LogLocale } from "../data/community";
import { CHANGE_KINDS } from "../data/studioPatchNotes";
import type { PatchDraft } from "./useStudioPatchNotes";

// Tradução PT -> EN/ES pela Translator API do Chrome: roda no próprio navegador, sem chave nem backend.
// A API é recente e só existe em alguns navegadores, então tudo aqui é opcional (`supported`).
// A tradução automática nunca sobrescreve texto digitado: só preenche campos vazios, para revisão.

type TranslatorOptions = { sourceLanguage: string; targetLanguage: string };
type TranslatorInstance = { translate(text: string): Promise<string>; destroy?(): void };
type TranslatorStatic = {
  availability(options: TranslatorOptions): Promise<string>;
  create(options: TranslatorOptions): Promise<TranslatorInstance>;
};

const getTranslator = () => (globalThis as { Translator?: TranslatorStatic }).Translator;

export type TranslationError = "unavailable" | "failed";

export function usePatchTranslation(draft: PatchDraft) {
  const supported = Boolean(getTranslator());
  const busy = ref(false);
  const error = ref<TranslationError | null>(null);

  /** Preenche os campos vazios de `target` com a tradução do português. */
  async function fillFromPt(target: Exclude<LogLocale, "pt">): Promise<void> {
    const api = getTranslator();
    if (!api || busy.value) return;
    busy.value = true;
    error.value = null;
    let translator: TranslatorInstance | null = null;
    try {
      const options = { sourceLanguage: "pt", targetLanguage: target };
      if ((await api.availability(options)) === "unavailable") {
        error.value = "unavailable";
        return;
      }
      translator = await api.create(options); // pode baixar o modelo na primeira vez
      const from = draft.langs.pt;
      const to = draft.langs[target];

      if (!to.title.trim() && from.title.trim()) to.title = await translator.translate(from.title.trim());
      if (!to.summary.trim() && from.summary.trim()) to.summary = await translator.translate(from.summary.trim());
      for (const kind of CHANGE_KINDS) {
        if (to[kind].trim() || !from[kind].trim()) continue;
        // uma chamada por linha: mantém "um item por linha" no resultado
        const lines = from[kind].split("\n").filter((l) => l.trim());
        const out: string[] = [];
        for (const line of lines) out.push(await translator.translate(line));
        to[kind] = out.join("\n");
      }
    } catch {
      error.value = "failed";
    } finally {
      translator?.destroy?.();
      busy.value = false;
    }
  }

  return { supported, busy, error, fillFromPt };
}
