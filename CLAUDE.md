# Whiskline — instruções para o Claude

Site do estúdio Whiskline ("Onde o Design encontra o Código"). O README.md tem a visão geral do projeto.

## Estrutura do repositório

- `frontend/` — site (Vue 3 + TypeScript + Vite + Tailwind). Rodar comandos npm **de dentro desta pasta**.
- `backend/` — API/servidor (stack ainda não definida; ver seção Backend).
- `brand-kit/` — material de marca (somente leitura, ver Regras de trabalho).

Dentro de `frontend/src/`: `components/`, `sections/`, `views/`, `composables/`, `stores/` (Pinia), `router/`, `data/`, `locales/`, `styles/`, `assets/`.

## Comandos

Frontend (`cd frontend`):

- `npm install` — instala dependências
- `npm run dev` — servidor de desenvolvimento (Vite)
- `npm run build` — build de produção em `frontend/dist`
- `npm run preview` — serve o build localmente
- `npm run deploy` — build + publica na branch `gh-pages`. **Só rodar se o usuário pedir.**
- Type-check: `npx vue-tsc --noEmit`. Há um erro conhecido em `src/main.ts` (`null` não atribuível a `Locale`); não corrigir sem pedido.

Backend: definir aqui quando existir.

## Idioma

- Comunicação com o usuário, README e comentários: português.
- Textos do site são trilíngues (`pt`, `en`, `es`) em `frontend/src/locales/*.json`. Nunca escrever texto visível hardcoded em componentes: adicionar a chave nos **três** arquivos e usar `useTranslations`.
- Mensagens de commit: em português.

## Padrão de commits

Toda mensagem de commit começa com um destes prefixos, seguido de `:` e uma descrição curta:

| Prefixo    | Quando usar                                                      |
| ---------- | ---------------------------------------------------------------- |
| `feat:`    | Nova funcionalidade ou melhoria visível                          |
| `fix:`     | Correção de bug                                                  |
| `chore:`   | Manutenção, configuração, dependências, refatoração, organização |
| `fixture:` | Dados de exemplo, mocks e seeds                                  |

- Formato: `prefixo: descrição` — minúsculas, imperativo, sem ponto final (ex.: `feat: adiciona formulário de contato`).
- Um commit = um propósito; não misturar prefixos.
- Área opcional no texto: `feat: frontend - ...` / `fix: backend - ...`.
- Não usar outros prefixos.

## Convenções do frontend

- Vue 3 com Composition API e `<script setup lang="ts">`; TypeScript estrito, evitar `any`.
- Estilo com Tailwind (utility-first). Evitar CSS solto; estilos globais e animações ficam em `src/styles/`.
- Lógica reutilizável vai em `composables/` (prefixo `use`); estado global em `stores/` (Pinia).
- Dados estáticos (projetos, experimentos, config) ficam em `src/data/`, não dentro dos componentes.
- Seguir o padrão dos componentes existentes (`BaseCard`, `ProjectCard`, `ExperimentCard`) antes de criar novos.

## Identidade visual

- Paleta "Carbono" e "Neo-Mint": tons escuros com acento mint, foco em contraste e legibilidade em baixa luminosidade.
- Estética tecnológica com glassmorphism (painéis de vidro, glow de fundo).
- Logos, ícones e cores oficiais estão em `brand-kit/01-press-kit/` (`paleta/cores.css` é a fonte das cores). Não inventar logos nem cores novas fora da paleta.

## Performance

- Animações e canvas não podem pesar a thread principal: usar `requestAnimationFrame`, pausar durante transições de página (já existe esse comportamento em `usePageTransition`) e respeitar `prefers-reduced-motion`.
- Carregar componentes e rotas de forma assíncrona (lazy-load) quando forem pesados.
- Imagens novas em `.webp` e otimizadas.
- Não adicionar animações pesadas sem lazy-load.

## Easter eggs / interações ocultas

O site tem uma camada de interação por comandos (CLI: `WhisklineCLI.vue`) para explorar os "Labs", além do mascote (`MascotCat`, `MascotGuide`, `useMascot`) e do cursor customizado (`CustomCursor`). São recursos intencionais: não remover nem quebrar ao refatorar, e manter funcionando ao mexer em rotas, navbar ou transições.

## Backend

- Stack, estrutura de pastas, padrão de API (REST?), banco e autenticação: **a definir**.
- Quando definido, documentar aqui também: como o frontend consome a API (variável de ambiente com a URL base, CORS) e como rodar localmente.
- Segredos só em `.env` (ignorado pelo git); manter `backend/.env.example` atualizado.

## Regras de trabalho

- Não fazer commit nem push sem o usuário pedir.
- Não modificar `brand-kit/`.
- Nunca commitar `.env` ou credenciais.
- Perguntar antes de adicionar dependências novas.
- Confirmar antes de ações difíceis de reverter (deploy, apagar arquivos, reescrever histórico).
- Ao terminar mudanças no frontend, validar com `npm run build`.
