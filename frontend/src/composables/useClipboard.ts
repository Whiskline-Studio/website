// A Clipboard API pode ficar pendente (permissão não respondida): depois desse prazo vale o fallback.
const CLIPBOARD_TIMEOUT_MS = 1200;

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

/** Copia o texto para a área de transferência. Resolve true se copiou, false se nada funcionou. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, reject) => setTimeout(() => reject(new Error("clipboard timeout")), CLIPBOARD_TIMEOUT_MS)),
    ]);
    return true;
  } catch {
    return legacyCopy(text);
  }
}
