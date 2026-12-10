import type { Directive } from "vue";

const LOADING_CLASS = "img-skeleton";
const listeners = new WeakMap<HTMLImageElement, AbortController>();

/** Liga o skeleton enquanto a imagem não carrega; some ao terminar (load) ou falhar (error). */
function arm(img: HTMLImageElement) {
  listeners.get(img)?.abort();
  img.classList.remove(LOADING_CLASS);
  // sem src ou já resolvida (em cache, ou com erro): nada para esperar
  if (!img.getAttribute("src") || img.complete) return;

  const controller = new AbortController();
  listeners.set(img, controller);
  const done = () => img.classList.remove(LOADING_CLASS);
  img.addEventListener("load", done, { once: true, signal: controller.signal });
  img.addEventListener("error", done, { once: true, signal: controller.signal });
  img.classList.add(LOADING_CLASS);
}

/**
 * v-img-skeleton: mostra um skeleton (shimmer em CSS, ver styles/main.css) até a imagem carregar.
 * Reage à troca de `src` (ex.: navegar entre projetos reaproveitando o componente).
 */
export const vImgSkeleton: Directive<HTMLImageElement, unknown> = {
  mounted: arm,
  updated(img, binding, vnode, prevVnode) {
    if (vnode.props?.src !== prevVnode?.props?.src) arm(img);
  },
  unmounted(img) {
    listeners.get(img)?.abort();
  },
};
