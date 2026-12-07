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
        to: "/community/updates",
        titleKey: "community.nav.updates",
        descKey: "community.sections.updates",
        icon: "bolt",
        ready: false,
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
