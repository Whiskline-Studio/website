import { computed, reactive, ref, watch } from "vue";
import { LOG_SUMMARY_MAX, LOG_STATUSES, type DevLog, type LogLocale, type LogStatus, type LogTranslation } from "../data/community";
import { CHANGE_KINDS, CHANGE_LABELS, STUDIO_LOCALES, type ChangeKind } from "../data/studioPatchNotes";
import { classifyLines, suggestSummary } from "./patchNotesParser";
import { usePatchTranslation } from "./usePatchTranslation";

// Gerador de patch notes do Studio. Só monta texto/JSON para copiar: nunca grava em dados públicos.
// Decisão do card #21: sem tradução automática (exigiria backend e chave de API, ver #6); a pessoa
// digita cada idioma na sua aba e a ferramenta faz a formatação.

const STORAGE_KEY = "whiskline:studio:patch-draft";

export type LangDraft = { title: string; summary: string } & Record<ChangeKind, string>;

export type PatchDraft = {
  projectId: string;
  version: string;
  /** Data ISO (AAAA-MM-DD). */
  date: string;
  status: LogStatus;
  langs: Record<LogLocale, LangDraft>;
};

const emptyLang = (): LangDraft => ({ title: "", summary: "", added: "", improved: "", fixed: "" });

/** Data de hoje no fuso local, em ISO (toISOString usaria UTC e podia cair no dia seguinte). */
function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const emptyDraft = (): PatchDraft => ({
  projectId: "",
  version: "",
  date: today(),
  status: "released",
  langs: { pt: emptyLang(), en: emptyLang(), es: emptyLang() },
});

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const str = (v: unknown): string => (typeof v === "string" ? v : "");

/** Lê o rascunho salvo, aceitando só o que tem o formato esperado (JSON corrompido = começa do zero). */
function readStored(): PatchDraft {
  const draft = emptyDraft();
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!isRecord(parsed)) return draft;
    draft.projectId = str(parsed.projectId);
    draft.version = str(parsed.version);
    draft.date = str(parsed.date) || draft.date;
    if ((LOG_STATUSES as string[]).includes(str(parsed.status))) draft.status = parsed.status as LogStatus;
    const langs = isRecord(parsed.langs) ? parsed.langs : {};
    for (const lang of STUDIO_LOCALES) {
      const saved = isRecord(langs[lang]) ? langs[lang] : {};
      for (const key of Object.keys(draft.langs[lang]) as (keyof LangDraft)[]) draft.langs[lang][key] = str(saved[key]);
    }
  } catch {
    // sem localStorage ou JSON inválido: segue com o rascunho vazio
  }
  return draft;
}

/** Um item por linha; remove marcadores digitados à mão ("- ", "• ") e linhas vazias. */
const toLines = (text: string): string[] =>
  text
    .split("\n")
    .map((l) => l.replace(/^\s*[-•*]\s+/, "").trim())
    .filter(Boolean);

const hasContent = (l: LangDraft) => Boolean(l.title.trim() || l.summary.trim() || CHANGE_KINDS.some((k) => toLines(l[k]).length));

function toTranslation(lang: LogLocale, l: LangDraft): LogTranslation {
  // mesmo formato do manifest: "Categoria · texto" (agrupado depois por groupChanges)
  const changes = CHANGE_KINDS.flatMap((kind) => toLines(l[kind]).map((line) => `${CHANGE_LABELS[kind][lang]} · ${line}`));
  return { title: l.title.trim(), summary: l.summary.trim(), changes };
}

export function useStudioPatchNotes() {
  const draft = reactive<PatchDraft>(readStored());
  const storageOk = ref(true);

  // cada alteração é gravada na hora, para recarregar a página não perder o que foi digitado
  watch(
    draft,
    () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
        storageOk.value = true;
      } catch {
        storageOk.value = false;
      }
    },
    { deep: true }
  );

  /** Idiomas com algum texto. Os vazios não bloqueiam a geração, só são sinalizados na UI. */
  const filled = computed<Record<LogLocale, boolean>>(() => ({
    pt: hasContent(draft.langs.pt),
    en: hasContent(draft.langs.en),
    es: hasContent(draft.langs.es),
  }));

  const log = computed<DevLog>(() => {
    const out: DevLog = {
      id: [draft.projectId || "projeto", draft.date].join("-"),
      projectId: draft.projectId,
      date: draft.date,
      status: draft.status,
      pt: toTranslation("pt", draft.langs.pt),
    };
    if (draft.version.trim()) out.version = draft.version.trim();
    if (filled.value.en) out.en = toTranslation("en", draft.langs.en);
    if (filled.value.es) out.es = toTranslation("es", draft.langs.es);
    return out;
  });

  const json = computed(() => JSON.stringify(log.value, null, 2));

  /** Changelog em texto puro (lista com marcadores agrupada por categoria), por idioma preenchido. */
  const text = computed(() =>
    STUDIO_LOCALES.filter((lang) => filled.value[lang])
      .map((lang) => {
        const l = draft.langs[lang];
        const head = [l.title.trim(), draft.version.trim() && `v${draft.version.trim()}`, draft.date].filter(Boolean).join(" · ");
        const groups = CHANGE_KINDS.filter((k) => toLines(l[k]).length).map(
          (k) => `${CHANGE_LABELS[k][lang]}\n${toLines(l[k]).map((line) => `- ${line}`).join("\n")}`
        );
        return [`[${lang.toUpperCase()}] ${head}`, l.summary.trim(), ...groups].filter(Boolean).join("\n\n");
      })
      .join("\n\n---\n\n")
  );

  const summaryTooLong = (lang: LogLocale) => draft.langs[lang].summary.trim().length > LOG_SUMMARY_MAX;

  function reset(): void {
    Object.assign(draft, emptyDraft());
  }

  /** Cola um texto bruto: separa por categoria e acrescenta ao que já foi digitado no idioma. */
  function importRaw(lang: LogLocale, raw: string): void {
    const items = classifyLines(raw);
    for (const kind of CHANGE_KINDS) {
      if (!items[kind].length) continue;
      const current = draft.langs[lang][kind].trimEnd();
      draft.langs[lang][kind] = [current, ...items[kind]].filter(Boolean).join("\n");
    }
  }

  /** Substitui o resumo do idioma por uma sugestão montada a partir dos tópicos. */
  function fillSummary(lang: LogLocale): void {
    const l = draft.langs[lang];
    const items = { added: toLines(l.added), improved: toLines(l.improved), fixed: toLines(l.fixed) };
    draft.langs[lang].summary = suggestSummary(items, LOG_SUMMARY_MAX);
  }

  const translation = usePatchTranslation(draft);

  return { draft, log, json, text, filled, storageOk, summaryTooLong, reset, importRaw, fillSummary, translation };
}
