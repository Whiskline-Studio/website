import { CHANGE_KINDS, type ChangeKind } from "../data/studioPatchNotes";

// Reconhece prefixos de commit/cabeçalhos em PT, EN e ES. O que não for reconhecido vira "improved",
// que é o destino padrão (é fácil mover a linha na revisão).
const KEYWORDS: Record<ChangeKind, string[]> = {
  added: ["feat", "feature", "features", "new", "add", "added", "novo", "nova", "novidade", "novidades", "adiciona", "adicionado", "nuevo", "nueva", "anade", "anadido"],
  improved: ["chore", "refactor", "perf", "improve", "improved", "update", "style", "docs", "melhoria", "melhorias", "melhorado", "ajuste", "ajustes", "mejora", "mejoras", "mejorado"],
  fixed: ["fix", "fixes", "fixed", "bug", "bugfix", "hotfix", "corrige", "corrigido", "corrigida", "corrigidos", "correcao", "correcoes", "corregido", "correccion", "correcciones"],
};

const KIND_BY_WORD = new Map<string, ChangeKind>(CHANGE_KINDS.flatMap((kind) => KEYWORDS[kind].map((w) => [w, kind] as const)));

/** minúsculas e sem acento ("Correção" = "correcao"), para comparar com a lista de palavras. */
const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Palavras que, quando abrem a linha sem ":" ("Corrigido bug do mapa"), são só o rótulo e saem do texto.
// Substantivos e adjetivos ("Novo mapa", "Ajuste no inventário", "Bug do mapa") fazem parte da frase e ficam.
const LABEL_ONLY = new Set(["add", "added", "adiciona", "adicionado", "anade", "anadido", "fix", "fixes", "fixed", "corrige", "corrigido", "corrigida", "corrigidos", "corregido", "improve", "improved", "melhorado", "mejorado", "update", "refactor"]);

const kindOf = (word: string): ChangeKind | undefined => KIND_BY_WORD.get(normalize(word));

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Uma linha com vários itens ("Corrigido bug do mapa, adicionado nova movimentação") vira um item por
 * trecho. Só corta em "," ou ";" quando o trecho seguinte abre com um rótulo de categoria; vírgulas
 * comuns da frase ("botão, menu e mapa") não separam nada.
 */
function splitInline(line: string): string[] {
  const parts: string[] = [];
  for (const piece of line.split(/\s*[;,]\s+/)) {
    const first = piece.split(/\s+/)[0];
    const opensItem = kindOf(first.replace(/:$/, "")) !== undefined;
    if (parts.length && !opensItem) parts[parts.length - 1] += `, ${piece}`;
    else parts.push(piece);
  }
  return parts;
}

/**
 * Separa um texto bruto (lista solta, commits "feat: ...", cabeçalhos "Corrigido:") em itens por categoria.
 * Um cabeçalho sozinho na linha vale para as linhas seguintes; um prefixo na linha vale só para ela.
 */
export function classifyLines(raw: string): Record<ChangeKind, string[]> {
  const out: Record<ChangeKind, string[]> = { added: [], improved: [], fixed: [] };
  let current: ChangeKind = "improved";

  const lines = raw.split(/\r?\n/).flatMap((original) => {
    const line = original.replace(/^\s*(?:[-•*]|\d+[.)])\s+/, "").replace(/^#+\s*/, "").trim();
    return line ? splitInline(line) : [];
  });

  for (const line of lines) {

    // cabeçalho sozinho: "Novo", "Corrigido:", "## Fixed"
    const header = /^([\p{L}]+)\s*:?\s*$/u.exec(line);
    if (header && kindOf(header[1])) {
      current = kindOf(header[1]) as ChangeKind;
      continue;
    }

    // prefixo de commit: "feat: x", "fix(menu): x", "Novo - x"
    const prefix = /^([\p{L}]+)(?:\([^)]*\))?!?\s*(?::|\s[-–—·]\s)\s*(.+)$/u.exec(line);
    const kind = prefix && kindOf(prefix[1]);
    if (prefix && kind) {
      out[kind].push(capitalize(prefix[2].trim()));
    } else {
      // rótulo solto no começo, sem ":" ("Corrigido bug do mapa"): define a categoria da linha
      const [first, ...rest] = line.split(/\s+/);
      const bare = kindOf(first);
      if (bare && rest.length) out[bare].push(capitalize(LABEL_ONLY.has(normalize(first)) ? rest.join(" ") : line));
      else out[current].push(capitalize(line));
    }
  }
  return out;
}

/**
 * Resumo curto a partir dos itens (novidades primeiro), cortado em palavra inteira no limite.
 * É só um ponto de partida: a pessoa revisa o texto depois.
 */
export function suggestSummary(items: Record<ChangeKind, string[]>, max: number): string {
  const parts = CHANGE_KINDS.flatMap((k) => items[k]).map((s) => s.replace(/[.\s]+$/, ""));
  let text = "";
  for (const part of parts) {
    const next = text ? `${text}. ${part}` : part;
    if (next.length > max - 1) {
      // sem espaço para o item inteiro: corta em palavra só se ainda não há nada no resumo
      if (!text) text = part.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
      break;
    }
    text = next;
  }
  return text && !text.endsWith("…") ? `${text}.` : text;
}
