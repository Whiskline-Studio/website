// Dados da página /brand: arquivos do press-kit, paleta e regras de uso.
// Os textos ficam em locales/*.json (chaves brand.*); aqui só id, arquivo e valores.
// A paleta espelha brand-kit/01-press-kit/paleta/cores.txt (fonte oficial das cores).
import logoHorizontal from "@/assets/brand/logo-horizontal.webp";
import logoStacked from "@/assets/brand/logo-stacked.webp";
import lettering from "@/assets/brand/lettering.webp";
import logoHorizontalWhite from "@/assets/brand/logo-horizontal-white.webp";
import letteringWhite from "@/assets/brand/lettering-white.webp";
import labsHorizontal from "@/assets/brand/labs-horizontal.webp";
import labs from "@/assets/brand/labs.webp";
import icon from "@/assets/brand/icon.svg";
import iconNoGlow from "@/assets/brand/icon-no-glow.svg";
import iconWhite from "@/assets/brand/icon-white.svg";
import mark from "@/assets/brand/mark.svg";
import wScript from "@/assets/brand/w-script.webp";

export type PreviewBg = "ink" | "mint";

export interface BrandAsset {
  /** Usado nas chaves brand.assets.<id>.name / .use */
  id: string;
  src: string;
  /** Nome do arquivo baixado (a URL do bundle tem hash). */
  fileName: string;
  format: "WEBP" | "SVG";
  bg: PreviewBg;
}

// 12 itens: o grid tem 3 colunas, então cada linha fecha com 3 (colorido, branco, ícones, extras)
export const brandAssets: BrandAsset[] = [
  { id: "logoHorizontal", src: logoHorizontal, fileName: "whiskline-logo-horizontal.webp", format: "WEBP", bg: "ink" },
  { id: "logoStacked", src: logoStacked, fileName: "whiskline-logo-empilhado.webp", format: "WEBP", bg: "ink" },
  { id: "lettering", src: lettering, fileName: "whiskline-lettering.webp", format: "WEBP", bg: "ink" },
  { id: "logoHorizontalWhite", src: logoHorizontalWhite, fileName: "whiskline-logo-horizontal-branco.webp", format: "WEBP", bg: "mint" },
  { id: "iconWhite", src: iconWhite, fileName: "whiskline-icone-branco.svg", format: "SVG", bg: "mint" },
  { id: "letteringWhite", src: letteringWhite, fileName: "whiskline-lettering-branco.webp", format: "WEBP", bg: "mint" },
  { id: "icon", src: icon, fileName: "whiskline-icone.svg", format: "SVG", bg: "ink" },
  { id: "iconNoGlow", src: iconNoGlow, fileName: "whiskline-icone-sem-brilho.svg", format: "SVG", bg: "ink" },
  { id: "mark", src: mark, fileName: "whiskline-marca.svg", format: "SVG", bg: "ink" },
  { id: "labsHorizontal", src: labsHorizontal, fileName: "whiskline-labs-horizontal.webp", format: "WEBP", bg: "ink" },
  { id: "labs", src: labs, fileName: "whiskline-labs.webp", format: "WEBP", bg: "ink" },
  { id: "wScript", src: wScript, fileName: "whiskline-w-manuscrito.webp", format: "WEBP", bg: "mint" },
];

interface BrandColor {
  /** Usado na chave brand.palette.roles.<id> */
  id: string;
  name: string;
  hex: string;
  /** Texto legível sobre este fundo. */
  onDark: boolean;
}

export const brandColors: BrandColor[] = [
  { id: "mint", name: "Menta", hex: "#43CB9C", onDark: false },
  { id: "mintLight", name: "Menta clara", hex: "#6AE5BB", onDark: false },
  { id: "mintDark", name: "Menta escura", hex: "#36A880", onDark: false },
  { id: "deep", name: "Verde profundo", hex: "#1A4D3B", onDark: true },
  { id: "ink", name: "Ink", hex: "#07110D", onDark: true },
  { id: "ink2", name: "Ink 2", hex: "#0D1B15", onDark: true },
  { id: "cream", name: "Off-white", hex: "#E8FBF4", onDark: false },
];

export const toRgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
};

/** Arquivos de paleta gerados no navegador a partir de brandColors (uma fonte só). */
export const paletteFiles = {
  css: () => `:root {\n${brandColors.map((c) => `  --wl-${c.id.replace(/[A-Z0-9]/g, (m) => `-${m.toLowerCase()}`)}: ${c.hex};`).join("\n")}\n}\n`,
  txt: () =>
    `WHISKLINE STUDIO - PALETA\n\n${brandColors.map((c) => `${c.name.padEnd(16)}${c.hex}    rgb(${toRgb(c.hex).join(", ")})`).join("\n")}\n`,
  gpl: () =>
    `GIMP Palette\nName: Whiskline\nColumns: 7\n#\n${brandColors.map((c) => `${toRgb(c.hex).map((v) => String(v).padStart(3)).join(" ")}\t${c.name}`).join("\n")}\n`,
};

/** Exemplos de uso incorreto: o logo recebe o estilo para mostrar o erro. */
export const misuseExamples = [
  { id: "stretch", style: { transform: "scaleX(1.45)" }, bg: "ink" as PreviewBg },
  { id: "recolor", style: { filter: "hue-rotate(150deg) saturate(1.6)" }, bg: "ink" as PreviewBg },
  { id: "effects", style: { transform: "rotate(-14deg)", filter: "drop-shadow(0 0 14px #ff3df0)" }, bg: "ink" as PreviewBg },
  { id: "contrast", style: { opacity: 0.85 }, bg: "mint" as PreviewBg },
];

export const goodRules = ["clearSpace", "minSize", "backgrounds", "files"] as const;
