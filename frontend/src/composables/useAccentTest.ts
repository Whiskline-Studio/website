// Teste da cor de destaque: ?accent=mint | amber | coral | violet | pink | sky | <hex> (ou off para limpar).
// Define --wl-accent-rgb no :root (--wl-accent e a classe Tailwind `accent` derivam dele).
// Sem parâmetro vale o padrão de styles/palette.css (ciano #80DFFF). A escolha dura a sessão.
const ACCENT_PRESETS: Record<string, string> = {
  mint: "#43CB9C",
  amber: "#FFB547",
  coral: "#FF6B5E",
  violet: "#9B8CFF",
  pink: "#FF5FA2",
  sky: "#389BF8",
};

const STORAGE_KEY = "wl-accent-test";

// Converte o valor do parâmetro em uma cor hex válida (ou null)
export function resolveAccent(value: string | null | undefined): string | null {
  if (!value) return null;
  const v = value.trim().toLowerCase().replace(/^#/, "");
  if (ACCENT_PRESETS[v]) return ACCENT_PRESETS[v];
  if (/^[0-9a-f]{6}$/.test(v)) return `#${v}`;
  return null;
}

// "#ff8800" -> "255 136 0" (formato usado por rgb(var(--wl-accent-rgb) / alpha))
export function toRgbTriplet(hex: string): string {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export function initAccentTest() {
  const param = new URLSearchParams(window.location.search).get("accent");
  if (param === "off") sessionStorage.removeItem(STORAGE_KEY);
  else if (param) sessionStorage.setItem(STORAGE_KEY, param);

  const color = resolveAccent(sessionStorage.getItem(STORAGE_KEY));
  if (color) document.documentElement.style.setProperty("--wl-accent-rgb", toRgbTriplet(color));
}
