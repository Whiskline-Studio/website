import { afterEach, describe, expect, it, vi } from "vitest";
import { copyText } from "../useClipboard";

type FakeArea = { value: string; style: { cssText: string }; setAttribute: () => void; select: () => void; remove: () => void };

function stubDom(execResult: boolean | Error) {
  const area: FakeArea = { value: "", style: { cssText: "" }, setAttribute: vi.fn(), select: vi.fn(), remove: vi.fn() };
  vi.stubGlobal("document", {
    createElement: () => area,
    body: { appendChild: vi.fn() },
    execCommand: () => {
      if (execResult instanceof Error) throw execResult;
      return execResult;
    },
  });
  return area;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("copyText", () => {
  it("usa a Clipboard API quando funciona", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    expect(await copyText("oi")).toBe(true);
    expect(writeText).toHaveBeenCalledWith("oi");
  });

  it("cai no fallback quando a Clipboard API falha", async () => {
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("negado")) } });
    const area = stubDom(true);
    expect(await copyText("oi")).toBe(true);
    expect(area.value).toBe("oi");
    expect(area.remove).toHaveBeenCalled();
  });

  it("devolve false quando nada funciona", async () => {
    vi.stubGlobal("navigator", {});
    stubDom(new Error("sem suporte"));
    expect(await copyText("oi")).toBe(false);
  });

  it("usa o fallback quando a Clipboard API fica pendente", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("navigator", { clipboard: { writeText: () => new Promise(() => undefined) } });
    stubDom(true);
    const result = copyText("oi");
    await vi.advanceTimersByTimeAsync(1300);
    expect(await result).toBe(true);
  });
});
