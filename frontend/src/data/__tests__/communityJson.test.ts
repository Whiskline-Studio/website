import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchJson, HttpError, isRecord } from "../communityJson";

afterEach(() => vi.unstubAllGlobals());

describe("isRecord", () => {
  it("aceita objetos e rejeita primitivos e null", () => {
    expect(isRecord({})).toBe(true);
    expect(isRecord(null)).toBe(false);
    expect(isRecord("x")).toBe(false);
    expect(isRecord(1)).toBe(false);
  });
});

describe("fetchJson", () => {
  it("devolve o JSON da resposta", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ a: 1 }) }));
    expect(await fetchJson("/x.json")).toEqual({ a: 1 });
  });

  it("lança HttpError com o status quando não é 2xx", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    const error = await fetchJson("/x.json").catch((e: unknown) => e);
    expect(error).toBeInstanceOf(HttpError);
    expect((error as HttpError).status).toBe(404);
  });
});
