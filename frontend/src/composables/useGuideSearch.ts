import { computed, onScopeDispose, ref, watch, type Ref } from "vue";
import { useRoute, type LocationQueryValue } from "vue-router";
import type { Guide, GuideCategory, GuideCategoryKind } from "../data/community";
import { localizedText } from "./useGuide";
import type { Locale } from "./useTranslations";

export type GuideSortKey = "name" | "category";
export type GuideSortDir = "asc" | "desc";

export type GuideRow = {
    id: string;
    name: string;
    description: string;
    categoryId: string;
    categoryTitle: string;
    kind: GuideCategoryKind;
};

const DEBOUNCE_MS = 150;

// sem acento e sem maiúsculas: "pocao" acha "Poção"
const normalize = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const first = (value: LocationQueryValue | LocationQueryValue[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

/**
 * Busca, filtro por categoria e ordenação das entradas de um guia.
 * `term` e `category` (os que valem para a URL: ?q=&cat=) começam do que já está na query string.
 * Quem usa a composable sincroniza a URL (a página já escreve ?guia= e ?aba=, e um só dono evita corrida).
 * Roda no cliente sobre o guia já carregado; ao trocar o idioma, os textos pesquisáveis são refeitos
 * e a busca continua a mesma.
 */
export function useGuideSearch(guide: Ref<Guide | undefined>, locale: Ref<Locale | null>) {
    const route = useRoute();

    /** Texto digitado no campo (atualiza a cada tecla). */
    const input = ref(first(route.query.q));
    /** Texto aplicado ao filtro: o `input` com debounce curto, para não refiltrar a cada tecla. */
    const term = ref(input.value.trim());
    const requestedCategory = ref(first(route.query.cat));
    const sortKey = ref<GuideSortKey | null>(null);
    const sortDir = ref<GuideSortDir>("asc");

    let timer: ReturnType<typeof setTimeout> | undefined;
    watch(input, (value) => {
        clearTimeout(timer);
        timer = setTimeout(() => (term.value = value.trim()), DEBOUNCE_MS);
    });
    onScopeDispose(() => clearTimeout(timer));

    const categories = computed(() => guide.value?.categories ?? []);
    // categoria inexistente neste guia (link velho, outro guia) vale como "todas"
    const category = computed({
        get: () => (categories.value.some((c) => c.id === requestedCategory.value) ? requestedCategory.value : ""),
        set: (value: string) => (requestedCategory.value = value),
    });

    // linhas e texto pesquisável (refeitos só ao trocar o guia ou o idioma)
    const rows = computed<GuideRow[]>(() =>
        categories.value.flatMap((c) =>
            c.entries.map((entry) => ({
                id: entry.id,
                name: localizedText(entry.name, locale.value),
                description: entry.description ? localizedText(entry.description, locale.value) : "",
                categoryId: c.id,
                categoryTitle: localizedText(c.title, locale.value),
                kind: c.kind,
            })),
        ),
    );
    const haystacks = computed(() => new Map(rows.value.map((r) => [r.id, normalize(`${r.name} ${r.description} ${r.categoryTitle}`)])));

    const filtered = computed(() => {
        const needle = normalize(term.value);
        return rows.value.filter((r) => (!category.value || r.categoryId === category.value) && (!needle || haystacks.value.get(r.id)?.includes(needle)));
    });

    const sorted = computed(() => {
        const key = sortKey.value;
        if (!key) return filtered.value;
        const collator = new Intl.Collator(locale.value ?? "pt", { sensitivity: "base", numeric: true });
        const sign = sortDir.value === "asc" ? 1 : -1;
        const pick = (r: GuideRow) => (key === "name" ? r.name : r.categoryTitle);
        return [...filtered.value].sort((a, b) => sign * collator.compare(pick(a), pick(b)));
    });

    /** Clique no cabeçalho: crescente, depois decrescente, depois a ordem original do guia. */
    const toggleSort = (key: GuideSortKey) => {
        if (sortKey.value !== key) {
            sortKey.value = key;
            sortDir.value = "asc";
        } else if (sortDir.value === "asc") {
            sortDir.value = "desc";
        } else {
            sortKey.value = null;
        }
    };

    const hasFilters = computed(() => !!(term.value || category.value));
    const clear = () => {
        clearTimeout(timer);
        input.value = "";
        term.value = "";
        requestedCategory.value = "";
    };

    /** Título da categoria no idioma atual (chips do filtro). */
    const categoryTitle = (c: GuideCategory) => localizedText(c.title, locale.value);

    return { input, term, category, categories, categoryTitle, filtered: sorted, total: computed(() => rows.value.length), sortKey, sortDir, toggleSort, hasFilters, clear };
}
