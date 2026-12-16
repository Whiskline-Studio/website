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

// ---- Dados estruturados (JSON-LD) ----
// Só funções puras e `import type`: o scripts/seoPages.js também pode importar este arquivo no build.
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

type JsonLd = Record<string, unknown>;
type SchemaLocale = "pt" | "en" | "es";

export interface BreadcrumbItem {
  name: string;
  /** Caminho do site (ex.: /community/logs). */
  path: string;
}

/** BreadcrumbList: cada item recebe a URL absoluta; o último é a página atual. */
export function breadcrumbJsonLd(items: BreadcrumbItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

interface ProjectSchemaSource {
  id: string;
  link?: string;
  platform?: string;
  bannerImage: string;
  tags: string[];
  pt: { title: string; shortDescription: string; fullDescription: string };
  en: { title: string; shortDescription: string; fullDescription: string };
  es: { title: string; shortDescription: string; fullDescription: string };
}

const GAME_TAGS = ["mobile game", "pc game"];

/** Tipo schema.org do projeto, deduzido dos dados: jogo, app Android, software ou obra de design/site. */
function projectSchemaType(project: ProjectSchemaSource) {
  if (project.tags.some((tag) => GAME_TAGS.includes(tag.toLowerCase()))) return "VideoGame";
  if (project.platform === "Play Store") return "MobileApplication";
  if (project.platform === "Github") return "SoftwareApplication";
  return "CreativeWork";
}

/** JSON-LD da página de detalhe de um projeto, gerado só dos campos que existem em data/projects.ts. */
export function projectJsonLd(project: ProjectSchemaSource, locale: SchemaLocale = "pt"): JsonLd {
  const text = project[locale];
  const type = projectSchemaType(project);
  const url = `${SITE_URL}/projeto/${project.id}`;
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#project`,
    name: text.title,
    description: text.shortDescription,
    url,
    image: /^https?:\/\//.test(project.bannerImage) ? project.bannerImage : `${SITE_URL}${project.bannerImage}`,
    inLanguage: locale,
    keywords: project.tags.join(", "),
    publisher: { "@id": ORGANIZATION_ID },
  };
  if (project.link) data.sameAs = [project.link];
  if (project.platform === "Play Store") {
    data.operatingSystem = "Android";
    if (project.link) data.installUrl = project.link;
  }
  if (type === "SoftwareApplication" && project.platform === "Github") data.codeRepository = project.link;
  return data;
}
