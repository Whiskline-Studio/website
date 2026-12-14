import { nextTick, onBeforeUnmount, ref, watch, type Ref } from "vue";
import { useRoute } from "vue-router";
import type { DevLog } from "../data/community";

const FLASH_MS = 2800;
const NOTICE_MS = 2600;
// a Clipboard API pode ficar pendente (permissão não respondida): depois disso vale o fallback
const CLIPBOARD_TIMEOUT_MS = 1200;

/** Link direto de um log: /community/logs#<id> (sem query, filtros nem dados pessoais). */
const logLink = (id: string) => `${window.location.origin}/community/logs#${encodeURIComponent(id)}`;

// Fallback sem a Clipboard API (HTTP, navegador antigo ou permissão negada)
function legacyCopy(text: string): boolean {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

/** Copia o link do log e expõe o resultado para o aviso na tela ("copiado" ou "copie manualmente"). */
export function useLogShare() {
  const notice = ref<{ kind: "copied" | "failed"; url: string } | null>(null);
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copyLink(id: string) {
    const url = logLink(id);
    let ok = false;
    try {
      await Promise.race([
        navigator.clipboard.writeText(url),
        new Promise((_, reject) => setTimeout(() => reject(new Error("clipboard timeout")), CLIPBOARD_TIMEOUT_MS)),
      ]);
      ok = true;
    } catch {
      ok = legacyCopy(url);
    }
    notice.value = { kind: ok ? "copied" : "failed", url };
    clearTimeout(timer);
    timer = setTimeout(() => (notice.value = null), ok ? NOTICE_MS : NOTICE_MS * 3);
  }

  onBeforeUnmount(() => clearTimeout(timer));
  return { notice, copyLink };
}

/**
 * Abre o log apontado pelo #hash: se um filtro o escondeu, limpa os filtros; depois rola até ele e
 * deixa em destaque por alguns segundos. Espera o feed carregar (o manifest chega por fetch).
 */
export function useLogFocus(logs: Ref<DevLog[]>, filtered: Ref<DevLog[]>, clearFilters: () => void) {
  const route = useRoute();
  const focusedId = ref("");
  let timer: ReturnType<typeof setTimeout> | undefined;

  const targetId = () => {
    try {
      return decodeURIComponent(route.hash.replace(/^#/, ""));
    } catch {
      return "";
    }
  };

  async function focusTarget() {
    const id = targetId();
    if (!id || !logs.value.some((log) => log.id === id)) return;
    if (!filtered.value.some((log) => log.id === id)) clearFilters();
    await nextTick();
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    focusedId.value = id;
    clearTimeout(timer);
    timer = setTimeout(() => (focusedId.value = ""), FLASH_MS);
  }

  watch([() => logs.value.length, () => route.hash], focusTarget, { immediate: true });
  onBeforeUnmount(() => clearTimeout(timer));

  return { focusedId };
}
