import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { useRoute } from "vue-router";
import { useHead } from "@vueuse/head";
import { useTranslations } from "./useTranslations";
import { SITE_NAME, SITE_URL, OG_IMAGE, OG_PAGES, ogImagePath, breadcrumbJsonLd, type BreadcrumbItem } from "../data/seo";

const OG_LOCALES = { pt: "pt_BR", en: "en_US", es: "es_ES" } as const;

interface SeoOptions {
  /** Título da página (o nome do estúdio é anexado, a menos que `raw` seja true). */
  title: MaybeRefOrGetter<string>;
  description: MaybeRefOrGetter<string>;
  /** Usa o título exatamente como veio (ex.: home). */
  raw?: boolean;
  /** Imagem da prévia social (URL absoluta ou caminho do site). Padrão: og-banner. */
  image?: MaybeRefOrGetter<string | undefined>;
  /** Páginas que não devem aparecer no Google (404 etc.). */
  noindex?: boolean;
  /** Trilha depois de "Início", virando o BreadcrumbList. O item sem `path` é a página atual. Omitir = sem breadcrumb. */
  breadcrumb?: MaybeRefOrGetter<Array<Omit<BreadcrumbItem, "path"> & { path?: string }>>;
  /** Dados estruturados extras da página (ex.: o VideoGame do projeto). */
  jsonLd?: MaybeRefOrGetter<Record<string, unknown> | undefined>;
}

// "<" escapado: o JSON nunca consegue fechar a tag <script>
const serialize = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/**
 * Título, descrição, canonical, Open Graph e Twitter por página.
 * Reage à troca de idioma e à rota atual.
 */
export function useSeo(options: SeoOptions) {
  const route = useRoute();
  const { t, currentLocale } = useTranslations();

  const title = computed(() => {
    const value = toValue(options.title);
    return options.raw ? value : `${value} | ${SITE_NAME}`;
  });
  const description = computed(() => toValue(options.description));
  // sem query nem hash: ?guia=...&aba=... não vira página duplicada
  const url = computed(() => (route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path.replace(/\/$/, "")}`));
  const image = computed(() => {
    const pageId = OG_PAGES[route.path.replace(/\/$/, "")];
    const value = toValue(options.image) ?? (pageId ? ogImagePath("pagina", pageId) : undefined);
    if (!value) return OG_IMAGE;
    return /^https?:\/\//.test(value) ? value : `${SITE_URL}${value}`;
  });
  const locale = computed(() => OG_LOCALES[currentLocale.value ?? "pt"]);

  const scripts = computed(() => {
    const list: string[] = [];
    const trail = toValue(options.breadcrumb);
    if (trail) {
      const currentPath = url.value.slice(SITE_URL.length) || "/";
      const items = trail.map((item) => ({ name: item.name, path: item.path ?? currentPath }));
      list.push(serialize(breadcrumbJsonLd([{ name: t("nav.home"), path: "/" }, ...items])));
    }
    const extra = toValue(options.jsonLd);
    if (extra) list.push(serialize(extra));
    return list.map((json, index) => ({ type: "application/ld+json", key: `ld-${index}`, innerHTML: json }));
  });

  useHead({
    script: scripts,
    title,
    link: [{ rel: "canonical", href: url }],
    meta: [
      { name: "description", content: description },
      { name: "robots", content: options.noindex ? "noindex, nofollow" : "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: locale },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:image", content: image },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
  });
}
