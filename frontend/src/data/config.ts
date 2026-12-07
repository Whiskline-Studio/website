export type NavLink = {
    href: string;
    labelKey: string;
    /** Rota (em vez de âncora da home). Quando definido, o item navega via router-link. */
    to?: string;
    /** Chave de tradução do badge exibido ao lado do item. */
    badgeKey?: string;
};

/**
 * Feature flag do módulo Community. Desligada por padrão: sem a rota, sem item de menu.
 * Ligue com VITE_COMMUNITY_ENABLED=true (lido no build) quando for lançar.
 */
export const communityEnabled = import.meta.env.VITE_COMMUNITY_ENABLED === "true";

export const navLinks: NavLink[] = [
    { href: "home", labelKey: "nav.home" },
    { href: "sobre", labelKey: "nav.about" },
    { href: "portfolio", labelKey: "nav.portfolio" },
    { href: "labs", labelKey: "nav.labs" },
    { href: "contato", labelKey: "nav.contact" },
    ...(communityEnabled
        ? [{ href: "community", labelKey: "nav.community", to: "/community", badgeKey: "nav.new" }]
        : []),
];

/**
 * Navegação interna do módulo Community (subpáginas /community/*).
 * O Studio (/community/studio) é de uso interno e não entra na navbar pública.
 */
export const communityLinks: NavLink[] = [
    { href: "hub", labelKey: "community.nav.hub", to: "/community" },
    { href: "archives", labelKey: "community.nav.archives", to: "/community/archives" },
    { href: "updates", labelKey: "community.nav.updates", to: "/community/updates" },
    { href: "vault", labelKey: "community.nav.vault", to: "/community/vault" },
];
