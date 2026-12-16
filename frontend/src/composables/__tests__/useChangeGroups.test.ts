import { describe, expect, it } from "vitest";
import { groupChanges } from "../useChangeGroups";

describe("groupChanges", () => {
  it("agrupa pela categoria antes do primeiro ' · ', na ordem de aparição", () => {
    const groups = groupChanges(["Co-op · Convide amigos", "Mapa · Novo mapa", "Co-op · Chat de voz"]);
    expect(groups).toEqual([
      { label: "Co-op", items: ["Convide amigos", "Chat de voz"] },
      { label: "Mapa", items: ["Novo mapa"] },
    ]);
  });

  it("mudanças sem categoria vão para o grupo de label vazio", () => {
    expect(groupChanges(["Correção geral", " · começa com separador"])).toEqual([
      { label: "", items: ["Correção geral", " · começa com separador"] },
    ]);
  });

  it("só o primeiro separador conta", () => {
    expect(groupChanges(["A · b · c"])).toEqual([{ label: "A", items: ["b · c"] }]);
  });

  it("lista vazia", () => {
    expect(groupChanges([])).toEqual([]);
  });
});
