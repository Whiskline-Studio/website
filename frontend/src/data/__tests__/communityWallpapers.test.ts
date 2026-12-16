import { describe, expect, it } from "vitest";
import { isWallpaper, wallpaperFileName, type Wallpaper } from "../communityWallpapers";

const variant = { thumb: "thumb/a.webp", preview: "preview/a.webp", file: "original/a.webp", width: 3840, height: 2160 };
const valid = { id: "bloomrise-praia", title: { pt: "Praia" }, formats: { desktop: variant } };

describe("isWallpaper", () => {
  it("aceita um wallpaper válido (com ou sem projeto)", () => {
    expect(isWallpaper(valid)).toBe(true);
    expect(isWallpaper({ ...valid, projectId: "tales-of-bloomrise" })).toBe(true);
  });

  it.each([
    ["null", null],
    ["id com maiúscula", { ...valid, id: "Praia" }],
    ["sem título pt", { ...valid, title: { en: "Beach" } }],
    ["sem formatos", { ...valid, formats: {} }],
    ["formato desconhecido", { ...valid, formats: { tablet: variant } }],
    ["caminho que não é webp", { ...valid, formats: { desktop: { ...variant, file: "original/a.png" } } }],
    ["caminho com ..", { ...valid, formats: { desktop: { ...variant, thumb: "../a.webp" } } }],
    ["largura inválida", { ...valid, formats: { desktop: { ...variant, width: 0 } } }],
    ["projectId não-string", { ...valid, projectId: 3 }],
  ])("rejeita: %s", (_name, value) => {
    expect(isWallpaper(value)).toBe(false);
  });
});

describe("wallpaperFileName", () => {
  it("monta whiskline-<id>-<formato>-<largura>x<altura>.webp", () => {
    expect(wallpaperFileName(valid as Wallpaper, "desktop", variant)).toBe("whiskline-bloomrise-praia-desktop-3840x2160.webp");
  });
});
