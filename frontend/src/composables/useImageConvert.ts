import type { BrandAsset } from "../data/brand";

/** Formatos que a página sabe entregar. SVG só existe quando o original é vetorial. */
export type ExportFormat = "png" | "jpg" | "webp" | "svg";

const MIME = { png: "image/png", jpg: "image/jpeg", webp: "image/webp" } as const;
// SVG não tem tamanho em pixels: vira PNG/JPG/WebP nesta largura (a altura segue a proporção)
const SVG_RASTER_WIDTH = 1024;
const QUALITY = 0.92;
// JPG não guarda transparência: o fundo é o mesmo da prévia do card
const JPG_BACKGROUND = { ink: "#0D1B15", mint: "#43CB9C" } as const;

const isSvg = (asset: BrandAsset) => asset.format === "SVG";
export const originalFormat = (asset: BrandAsset): ExportFormat => (isSvg(asset) ? "svg" : "webp");

// Nem todo navegador codifica WebP no canvas (o toBlob devolve PNG em silêncio): testa uma vez.
let webpEncoding: boolean | undefined;
function canEncodeWebp() {
  webpEncoding ??= document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp");
  return webpEncoding;
}

/** Formatos disponíveis para este arquivo, com o original primeiro. */
export function exportFormats(asset: BrandAsset): ExportFormat[] {
  const all: ExportFormat[] = isSvg(asset) ? ["svg", "png", "jpg", "webp"] : ["webp", "png", "jpg"];
  return all.filter((format) => format !== "webp" || format === originalFormat(asset) || canEncodeWebp());
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image load failed"));
    img.src = url;
  });
}

// O SVG do brand-kit só tem viewBox. Sem width/height o navegador não sabe o tamanho para
// rasterizar, então a largura é escrita no próprio SVG antes de desenhar.
async function loadSvg(src: string): Promise<HTMLImageElement> {
  const text = await (await fetch(src)).text();
  const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
  const [, , vbW, vbH] = (svg.getAttribute("viewBox") ?? "").split(/[\s,]+/).map(Number);
  svg.setAttribute("width", String(SVG_RASTER_WIDTH));
  svg.setAttribute("height", String(Math.round((SVG_RASTER_WIDTH * (vbH || 1)) / (vbW || 1))));
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
  try {
    return await loadImage(url);
  } finally {
    // o Image já decodificou: a URL temporária pode ser liberada depois do load
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}

/** Converte o arquivo para o formato pedido, no navegador. */
export async function convertAsset(asset: BrandAsset, format: ExportFormat): Promise<Blob> {
  if (format === originalFormat(asset)) return (await fetch(asset.src)).blob();
  if (format === "svg") throw new Error("svg só existe no original");

  const img = isSvg(asset) ? await loadSvg(asset.src) : await loadImage(asset.src);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas indisponível");
  if (format === "jpg") {
    ctx.fillStyle = JPG_BACKGROUND[asset.bg];
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob && blob.type === MIME[format] ? resolve(blob) : reject(new Error("encode failed"))), MIME[format], QUALITY),
  );
}

/** Nome do arquivo com a extensão do formato escolhido (whiskline-logo.webp -> whiskline-logo.png). */
export const fileNameFor = (asset: BrandAsset, format: ExportFormat) => asset.fileName.replace(/\.[^.]+$/, `.${format}`);

/** Dispara o download de um blob (ou de uma URL do site) sem sair da página. */
export function saveFile(source: Blob | string, fileName: string) {
  const url = typeof source === "string" ? source : URL.createObjectURL(source);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  if (typeof source !== "string") setTimeout(() => URL.revokeObjectURL(url), 1000);
}
