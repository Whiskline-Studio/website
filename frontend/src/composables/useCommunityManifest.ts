import { computed, ref } from "vue";
import {
    LOG_STATUSES,
    LOG_SUMMARY_MAX,
    type CommunityManifest,
    type DevLog,
    type LogLocale,
    type LogTranslation,
    type ManifestGuide,
    type ManifestProject,
} from "../data/community";
import { fetchJson, isRecord } from "../data/communityJson";
import { isWallpaper, type Wallpaper } from "../data/communityWallpapers";

// Único ponto que sabe de onde vêm os devlogs (hoje: JSON estático; ver issue #7).
const MANIFEST_URL = `${import.meta.env.BASE_URL}data/community/manifest.json`;

// Cache de módulo: o JSON é buscado uma vez e compartilhado entre as páginas.
const manifest = ref<CommunityManifest | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);
let inflight: Promise<void> | null = null;

function isTranslation(value: unknown): value is LogTranslation {
    return (
        isRecord(value) &&
        typeof value.title === "string" &&
        typeof value.summary === "string" &&
        Array.isArray(value.changes) &&
        value.changes.every((c) => typeof c === "string")
    );
}

function isDevLog(value: unknown): value is DevLog {
    if (!isRecord(value)) return false;
    return (
        typeof value.id === "string" &&
        typeof value.projectId === "string" &&
        typeof value.date === "string" &&
        !Number.isNaN(Date.parse(value.date)) &&
        (value.version === undefined || typeof value.version === "string") &&
        typeof value.status === "string" &&
        (LOG_STATUSES as string[]).includes(value.status) &&
        isTranslation(value.pt) &&
        (value.en === undefined || isTranslation(value.en)) &&
        (value.es === undefined || isTranslation(value.es))
    );
}

function isManifestProject(value: unknown): value is ManifestProject {
    return isRecord(value) && typeof value.id === "string";
}

function isManifestGuide(value: unknown): value is ManifestGuide {
    return isRecord(value) && typeof value.projectId === "string" && typeof value.version === "number";
}

function isManifest(value: unknown): value is CommunityManifest {
    return (
        isRecord(value) &&
        typeof value.version === "number" &&
        typeof value.updatedAt === "string" &&
        Array.isArray(value.projects) &&
        value.projects.every(isManifestProject) &&
        Array.isArray(value.logs) &&
        value.logs.every(isDevLog) &&
        (value.guides === undefined || (Array.isArray(value.guides) && value.guides.every(isManifestGuide))) &&
        (value.wallpapers === undefined || (Array.isArray(value.wallpapers) && value.wallpapers.every(isWallpaper)))
    );
}

// Só em dev: avisa resumos acima do limite (não bloqueia o carregamento).
function warnLongSummaries(logs: DevLog[]) {
    if (!import.meta.env.DEV) return;
    for (const log of logs) {
        for (const lang of ["pt", "en", "es"] as const) {
            const summary = log[lang]?.summary;
            if (summary && summary.length > LOG_SUMMARY_MAX) {
                console.warn(
                    `[Community] Resumo de "${log.id}" (${lang}) tem ${summary.length} caracteres; o limite é ${LOG_SUMMARY_MAX}.`
                );
            }
        }
    }
}

async function load(force = false): Promise<void> {
    if (inflight) return inflight;
    if (manifest.value && !force) return;

    loading.value = true;
    error.value = null;

    inflight = (async () => {
        try {
            const data = await fetchJson(MANIFEST_URL);
            if (!isManifest(data)) throw new Error("manifest inválido");
            warnLongSummaries(data.logs);
            manifest.value = data;
        } catch (e) {
            error.value = e instanceof Error ? e.message : "erro desconhecido";
        } finally {
            loading.value = false;
            inflight = null;
        }
    })();

    return inflight;
}

/** Texto do log no idioma pedido, com fallback para pt. */
export function localizedLog(log: DevLog, locale: LogLocale | null): LogTranslation {
    return (locale && log[locale]) || log.pt;
}

/**
 * Pergunta ao manifest se o projeto tem guia. Retorna `null` quando o manifest não pôde ser
 * carregado (aí quem chamou decide, ex.: tentar buscar o guia direto).
 */
export async function isGuideListed(projectId: string): Promise<boolean | null> {
    await load();
    if (!manifest.value) return null;
    return (manifest.value.guides ?? []).some((g) => g.projectId === projectId);
}

export function useCommunityManifest() {
    void load();

    // Mais recentes primeiro (datas ISO; empate mantém a ordem do arquivo)
    const logs = computed<DevLog[]>(() =>
        [...(manifest.value?.logs ?? [])].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    );
    const projects = computed<ManifestProject[]>(() => manifest.value?.projects ?? []);
    const guides = computed<ManifestGuide[]>(() => manifest.value?.guides ?? []);
    const wallpapers = computed<Wallpaper[]>(() => manifest.value?.wallpapers ?? []);

    return {
        logs,
        projects,
        guides,
        wallpapers,
        loading,
        error,
        /** Tenta carregar de novo (botão "tentar de novo" da UI). */
        reload: () => load(true),
    };
}
