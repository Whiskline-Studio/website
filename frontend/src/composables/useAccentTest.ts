import { ref } from "vue";

// Teste de cor de contraste (experimento): ?accent=amber | coral | violet | pink | sky | <hex>
// Define --wl-accent-rgb no :root (--wl-accent e a classe Tailwind `accent` derivam dele). Sem parâmetro, --wl-accent = mint (nada muda). ?accent=off limpa.
export const ACCENT_PRESETS: Record<string, string> = {
  amber: "#FFB547",
  coral: "#FF6B5E",
  violet: "#9B8CFF",
  pink: "#FF5FA2",
  sky: "#389bf8",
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

// cor ativa (nome do preset ou hex sem #); null = mint padrão
export const activeAccent = ref<string | null>(null);

function apply(color: string | null) {
  const root = document.documentElement.style;
  if (color) root.setProperty("--wl-accent-rgb", toRgbTriplet(color));
  else root.removeProperty("--wl-accent-rgb");
}

// Troca a cor, guarda na sessão e atualiza ?accent= na URL (sem recarregar) para poder compartilhar o link
export function setAccent(value: string | null) {
  const color = resolveAccent(value);
  activeAccent.value = color ? (value as string).replace(/^#/, "").toLowerCase() : null;
  if (color) sessionStorage.setItem(STORAGE_KEY, activeAccent.value as string);
  else sessionStorage.removeItem(STORAGE_KEY);
  apply(color);

  const url = new URL(window.location.href);
  if (activeAccent.value) url.searchParams.set("accent", activeAccent.value);
  else url.searchParams.delete("accent");
  window.history.replaceState(window.history.state, "", url);
}

export function initAccentTest() {
  const param = new URLSearchParams(window.location.search).get("accent");
  if (param === "off") sessionStorage.removeItem(STORAGE_KEY);
  else if (param) sessionStorage.setItem(STORAGE_KEY, param);

  const saved = sessionStorage.getItem(STORAGE_KEY);
  const color = resolveAccent(saved);
  activeAccent.value = color ? (saved as string).replace(/^#/, "").toLowerCase() : null;
  apply(color);
}
