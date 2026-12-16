import { effectScope, nextTick, reactive, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { DevLog } from "../../data/community";
import { useLogFilters } from "../useLogFilters";

const route = vi.hoisted(() => ({ query: {} as Record<string, string>, hash: "" }));
const replace = vi.hoisted(() => vi.fn());
vi.mock("vue-router", () => ({ useRoute: () => route, useRouter: () => ({ replace }) }));

const log = (id: string, projectId: string, status: string, title: string, version?: string) =>
  ({ id, projectId, status, date: "2026-01-01", version, pt: { title, summary: "", changes: [] } }) as unknown as DevLog;

const logs = [
  log("1", "bloomrise", "released", "Pós-Floração", "1.2"),
  log("2", "bloomrise", "in_dev", "Mapa novo"),
  log("3", "receyta", "released", "Receitas"),
];

function setup(query: Record<string, string> = {}, stored?: string) {
  Object.assign(route, { query: reactive(query) });
  vi.stubGlobal("localStorage", { getItem: () => stored ?? null, setItem: vi.fn() });
  const scope = effectScope();
  return scope.run(() => useLogFilters(ref(logs), ref("pt"), (id) => id))!;
}

beforeEach(() => replace.mockClear());
afterEach(() => vi.unstubAllGlobals());

describe("useLogFilters", () => {
  it("sem filtros devolve todos e lista os projetos", () => {
    const f = setup();
    expect(f.filtered.value).toHaveLength(3);
    expect(f.projectIds.value).toEqual(["bloomrise", "receyta"]);
    expect(f.hasFilters.value).toBe(false);
  });

  it("filtra por projeto, status e busca sem acento", () => {
    const f = setup();
    f.project.value = "bloomrise";
    expect(f.filtered.value.map((l) => l.id)).toEqual(["1", "2"]);
    f.status.value = "released";
    expect(f.filtered.value.map((l) => l.id)).toEqual(["1"]);
    f.status.value = "";
    f.query.value = "floracao";
    expect(f.filtered.value.map((l) => l.id)).toEqual(["1"]);
    f.query.value = "1.2";
    expect(f.filtered.value.map((l) => l.id)).toEqual(["1"]);
  });

  it("lê a URL ao iniciar e ignora status inválido", () => {
    const f = setup({ projeto: "receyta", status: "xyz" });
    expect(f.project.value).toBe("receyta");
    expect(f.status.value).toBe("");
    expect(f.filtered.value.map((l) => l.id)).toEqual(["3"]);
  });

  it("escreve os filtros na URL com replace", async () => {
    const f = setup();
    f.project.value = "receyta";
    await nextTick();
    expect(replace).toHaveBeenCalledWith({ query: { projeto: "receyta" }, hash: "" });
  });

  it("clear zera tudo", () => {
    const f = setup({ projeto: "receyta", q: "x" });
    f.clear();
    expect(f.hasFilters.value).toBe(false);
  });

  it("modo de leitura vem do localStorage (padrão quick)", () => {
    expect(setup().mode.value).toBe("quick");
    expect(setup({}, "full").mode.value).toBe("full");
  });
});
