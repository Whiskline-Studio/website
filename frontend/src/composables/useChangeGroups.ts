export type ChangeGroup = { label: string; items: string[] };

// Separador entre a categoria e o texto nas mudanças do manifest ("Co-op online · Convide um amigo...")
const SEPARATOR = " · ";

/**
 * Agrupa as mudanças de um patch note pela categoria (texto antes do primeiro " · "), na ordem em que
 * cada categoria aparece. Mudanças sem categoria vão para um grupo de label vazio (sem cabeçalho).
 */
export function groupChanges(changes: string[]): ChangeGroup[] {
  const groups = new Map<string, ChangeGroup>();
  for (const change of changes) {
    const at = change.indexOf(SEPARATOR);
    const label = at > 0 ? change.slice(0, at).trim() : "";
    const text = at > 0 ? change.slice(at + SEPARATOR.length).trim() : change;
    const group = groups.get(label) ?? { label, items: [] };
    group.items.push(text);
    groups.set(label, group);
  }
  return [...groups.values()];
}
