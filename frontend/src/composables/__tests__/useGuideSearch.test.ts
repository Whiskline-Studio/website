import { effectScope, nextTick, ref } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Guide } from "../../data/community";
import { useGuideSearch } from "../useGuideSearch";

const route = vi.hoisted(() => ({ query: {} as Record<string, string> }));
vi.mock("vue-router", () => ({ useRoute: () => route }));

const text = (pt: string) => ({ pt });
const guide = {
  id: "g",
  categories: [
    { id: "itens", kind: "items", title: text("Itens"), entries: [{ id: "a", name: text("Poção de cura") }, { id: "b", name: text("Espada") }] },
    { id: "npcs", kind: "npcs", title: text("Personagens"), entries: [{ id: "c", name: text("Curandeira"), description: text("Vende poções") }] },
  ],
  checklists: [],
} as unknown as Guide;

function setup(query: Record<string, string> = {}) {
  route.query = query;
  const scope = effectScope();
  const api = scope.run(() => useGuideSearch(ref(guide), ref("pt")))!;
  return { api, scope };
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("useGuideSearch", () => {
  it("sem filtros devolve tudo na ordem do guia", () => {
    const { api } = setup();
    expect(api.filtered.value.map((r) => r.id)).toEqual(["a", "b", "c"]);
    expect(api.total.value).toBe(3);
    expect(api.hasFilters.value).toBe(false);
  });

  it("busca ignora acento e maiúsculas, com debounce", async () => {
    const { api } = setup();
    api.input.value = "POC";
    await nextTick();
    expect(api.filtered.value).toHaveLength(3); // ainda não aplicou
    vi.advanceTimersByTime(200);
    expect(api.filtered.value.map((r) => r.id)).toEqual(["a", "c"]); // nome e descrição
    expect(api.hasFilters.value).toBe(true);
  });

  it("começa do que está na URL (?q= e ?cat=)", () => {
    const { api } = setup({ q: "espada", cat: "itens" });
    expect(api.filtered.value.map((r) => r.id)).toEqual(["b"]);
  });

  it("categoria inexistente vale como todas", () => {
    const { api } = setup({ cat: "velha" });
    expect(api.category.value).toBe("");
    expect(api.filtered.value).toHaveLength(3);
  });

  it("ordena: crescente, decrescente, original", () => {
    const { api } = setup();
    api.toggleSort("name");
    expect(api.filtered.value.map((r) => r.id)).toEqual(["c", "b", "a"]);
    api.toggleSort("name");
    expect(api.filtered.value.map((r) => r.id)).toEqual(["a", "b", "c"]);
    api.toggleSort("name");
    expect(api.sortKey.value).toBeNull();
    expect(api.filtered.value.map((r) => r.id)).toEqual(["a", "b", "c"]);
  });

  it("clear zera busca e categoria", () => {
    const { api } = setup({ q: "espada", cat: "itens" });
    api.clear();
    expect(api.hasFilters.value).toBe(false);
    expect(api.filtered.value).toHaveLength(3);
  });
});
