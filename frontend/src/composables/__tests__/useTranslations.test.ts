import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function stubStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  });
  return data;
}

// O módulo lê o localStorage ao ser carregado: cada teste importa uma cópia nova.
async function load(initial: Record<string, string> = {}) {
  const data = stubStorage(initial);
  vi.resetModules();
  const { useTranslations } = await import("../useTranslations");
  return { ...useTranslations(), data };
}

beforeEach(() => vi.spyOn(console, "warn").mockImplementation(() => undefined));
afterEach(() => vi.unstubAllGlobals());

describe("useTranslations", () => {
  it("começa em pt sem idioma salvo", async () => {
    const { currentLocale } = await load();
    expect(currentLocale.value).toBe("pt");
  });

  it("respeita o idioma salvo", async () => {
    const { currentLocale } = await load({ "user-language": "en" });
    expect(currentLocale.value).toBe("en");
  });

  it("setLocale troca o idioma e salva", async () => {
    const { t, setLocale, currentLocale, data } = await load();
    const pt = t("nav.home");
    setLocale("en");
    expect(currentLocale.value).toBe("en");
    expect(data.get("user-language")).toBe("en");
    expect(t("nav.home")).not.toBe("nav.home");
    expect(typeof pt).toBe("string");
  });

  it("troca os {parâmetros} no texto", async () => {
    const { t } = await load();
    expect(t("community.archives.by", { author: "Ana" })).toBe("Por Ana");
  });

  it("chave inexistente devolve a própria chave e avisa", async () => {
    const { t } = await load();
    expect(t("nao.existe.mesmo")).toBe("nao.existe.mesmo");
    expect(console.warn).toHaveBeenCalled();
  });

  it("chave que aponta para um objeto (não texto) devolve a chave", async () => {
    const { t } = await load();
    expect(t("nav")).toBe("nav");
  });
});
