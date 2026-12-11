import { computed, ref, toValue, watch, type MaybeRefOrGetter } from "vue";
import type { Checklist, Guide } from "../data/community";

type StoredProgress = { version: number; checked: string[] };

type ChecklistSource = { version: number; guides: Guide[] };

const STORAGE_PREFIX = "whiskline:progress:";

/** Chave estável de um item: ids de checklist só são únicos dentro do guia. */
export const itemKey = (guideId: string, listId: string, itemId: string) => `${guideId}/${listId}/${itemId}`;

function validKeys(guides: Guide[]): Set<string> {
    const keys = new Set<string>();
    for (const g of guides) for (const list of g.checklists) for (const item of list.items) keys.add(itemKey(g.id, list.id, item.id));
    return keys;
}

function readStored(storageKey: string): StoredProgress | null {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    try {
        const parsed: unknown = JSON.parse(raw);
        if (typeof parsed !== "object" || parsed === null) return null;
        const { version, checked } = parsed as Partial<StoredProgress>;
        if (typeof version !== "number" || !Array.isArray(checked)) return null;
        return { version, checked: checked.filter((k): k is string => typeof k === "string") };
    } catch {
        return null; // JSON corrompido: começa do zero em vez de quebrar a página
    }
}

/**
 * Progresso dos checklists de um projeto, salvo em `localStorage` (`whiskline:progress:<projectId>`).
 * Cada marcação é gravada na hora. Sem `localStorage` (modo privado, cheio), o progresso continua
 * valendo na sessão e `storageOk` fica `false` para a UI avisar.
 */
export function useChecklistProgress(projectId: MaybeRefOrGetter<string>, source: MaybeRefOrGetter<ChecklistSource | null>) {
    const checked = ref<Set<string>>(new Set());
    const storageOk = ref(true);
    const storageKey = computed(() => STORAGE_PREFIX + toValue(projectId));

    function save(): void {
        const data = toValue(source);
        if (!data) return;
        try {
            const payload: StoredProgress = { version: data.version, checked: [...checked.value] };
            localStorage.setItem(storageKey.value, JSON.stringify(payload));
            storageOk.value = true;
        } catch {
            storageOk.value = false;
        }
    }

    // Carrega ao trocar de projeto ou quando o guia chega; descarta ids que não existem mais (migração).
    watch(
        [storageKey, () => toValue(source)],
        ([key, data]) => {
            if (!data) {
                checked.value = new Set();
                return;
            }
            let stored: StoredProgress | null = null;
            try {
                stored = readStored(key);
            } catch {
                storageOk.value = false;
            }
            const valid = validKeys(data.guides);
            const kept = (stored?.checked ?? []).filter((k) => valid.has(k));
            checked.value = new Set(kept);
            if (stored && (stored.version !== data.version || kept.length !== stored.checked.length)) save();
        },
        { immediate: true },
    );

    function toggle(key: string): void {
        const next = new Set(checked.value);
        if (!next.delete(key)) next.add(key);
        checked.value = next;
        save();
    }

    function clear(guideId: string): void {
        const prefix = `${guideId}/`;
        checked.value = new Set([...checked.value].filter((k) => !k.startsWith(prefix)));
        save();
    }

    const isChecked = (key: string) => checked.value.has(key);
    const doneIn = (guideId: string, list: Checklist) => list.items.filter((i) => checked.value.has(itemKey(guideId, list.id, i.id))).length;

    return { storageOk, isChecked, toggle, clear, doneIn };
}
