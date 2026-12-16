import { beforeEach, describe, expect, it, vi } from "vitest";
import { nextTick, ref } from "vue";
import type { Guide } from "../../data/community";
import { itemKey, useChecklistProgress } from "../useChecklistProgress";

const guide = (items: string[]) =>
  ({ id: "g1", checklists: [{ id: "l1", items: items.map((id) => ({ id })) }] }) as unknown as Guide;

function fakeStorage(initial: Record<string, string> = {}, failWrites = false) {
  const data = new Map(Object.entries(initial));
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (failWrites) throw new Error("cheio");
      data.set(k, v);
    },
  });
  return data;
}

const KEY = "whiskline:progress:proj";

beforeEach(() => fakeStorage());

describe("itemKey", () => {
  it("monta a chave guia/lista/item", () => {
    expect(itemKey("g", "l", "i")).toBe("g/l/i");
  });
});

describe("useChecklistProgress", () => {
  it("marca, desmarca e persiste", () => {
    const data = fakeStorage();
    const p = useChecklistProgress("proj", { version: 1, guides: [guide(["a", "b"])] });
    p.toggle(itemKey("g1", "l1", "a"));
    expect(p.isChecked("g1/l1/a")).toBe(true);
    expect(JSON.parse(data.get(KEY)!)).toEqual({ version: 1, checked: ["g1/l1/a"] });
    p.toggle("g1/l1/a");
    expect(p.isChecked("g1/l1/a")).toBe(false);
  });

  it("carrega o progresso salvo e descarta ids que não existem mais", () => {
    const data = fakeStorage({ [KEY]: JSON.stringify({ version: 1, checked: ["g1/l1/a", "g1/l1/velho"] }) });
    const p = useChecklistProgress("proj", { version: 1, guides: [guide(["a"])] });
    expect(p.isChecked("g1/l1/a")).toBe(true);
    expect(p.isChecked("g1/l1/velho")).toBe(false);
    expect(JSON.parse(data.get(KEY)!).checked).toEqual(["g1/l1/a"]);
  });

  it("JSON corrompido começa do zero", () => {
    fakeStorage({ [KEY]: "{quebrado" });
    const p = useChecklistProgress("proj", { version: 1, guides: [guide(["a"])] });
    expect(p.isChecked("g1/l1/a")).toBe(false);
    expect(p.storageOk.value).toBe(true);
  });

  it("doneIn conta os itens marcados da lista e clear limpa só o guia", () => {
    const p = useChecklistProgress("proj", { version: 1, guides: [guide(["a", "b"])] });
    p.toggle("g1/l1/a");
    p.toggle("g1/l1/b");
    const list = { id: "l1", items: [{ id: "a" }, { id: "b" }] } as never;
    expect(p.doneIn("g1", list)).toBe(2);
    p.clear("g1");
    expect(p.doneIn("g1", list)).toBe(0);
  });

  it("sem localStorage gravável, o progresso vale na sessão e storageOk fica false", () => {
    fakeStorage({}, true);
    const p = useChecklistProgress("proj", { version: 1, guides: [guide(["a"])] });
    p.toggle("g1/l1/a");
    expect(p.isChecked("g1/l1/a")).toBe(true);
    expect(p.storageOk.value).toBe(false);
  });

  it("recarrega ao trocar de projeto", async () => {
    fakeStorage({ "whiskline:progress:outro": JSON.stringify({ version: 1, checked: ["g1/l1/a"] }) });
    const id = ref("proj");
    const p = useChecklistProgress(id, { version: 1, guides: [guide(["a"])] });
    expect(p.isChecked("g1/l1/a")).toBe(false);
    id.value = "outro";
    await nextTick();
    expect(p.isChecked("g1/l1/a")).toBe(true);
  });
});
