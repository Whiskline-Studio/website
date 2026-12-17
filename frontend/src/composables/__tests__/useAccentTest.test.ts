import { describe, expect, it } from "vitest";
import { resolveAccent, toRgbTriplet } from "../useAccentTest";

describe("resolveAccent", () => {
  it("resolve presets e hex (com ou sem #)", () => {
    expect(resolveAccent("amber")).toBe("#FFB547");
    expect(resolveAccent("FF8800")).toBe("#ff8800");
    expect(resolveAccent("#ff8800")).toBe("#ff8800");
  });

  it("ignora valores inválidos", () => {
    expect(resolveAccent(null)).toBeNull();
    expect(resolveAccent("xyz")).toBeNull();
    expect(resolveAccent("12345")).toBeNull();
  });
});

describe("toRgbTriplet", () => {
  it("converte hex em canais RGB", () => {
    expect(toRgbTriplet("#43cb9c")).toBe("67 203 156");
    expect(toRgbTriplet("#ff8800")).toBe("255 136 0");
  });
});
