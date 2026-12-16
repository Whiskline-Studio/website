import { describe, expect, it } from "vitest";
import en from "../en.json";
import es from "../es.json";
import pt from "../pt.json";

// Achata o JSON em "a.b.c" -> texto (arrays entram como a.b.0, a.b.1...).
function flatten(value: unknown, prefix = "", out: Record<string, string> = {}): Record<string, string> {
  if (typeof value === "string") out[prefix] = value;
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  }
  return out;
}

const locales = { pt: flatten(pt), en: flatten(en), es: flatten(es) };
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join(",");

describe("locales (pt, en, es)", () => {
  it.each([
    ["en", "pt"],
    ["es", "pt"],
    ["pt", "en"],
    ["pt", "es"],
  ] as const)("%s não tem chave faltando em relação a %s", (target, base) => {
    const missing = Object.keys(locales[base]).filter((k) => !(k in locales[target]));
    expect(missing).toEqual([]);
  });

  it.each(["pt", "en", "es"] as const)("%s não tem textos vazios", (name) => {
    const empty = Object.entries(locales[name]).filter(([, v]) => v.trim() === "").map(([k]) => k);
    expect(empty).toEqual([]);
  });

  it.each(["en", "es"] as const)("%s usa os mesmos {parâmetros} que pt", (name) => {
    const diff = Object.keys(locales.pt).filter((k) => k in locales[name] && placeholders(locales.pt[k]) !== placeholders(locales[name][k]));
    expect(diff).toEqual([]);
  });
});
