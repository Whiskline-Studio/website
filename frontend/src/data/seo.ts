// Constantes de SEO compartilhadas (composable useSeo e config do sitemap/robots)
export const SITE_NAME = "Whiskline Studio";
export const SITE_URL = "https://whisklinestudio.com";
export const OG_IMAGE = `${SITE_URL}/og-banner.png`;

// Imagem de prévia social por página, gerada no build (scripts/ogImages.js): /og/<tipo>-<id>.jpg
export const ogImagePath = (kind: "projeto" | "guia" | "pagina", id: string) => `/og/${kind}-${id}.jpg`;

// Páginas fixas com arte própria (rota -> id da imagem). O Studio é interno (noindex) e fica de fora.
export const OG_PAGES: Record<string, string> = {
  "/sobre": "sobre",
  "/brand": "brand",
  "/community": "community",
  "/community/logs": "community-logs",
  "/community/archives": "community-archives",
  "/community/vault": "community-vault",
};
