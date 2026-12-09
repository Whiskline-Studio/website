export type CommunityIcon = "bolt" | "book" | "gift";

export type CommunitySection = {
    id: string;
    /** Rota da página (ver communityLinks em config.ts). */
    to: string;
    /** Chaves de tradução do título e da descrição do card. */
    titleKey: string;
    descKey: string;
    icon: CommunityIcon;
    /** false = página ainda não implementada (card mostra "Em breve"). */
    ready: boolean;
};

// Seções exibidas no hub. O Studio é de uso interno e não aparece aqui.
export const communitySections: CommunitySection[] = [
    {
        id: "updates",
        to: "/community/logs",
        titleKey: "community.nav.updates",
        descKey: "community.sections.updates",
        icon: "bolt",
        ready: true,
    },
    {
        id: "archives",
        to: "/community/archives",
        titleKey: "community.nav.archives",
        descKey: "community.sections.archives",
        icon: "book",
        ready: false,
    },
    {
        id: "vault",
        to: "/community/vault",
        titleKey: "community.nav.vault",
        descKey: "community.sections.vault",
        icon: "gift",
        ready: false,
    },
];

/**
 * Projetos que participam do Community. Só estes aparecem no destaque e na biblioteca do hub.
 * Para incluir outro projeto, adicione uma linha com o `projectId` de src/data/projects.ts.
 * Vire `hasGuide` / `hasUpdates` para true quando o conteúdo estiver publicado.
 */
export type CommunityProject = {
    projectId: string;
    /** Projeto em destaque no topo do hub (use em apenas um). */
    featured?: boolean;
    hasGuide: boolean;
    hasUpdates: boolean;
};

export const communityProjects: CommunityProject[] = [
    { projectId: "tales-of-bloomrise", featured: true, hasGuide: false, hasUpdates: true },
    { projectId: "receyta"  , featured: true, hasGuide: false, hasUpdates: true },
];

// ---------------------------------------------------------------------------
// Manifest de devlogs (public/data/community/manifest.json)
// ---------------------------------------------------------------------------

export type LogLocale = "pt" | "en" | "es";

/** released = lançado · in_test = em testes · in_dev = em desenvolvimento */
export type LogStatus = "released" | "in_test" | "in_dev";

/** Todos os status, na ordem de exibição dos filtros. */
export const LOG_STATUSES: LogStatus[] = ["released", "in_test", "in_dev"];

/** Limite do resumo (também é o limite de texto das lojas). */
export const LOG_SUMMARY_MAX = 180;

export type LogTranslation = {
    title: string;
    /** Até LOG_SUMMARY_MAX caracteres. */
    summary: string;
    /** Changelog completo, um item por mudança. */
    changes: string[];
};

export type DevLog = {
    id: string;
    /** Mesmo id de src/data/projects.ts. */
    projectId: string;
    /** Opcional: nem todo log tem número de versão. */
    version?: string;
    /** Data ISO (AAAA-MM-DD). */
    date: string;
    status: LogStatus;
    /** pt é obrigatório e serve de fallback; en/es podem faltar. */
    pt: LogTranslation;
    en?: LogTranslation;
    es?: LogTranslation;
};

export type ManifestProject = {
    /** Mesmo id de src/data/projects.ts. */
    id: string;
};

/** Liga um projeto ao seu guia (public/data/community/guides/[projectId].json). */
export type ManifestGuide = {
    /** Mesmo id de src/data/projects.ts; também é o nome do arquivo do guia. */
    projectId: string;
    /** Mesmo `version` do guia (para saber se o progresso salvo precisa migrar). */
    version: number;
};

export type CommunityManifest = {
    /** Versão do schema do manifest. */
    version: number;
    /** Data ISO da última atualização do arquivo. */
    updatedAt: string;
    projects: ManifestProject[];
    logs: DevLog[];
    /** Guias disponíveis. Opcional: manifest sem este campo = nenhum projeto tem guia. */
    guides?: ManifestGuide[];
};

// ---------------------------------------------------------------------------
// Guias de bolso (public/data/community/guides/[projectId].json)
// ---------------------------------------------------------------------------

/** Texto trilíngue: pt é obrigatório e serve de fallback; en/es podem faltar. */
export type LocalizedText = Record<"pt", string> & Partial<Record<"en" | "es", string>>;

/** Tipos de categoria de um guia, na ordem de exibição. */
export const GUIDE_CATEGORY_KINDS = ["recipes", "items", "characters", "mechanics"] as const;
export type GuideCategoryKind = (typeof GUIDE_CATEGORY_KINDS)[number];

/**
 * ATENÇÃO: o progresso do jogador é salvo pelos `id` (de entradas e de itens de checklist).
 * Nunca mude um `id` já publicado: renomear o texto é seguro, trocar o `id` apaga o progresso.
 * Ao renomear/remover ids de propósito, suba o `version` do guia para migrar o progresso salvo.
 */
export type GuideEntry = {
    /** Estável e único dentro do guia (ex.: "receita-bolo-de-mel"). */
    id: string;
    name: LocalizedText;
    description?: LocalizedText;
};

export type GuideCategory = {
    /** Estável e único dentro do guia. */
    id: string;
    kind: GuideCategoryKind;
    title: LocalizedText;
    entries: GuideEntry[];
};

export type ChecklistItem = {
    /** Estável e único dentro do checklist. */
    id: string;
    label: LocalizedText;
    hint?: LocalizedText;
};

export type Checklist = {
    /** Estável e único dentro do guia. */
    id: string;
    title: LocalizedText;
    items: ChecklistItem[];
};

export type Guide = {
    /** Mesmo id de src/data/projects.ts (e do nome do arquivo). */
    projectId: string;
    /** Versão do conteúdo/ids do guia; suba ao renomear ou remover ids. */
    version: number;
    /** Data ISO da última atualização do arquivo. */
    updatedAt: string;
    categories: GuideCategory[];
    checklists: Checklist[];
};
