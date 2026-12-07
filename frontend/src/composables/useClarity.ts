// Microsoft Clarity (analytics). Só carrega com ID definido e após consentimento (ver useConsent).
// Em dev fica desabilitado, a menos que VITE_CLARITY_ENABLE_DEV=true (para testes).
const CLARITY_ID = import.meta.env.VITE_CLARITY_PROJECT_ID as string | undefined;

const ENABLE_DEV = import.meta.env.VITE_CLARITY_ENABLE_DEV === "true";

export const clarityEnabled = (import.meta.env.PROD || ENABLE_DEV) && !!CLARITY_ID;

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

let initialized = false;

export function initClarity(): void {
  if (initialized || !clarityEnabled) return;
  initialized = true;

  const clarity: ClarityFn = function (...args: unknown[]) {
    (clarity.q = clarity.q || []).push(args);
  };
  window.clarity = window.clarity || clarity;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(script);
}
