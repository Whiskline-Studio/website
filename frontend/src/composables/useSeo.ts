import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { useRoute } from "vue-router";
import { useHead } from "@vueuse/head";
import { useTranslations } from "./useTranslations";
import { SITE_NAME, SITE_URL, OG_IMAGE, OG_PAGES, ogImagePath } from "../data/seo";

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
}

/**
 * Título, descrição, canonical, Open Graph e Twitter por página.
 * Reage à troca de idioma e à rota atual.
 */
export function useSeo(options: SeoOptions) {
  const route = useRoute();
  const { currentLocale } = useTranslations();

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

  useHead({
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
