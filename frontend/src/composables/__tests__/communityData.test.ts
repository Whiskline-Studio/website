import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { DevLog } from "../../data/community";

// Contrato: os JSONs reais de public/data/community precisam passar nos validadores dos composables.
const read = (file: string): unknown => JSON.parse(readFileSync(new URL(`../../../public/data/community/${file}`, import.meta.url), "utf-8"));

const manifestJson = read("manifest.json") as { guides?: { projectId: string }[]; logs: DevLog[] };

function stubFetch(files: Record<string, unknown>) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      const name = Object.keys(files).find((f) => url.endsWith(f));
      return name === undefined ? { ok: false, status: 404 } : { ok: true, json: async () => files[name] };
    }),
  );
}

// Os dois módulos guardam cache: cada teste importa uma cópia nova.
async function load() {
  vi.resetModules();
  const manifest = await import("../useCommunityManifest");
  const guide = await import("../useGuide");
  return { ...manifest, ...guide };
}

const stubStorage = () => vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => undefined });

beforeEach(stubStorage);
afterEach(() => vi.unstubAllGlobals());

describe("useCommunityManifest", () => {
  it("carrega o manifest real e ordena os logs do mais novo para o mais antigo", async () => {
    stubFetch({ "manifest.json": manifestJson });
    const { useCommunityManifest } = await load();
    const m = useCommunityManifest();
    await m.reload();
    expect(m.error.value).toBeNull();
    expect(m.logs.value.length).toBe(manifestJson.logs.length);
    const dates = m.logs.value.map((l) => Date.parse(l.date));
    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });

  it("manifest inválido vira erro, sem lançar", async () => {
    stubFetch({ "manifest.json": { version: "x" } });
    const { useCommunityManifest } = await load();
    const m = useCommunityManifest();
    await m.reload();
    expect(m.error.value).toBe("manifest inválido");
    expect(m.logs.value).toEqual([]);
  });

  it("isGuideListed: true, false e null (manifest indisponível)", async () => {
    stubFetch({ "manifest.json": manifestJson });
    let mod = await load();
    const listed = manifestJson.guides?.[0]?.projectId ?? "tales-of-bloomrise";
    expect(await mod.isGuideListed(listed)).toBe(true);
    expect(await mod.isGuideListed("projeto-sem-guia")).toBe(false);

    stubFetch({});
    mod = await load();
    expect(await mod.isGuideListed(listed)).toBeNull();
  });

  it("localizedLog usa pt como fallback", async () => {
    const { localizedLog } = await load();
    const log = { pt: { title: "pt" }, en: { title: "en" } } as unknown as DevLog;
    expect(localizedLog(log, "en").title).toBe("en");
    expect(localizedLog(log, "es").title).toBe("pt");
    expect(localizedLog(log, null).title).toBe("pt");
  });
});

describe("useGuide", () => {
  const settle = () => new Promise((r) => setTimeout(r, 0));

  it("carrega o guia real", async () => {
    stubFetch({ "manifest.json": manifestJson, "tales-of-bloomrise.json": read("guides/tales-of-bloomrise.json") });
    const { useGuide } = await load();
    const g = useGuide("tales-of-bloomrise");
    await vi.waitFor(() => expect(g.status.value).toBe("ready"));
    expect(g.guides.value.length).toBeGreaterThan(0);
    expect(g.version.value).toBeGreaterThan(0);
  });

  it("projeto sem guia no manifest vira 'none'", async () => {
    stubFetch({ "manifest.json": manifestJson });
    const { useGuide } = await load();
    const g = useGuide("projeto-sem-guia");
    await vi.waitFor(() => expect(g.noGuide.value).toBe(true));
    expect(g.error.value).toBeNull();
  });

  it("id fora do formato nem chega a buscar arquivo", async () => {
    stubFetch({});
    const { useGuide } = await load();
    const g = useGuide("../segredo");
    await vi.waitFor(() => expect(g.noGuide.value).toBe(true));
    await settle();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("guia com JSON inválido vira 'error'", async () => {
    stubFetch({ "manifest.json": manifestJson, "tales-of-bloomrise.json": { projectId: "tales-of-bloomrise" } });
    const { useGuide } = await load();
    const g = useGuide("tales-of-bloomrise");
    await vi.waitFor(() => expect(g.status.value).toBe("error"));
    expect(g.error.value).toBe("guia inválido");
  });

  it("localizedText cai para pt", async () => {
    const { localizedText } = await load();
    expect(localizedText({ pt: "oi", en: "hi" }, "en")).toBe("hi");
    expect(localizedText({ pt: "oi" }, "es")).toBe("oi");
    expect(localizedText({ pt: "oi" }, null)).toBe("oi");
  });
});
