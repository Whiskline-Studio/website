import type { LogLocale } from "./community";

/** Idiomas do gerador, na ordem das abas (pt é obrigatório no manifest e serve de fallback). */
export const STUDIO_LOCALES: LogLocale[] = ["pt", "en", "es"];

/** Categorias do changelog, na ordem em que aparecem no texto gerado. */
export const CHANGE_KINDS = ["added", "improved", "fixed"] as const;
export type ChangeKind = (typeof CHANGE_KINDS)[number];

// Rótulos que entram no TEXTO GERADO ("Novo · ..."), por isso ficam por idioma de destino
// e não nos locales da interface (que seguem só o idioma ativo do site).
export const CHANGE_LABELS: Record<ChangeKind, Record<LogLocale, string>> = {
  added: { pt: "Novo", en: "New", es: "Nuevo" },
  improved: { pt: "Melhorado", en: "Improved", es: "Mejorado" },
  fixed: { pt: "Corrigido", en: "Fixed", es: "Corregido" },
};
