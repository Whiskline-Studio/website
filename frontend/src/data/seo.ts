// Constantes de SEO compartilhadas (composable useSeo e config do sitemap/robots)
export const SITE_NAME = "Whiskline Studio";
export const SITE_URL = "https://whisklinestudio.com";
export const OG_IMAGE = `${SITE_URL}/og-banner.png`;

// Imagem de prévia social por página, gerada no build (scripts/ogImages.js): /og/<tipo>-<id>.jpg
export const ogImagePath = (kind: "projeto" | "guia", id: string) => `/og/${kind}-${id}.jpg`;
