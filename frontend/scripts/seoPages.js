// Prévia social por página (Open Graph) gerada no build.
// WhatsApp, LinkedIn e Discord não executam JavaScript: leem só o HTML estático. Por isso cada
// rota de projeto e de guia ganha o próprio index.html, com as meta tags já trocadas.
// O Vue Router assume normalmente depois de carregar (continua sendo o mesmo SPA).
import { projects } from '../src/data/projects.ts'
import { SITE_NAME, SITE_URL, OG_PAGES, ogImagePath } from '../src/data/seo.ts'
import pt from '../src/locales/pt.json' with { type: 'json' }

const escapeAttr = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const absoluteUrl = (path) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`)

// Troca o `content` de uma meta tag (ou o href de um link) já existente no index.html.
function setTag(html, selector, value) {
  const pattern = new RegExp(`(<(?:meta|link)\\s[^>]*${selector}[^>]*?(?:content|href)=")[^"]*(")`, 'i')
  return pattern.test(html) ? html.replace(pattern, `$1${escapeAttr(value)}$2`) : html
}

export function applyPageMeta(html, { title, description, url, image, imageAlt }) {
  let out = html
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
  out = setTag(out, 'name="description"', description)
  out = setTag(out, 'property="og:title"', title)
  out = setTag(out, 'property="og:description"', description)
  out = setTag(out, 'property="og:url"', url)
  out = setTag(out, 'property="og:image"', image)
  out = setTag(out, 'property="og:image:alt"', imageAlt)
  out = setTag(out, 'name="twitter:title"', title)
  out = setTag(out, 'name="twitter:description"', description)
  out = setTag(out, 'name="twitter:image"', image)
  out = setTag(out, 'rel="canonical"', url)
  return out
}

// cabe em 4 linhas da arte; acima disso usa só a primeira frase
const CARD_DESCRIPTION_MAX = 140
const firstSentence = (text) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text

// Páginas fixas (sobre, brand, community...): textos do pt.json, os mesmos que as views passam ao useSeo.
function staticPageMeta() {
  const c = pt.community
  const pages = {
    '/sobre': { title: pt.about.title, description: pt.aboutPage.metaDescription, label: 'SOBRE', cardTitle: pt.about.title },
    '/brand': { title: pt.brand.seoTitle, description: pt.brand.seoDescription, label: 'MARCA', cardTitle: pt.brand.seoTitle },
    '/community': { title: pt.seo.community.hub.title, description: pt.seo.community.hub.description, label: 'COMMUNITY', cardTitle: c.title },
    '/community/logs': { title: `${c.logs.title} | Community`, description: pt.seo.community.logs.description, label: 'COMMUNITY', cardTitle: c.logs.title },
    '/community/archives': { title: `${c.archives.title} | Community`, description: c.archives.subtitle, label: 'COMMUNITY', cardTitle: c.archives.title },
    '/community/vault': { title: `${c.vault.title} | Community`, description: pt.seo.community.vault.description, label: 'COMMUNITY', cardTitle: c.vault.title },
  }
  const meta = {}
  for (const [route, page] of Object.entries(pages)) {
    const file = ogImagePath('pagina', OG_PAGES[route])
    meta[route] = {
      title: `${page.title} | ${SITE_NAME}`, // igual ao useSeo: o nome do estúdio sempre é anexado
      description: page.description,
      url: `${SITE_URL}${route}`,
      image: `${SITE_URL}${file}`,
      imageAlt: page.cardTitle,
      card: { file, label: page.label, title: page.cardTitle, description: page.description.length <= CARD_DESCRIPTION_MAX ? page.description : firstSentence(page.description), accent: '#43CB9C', mascot: true },
    }
  }
  return meta
}

// rota -> meta da página (idioma padrão do site: pt). Rotas sem entrada usam a home.
export function pageMetaByRoute(guideProjectIds) {
  const meta = staticPageMeta()
  for (const project of projects) {
    const banner = absoluteUrl(project.bannerImage)
    const accent = project.accentColor.slice(0, 7)
    const { title, shortDescription } = project.pt
    meta[`/projeto/${project.id}`] = {
      title: `${title} | ${SITE_NAME}`,
      description: shortDescription,
      url: `${SITE_URL}/projeto/${project.id}`,
      image: `${SITE_URL}${ogImagePath('projeto', project.id)}`,
      imageAlt: title,
      card: { file: ogImagePath('projeto', project.id), label: 'PROJETO', title, description: shortDescription, accent, banner },
    }
    if (guideProjectIds.includes(project.id)) {
      meta[`/community/archives/${project.id}`] = {
        title: `${title} | Community | ${SITE_NAME}`,
        description: `Guia de bolso e checklists de ${title}: receitas, itens, personagens e mecânicas.`,
        url: `${SITE_URL}/community/archives/${project.id}`,
        image: `${SITE_URL}${ogImagePath('guia', project.id)}`,
        imageAlt: title,
        card: { file: ogImagePath('guia', project.id), label: 'GUIA DE BOLSO', title, description: shortDescription, accent, banner },
      }
    }
  }
  return meta
}
