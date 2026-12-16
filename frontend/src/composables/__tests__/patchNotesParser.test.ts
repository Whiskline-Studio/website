import { describe, expect, it } from "vitest";
import { classifyLines, suggestSummary } from "../patchNotesParser";

describe("classifyLines", () => {
  it("classifica prefixos de commit", () => {
    const out = classifyLines("feat: mapa novo\nfix(menu): corrige clique\nchore: limpa código");
    expect(out.added).toEqual(["Mapa novo"]);
    expect(out.fixed).toEqual(["Corrige clique"]);
    expect(out.improved).toEqual(["Limpa código"]);
  });

  it("usa cabeçalho sozinho para as linhas seguintes e ignora marcadores de lista", () => {
    const out = classifyLines("## Corrigido:\n- botão travado\n* tela preta\nNovo\n1. modo co-op");
    expect(out.fixed).toEqual(["Botão travado", "Tela preta"]);
    expect(out.added).toEqual(["Modo co-op"]);
  });

  it("linhas sem categoria vão para improved", () => {
    expect(classifyLines("algo qualquer").improved).toEqual(["Algo qualquer"]);
  });

  it("reconhece palavras sem acento e em outros idiomas", () => {
    const out = classifyLines("Correção: erro\nnuevo: modo\nFixed: crash");
    expect(out.fixed).toEqual(["Erro", "Crash"]);
    expect(out.added).toEqual(["Modo"]);
  });

  it("rótulo solto sem dois-pontos sai do texto só quando é verbo", () => {
    expect(classifyLines("Corrigido bug do mapa").fixed).toEqual(["Bug do mapa"]);
    expect(classifyLines("Novo mapa").added).toEqual(["Novo mapa"]);
  });

  it("divide uma linha em itens quando o trecho seguinte abre com rótulo", () => {
    const out = classifyLines("Corrigido bug do mapa, adicionado nova movimentação");
    expect(out.fixed).toEqual(["Bug do mapa"]);
    expect(out.added).toEqual(["Nova movimentação"]);
  });

  it("vírgulas comuns não separam itens", () => {
    expect(classifyLines("botão, menu e mapa").improved).toEqual(["Botão, menu e mapa"]);
  });

  it("aceita CRLF e texto vazio", () => {
    expect(classifyLines("feat: a\r\nfix: b").added).toEqual(["A"]);
    expect(classifyLines("")).toEqual({ added: [], improved: [], fixed: [] });
  });
});

describe("suggestSummary", () => {
  it("junta os itens com novidades primeiro", () => {
    const text = suggestSummary({ added: ["Mapa"], improved: ["Menu"], fixed: ["Bug"] }, 100);
    expect(text).toBe("Mapa. Menu. Bug.");
  });

  it("respeita o limite sem cortar itens já incluídos", () => {
    const text = suggestSummary({ added: ["Mapa novo"], improved: [], fixed: ["Correção grande demais"] }, 15);
    expect(text).toBe("Mapa novo.");
    expect(text.length).toBeLessThanOrEqual(15);
  });

  it("corta em palavra inteira quando o primeiro item já estoura", () => {
    const text = suggestSummary({ added: ["Uma frase bem longa aqui"], improved: [], fixed: [] }, 12);
    expect(text).toBe("Uma frase…");
  });

  it("devolve vazio sem itens", () => {
    expect(suggestSummary({ added: [], improved: [], fixed: [] }, 50)).toBe("");
  });
});
