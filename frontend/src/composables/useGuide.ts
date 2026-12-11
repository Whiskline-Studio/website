import { computed, ref, toValue, type MaybeRefOrGetter, type Ref } from "vue";
import {
    GUIDE_CATEGORY_KINDS,
    type Checklist,
    type ChecklistItem,
    type Guide,
    type GuideCategory,
    type GuideEntry,
    type LocalizedText,
    type ProjectGuides,
} from "../data/community";
import { fetchJson, HttpError, isRecord } from "../data/communityJson";
import { isGuideListed } from "./useCommunityManifest";
import { useTranslations, type Locale } from "./useTranslations";

// loading = buscando · ready = guia carregado · none = o projeto não tem guia (não é erro) · error = falhou
type GuideStatus = "loading" | "ready" | "none" | "error";

type GuideState = { status: GuideStatus; data: ProjectGuides | null; error: string | null };

const GUIDES_URL = `${import.meta.env.BASE_URL}data/community/guides/`;
// projectId vira nome de arquivo: só aceita o formato dos ids de projects.ts
const PROJECT_ID = /^[a-z0-9][a-z0-9-]*$/;

// Cache de módulo: cada guia é buscado uma vez e compartilhado entre as páginas.
const cache = new Map<string, Ref<GuideState>>();
const inflight = new Map<string, Promise<void>>();

// ---- validação (JSON inválido nunca quebra a página: vira estado "error") ----

function isLocalizedText(value: unknown): value is LocalizedText {
    return (
        isRecord(value) &&
        typeof value.pt === "string" &&
        (value.en === undefined || typeof value.en === "string") &&
        (value.es === undefined || typeof value.es === "string")
    );
}

const isOptionalText = (value: unknown) => value === undefined || isLocalizedText(value);

/** Ids estáveis precisam ser strings não vazias e únicas (o progresso é salvo por eles). */
function hasUniqueIds(items: { id: string }[]): boolean {
    return new Set(items.map((i) => i.id)).size === items.length && items.every((i) => i.id !== "");
}

function isEntry(value: unknown): value is GuideEntry {
    return isRecord(value) && typeof value.id === "string" && isLocalizedText(value.name) && isOptionalText(value.description);
}

function isCategory(value: unknown): value is GuideCategory {
    return (
        isRecord(value) &&
        typeof value.id === "string" &&
        typeof value.kind === "string" &&
        (GUIDE_CATEGORY_KINDS as readonly string[]).includes(value.kind) &&
        isLocalizedText(value.title) &&
        Array.isArray(value.entries) &&
        value.entries.every(isEntry)
    );
}

function isChecklistItem(value: unknown): value is ChecklistItem {
    return isRecord(value) && typeof value.id === "string" && isLocalizedText(value.label) && isOptionalText(value.hint);
}

function isChecklist(value: unknown): value is Checklist {
    return (
        isRecord(value) &&
        typeof value.id === "string" &&
        isLocalizedText(value.title) &&
        Array.isArray(value.items) &&
        value.items.every(isChecklistItem) &&
        hasUniqueIds(value.items)
    );
}

function isGuide(value: unknown): value is Guide {
    if (!isRecord(value)) return false;
    if (
        typeof value.id !== "string" ||
        !isLocalizedText(value.title) ||
        (value.author !== undefined && typeof value.author !== "string") ||
        (value.sourceUrl !== undefined && !(typeof value.sourceUrl === "string" && value.sourceUrl.startsWith("https://"))) ||
        !Array.isArray(value.categories) ||
        !value.categories.every(isCategory) ||
        !Array.isArray(value.checklists) ||
        !value.checklists.every(isChecklist)
    ) {
        return false;
    }
    const categories = value.categories as GuideCategory[];
    const checklists = value.checklists as Checklist[];
    return hasUniqueIds(categories) && hasUniqueIds(checklists) && hasUniqueIds(categories.flatMap((c) => c.entries));
}

function isProjectGuides(value: unknown, projectId: string): value is ProjectGuides {
    if (!isRecord(value)) return false;
    if (
        value.projectId !== projectId ||
        typeof value.version !== "number" ||
        typeof value.updatedAt !== "string" ||
        Number.isNaN(Date.parse(value.updatedAt)) ||
        !Array.isArray(value.guides) ||
        value.guides.length === 0 ||
        !value.guides.every(isGuide)
    ) {
        return false;
    }
    return hasUniqueIds(value.guides as Guide[]);
}

// ---- carregamento ----

async function load(projectId: string, state: Ref<GuideState>): Promise<void> {
    state.value = { status: "loading", data: null, error: null };

    if (!PROJECT_ID.test(projectId)) {
        state.value = { status: "none", data: null, error: null };
        return;
    }

    try {
        // O manifest diz se o guia existe; assim não pedimos arquivos que não existem.
        // Sem manifest (falhou), tenta o arquivo direto e trata 404 como "sem guia".
        if ((await isGuideListed(projectId)) === false) {
            state.value = { status: "none", data: null, error: null };
            return;
        }
        const data = await fetchJson(`${GUIDES_URL}${projectId}.json`);
        if (!isProjectGuides(data, projectId)) throw new Error("guia inválido");
        state.value = { status: "ready", data, error: null };
    } catch (e) {
        if (e instanceof HttpError && e.status === 404) {
            state.value = { status: "none", data: null, error: null };
        } else {
            state.value = { status: "error", data: null, error: e instanceof Error ? e.message : "erro desconhecido" };
        }
    }
}

function request(projectId: string, force = false): Ref<GuideState> {
    let state = cache.get(projectId);
    if (!state) {
        state = ref<GuideState>({ status: "loading", data: null, error: null });
        cache.set(projectId, state);
        force = true;
    }
    if (force && !inflight.has(projectId)) {
        const pending = load(projectId, state).finally(() => inflight.delete(projectId));
        inflight.set(projectId, pending);
    }
    return state;
}

/** Texto no idioma pedido, com fallback para pt. */
export function localizedText(text: LocalizedText, locale: Locale | null): string {
    return (locale && text[locale]) || text.pt;
}

/** Guias de bolso de um projeto (aceita um id fixo, ref ou getter, ex.: `() => route.params.id`). */
export function useGuide(projectId: MaybeRefOrGetter<string>) {
    const { currentLocale } = useTranslations();
    const state = computed(() => request(toValue(projectId)).value);

    return {
        /** Guias do projeto (vazio enquanto carrega ou quando não há guia). */
        guides: computed(() => state.value.data?.guides ?? []),
        /** Versão dos ids do arquivo (o progresso salvo dos checklists usa ela). */
        version: computed(() => state.value.data?.version ?? 0),
        /** Data ISO da última atualização do arquivo. */
        updatedAt: computed(() => state.value.data?.updatedAt ?? ""),
        status: computed(() => state.value.status),
        loading: computed(() => state.value.status === "loading"),
        error: computed(() => state.value.error),
        /** true = o projeto não tem guia (estado normal, não é erro). */
        noGuide: computed(() => state.value.status === "none"),
        /** Texto no idioma atual do site, com fallback para pt. */
        text: (value: LocalizedText) => localizedText(value, currentLocale.value),
        /** Tenta carregar de novo (botão "tentar de novo" da UI). */
        reload: () => void request(toValue(projectId), true),
    };
}
