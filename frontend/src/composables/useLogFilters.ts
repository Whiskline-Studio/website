import { computed, ref, watch, type Ref } from "vue";
import { useRoute, useRouter, type LocationQueryValue } from "vue-router";
import { LOG_STATUSES, type DevLog, type LogStatus } from "../data/community";
import { localizedLog } from "./useCommunityManifest";
import type { Locale } from "./useTranslations";

export type LogViewMode = "quick" | "full";

const MODE_KEY = "community-log-mode";

// sem acento e sem maiúsculas: "Flor" acha "flora", "floração"...
const normalize = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const first = (value: LocationQueryValue | LocationQueryValue[] | undefined) =>
    (Array.isArray(value) ? value[0] : value) ?? "";

const parseStatus = (value: string): LogStatus | "" =>
    (LOG_STATUSES as string[]).includes(value) ? (value as LogStatus) : "";

function readMode(): LogViewMode {
    try {
        return localStorage.getItem(MODE_KEY) === "full" ? "full" : "quick";
    } catch {
        return "quick";
    }
}

/**
 * Filtros do feed de devlogs: projeto, status e busca (refletidos na URL: ?projeto=&status=&q=)
 * e o modo de leitura (rápida × completa, salvo no localStorage).
 * Tudo roda no cliente sobre a lista já carregada, sem novo fetch.
 */
export function useLogFilters(
    logs: Ref<DevLog[]>,
    locale: Ref<Locale | null>,
    projectName: (projectId: string) => string = (id) => id,
) {
    const route = useRoute();
    const router = useRouter();

    const project = ref(first(route.query.projeto));
    const status = ref<LogStatus | "">(parseStatus(first(route.query.status)));
    const query = ref(first(route.query.q));
    const mode = ref<LogViewMode>(readMode());

    // estado -> URL (replace: filtrar não enche o histórico)
    watch([project, status, query], () => {
        const next = { ...route.query };
        const apply = (key: string, value: string) => (value ? (next[key] = value) : delete next[key]);
        apply("projeto", project.value);
        apply("status", status.value);
        apply("q", query.value.trim());
        if (JSON.stringify(next) !== JSON.stringify(route.query)) void router.replace({ query: next, hash: route.hash });
    });

    // URL -> estado (botão voltar/avançar ou link colado na mesma página)
    watch(
        () => route.query,
        (q) => {
            project.value = first(q.projeto);
            status.value = parseStatus(first(q.status));
            query.value = first(q.q);
        },
    );

    watch(mode, (value) => {
        try {
            localStorage.setItem(MODE_KEY, value);
        } catch {
            /* modo privado: a preferência só não persiste */
        }
    });

    // texto pesquisável de cada log no idioma ativo (refeito só ao trocar idioma ou dados)
    const haystacks = computed(() => {
        const map = new Map<string, string>();
        for (const log of logs.value) {
            const text = localizedLog(log, locale.value);
            map.set(
                log.id,
                normalize([text.title, text.summary, ...text.changes, log.version ?? "", projectName(log.projectId)].join(" ")),
            );
        }
        return map;
    });

    const filtered = computed(() => {
        const needle = normalize(query.value.trim());
        return logs.value.filter(
            (log) =>
                (!project.value || log.projectId === project.value) &&
                (!status.value || log.status === status.value) &&
                (!needle || haystacks.value.get(log.id)?.includes(needle)),
        );
    });

    /** Projetos que têm ao menos um log (opções do filtro). */
    const projectIds = computed(() => [...new Set(logs.value.map((log) => log.projectId))]);

    const hasFilters = computed(() => !!(project.value || status.value || query.value.trim()));

    const clear = () => {
        project.value = "";
        status.value = "";
        query.value = "";
    };

    return { project, status, query, mode, filtered, projectIds, hasFilters, clear };
}
