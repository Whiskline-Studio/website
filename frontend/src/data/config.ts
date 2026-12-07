export type NavLink = {
    href: string;
    labelKey: string;
    /** Rota (em vez de âncora da home). Quando definido, o item navega via router-link. */
    to?: string;
    /** Chave de tradução do badge exibido ao lado do item. */
    badgeKey?: string;
};

export const navLinks: NavLink[] = [
    { href: "home", labelKey: "nav.home" },
    { href: "sobre", labelKey: "nav.about" },
    { href: "portfolio", labelKey: "nav.portfolio" },
    { href: "labs", labelKey: "nav.labs" },
    { href: "contato", labelKey: "nav.contact" },
    { href: "community", labelKey: "nav.community", to: "/community", badgeKey: "nav.new" },
];