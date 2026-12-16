# Whiskline — instruções para o Claude

Site do estúdio Whiskline ("Onde o Design encontra o Código"). O README.md tem a visão geral do projeto.

## Estrutura do repositório

- `frontend/` — site (Vue 3 + TypeScript + Vite + Tailwind). Rodar comandos npm **de dentro desta pasta**.
- `backend/` — API/servidor (stack ainda não definida; ver seção Backend).
- `brand-kit/` — material de marca (somente leitura, ver Regras de trabalho).

Dentro de `frontend/src/`: `components/`, `sections/`, `views/`, `composables/`, `stores/` (Pinia), `router/`, `data/`, `locales/`, `styles/`, `assets/`.

## Comandos

Atalhos na raiz (`package.json`): `npm run frontend` (dev server), `build`, `deploy`, `typecheck`, `test`, `install:all`.

Frontend (`cd frontend`):

- `npm install` — instala dependências
- `npm run dev` — servidor de desenvolvimento (Vite)
- `npm test` — testes unitários (Vitest) dos composables, em `src/composables/__tests__/`. Passam no CI.
- `npm run build` — build de produção em `frontend/dist`
- `npm run preview` — serve o build localmente
- `npm run deploy` — build + publica na branch `gh-pages`. **Só rodar se o usuário pedir.**
- Type-check: `npx vue-tsc --noEmit`. Deve passar sem erros (o CI também roda).
- Lint: `npm run lint` (ESLint; `lint:fix` corrige o que for automático). Erros bloqueiam o CI, e o número de avisos não pode passar do teto em `package.json` (`--max-warnings`): ao corrigir avisos, **baixe o teto**; nunca suba.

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

## Branches, PRs e o board

Automações do GitHub (`.github/workflows/`) movem os cards do Project "Website board" a partir do nome da branch e do PR.

- **Todo card começa numa branch nova:** ao pegar um card/issue, crie uma branch própria a partir da `main` (atualizada) antes de mexer em qualquer arquivo. Um card = uma branch = um PR. Nunca trabalhar direto na `main` nem reaproveitar a branch de outro card. Se não houver issue para o trabalho, peça ao usuário para criar o card antes.
- **Nome da branch:** `<tipo>/<nº da issue>-<descrição>`, em minúsculas (regex `^[a-z]+/([0-9]+)-`). Ex.: `feat/28-test-card`, `fix/12-corrige-menu`.
  - Errado: `feat/test-card` (sem número), `feat/28test` (sem `-` após o número), `Feat/28-x` (maiúscula), `feat-28-x` (sem `/`).
  - O número deve ser de uma issue que existe no repositório.
- **Ao criar a branch:** a issue vai para "In progress" e é atribuída a quem criou.
- **PR:** aberto vai para "In review"; rascunho, "In progress"; mergeado, "Deployed". Fechado sem merge não muda nada.
- **Qual card move:** o das issues ligadas ao PR (`Closes #N` no corpo); se não houver, o da issue do nome da branch; se nenhum dos dois, nada se move e nenhum card é criado. A automação nunca cria card para o PR.
- Use `Closes #N` no corpo do PR quando quiser que a issue feche sozinha no merge e apareça em "Development".
- Título do PR segue o padrão de commits (`feat:`, `fix:`, ...): as labels de tipo e de área saem dele e das pastas alteradas.
- **Label de área é obrigatória em toda issue**, porque as views do board filtram por ela: `area:frontend` (`frontend/`), `area:backend` (`backend/`) ou `area:ambiente` (CI, `.github/`, `.claude/` e ferramentas). Sem label de área o card não aparece em nenhuma view. Nos PRs a automação aplica a label sozinha pelas pastas alteradas.
- **Antes de abrir o PR:** `npm run typecheck` e `npm run build` precisam passar (o CI repete isso).
- **Corpo do PR** em português: o que mudou, como testar e `Closes #N`.
- **Code review:** qualquer pessoa da equipe pode mergear, mas o ideal é pelo menos uma revisão de outra pessoa antes. Quem abriu o PR não revisa o próprio.
- **Merge:** sempre **squash**. O título do PR vira a mensagem do commit na `main`, então ele precisa seguir o padrão (`feat: ...`). Apagar a branch depois do merge.
- O Claude não faz merge sem o usuário pedir.
- O CI (`ci.yml`) roda `npm run lint`, `vue-tsc --noEmit` e `npm run build` em PRs que mexem em `frontend/`. Outros checks: `pr-checks.yml` (título do PR, nome da branch e imagens novas) e `quality.yml` (knip bloqueia código/export sem uso; jscpd bloqueia duplicação acima de 3%).
- A página da issue no GitHub não atualiza sozinha: recarregue para ver o status novo.

## Convenções do frontend

- Vue 3 com Composition API e `<script setup lang="ts">`; TypeScript estrito, evitar `any`.
- Estilo com Tailwind (utility-first). Evitar CSS solto; estilos globais e animações ficam em `src/styles/`.
- Lógica reutilizável vai em `composables/` (prefixo `use`); estado global em `stores/` (Pinia).
- Dados estáticos (projetos, experimentos, config) ficam em `src/data/`, não dentro dos componentes.
- **Componentização:** o ESLint avisa quando um arquivo passa de 300 linhas, o template passa de 8 níveis de aninhamento ou a função passa de 120 linhas. Ao receber o aviso, extraia seções em componentes (`sections/` ou `components/`) ou lógica em `composables/`. Não adicione arquivos novos acima desses limites.
- Seguir o padrão dos componentes existentes (`BaseCard`, `ProjectCard`, `ExperimentCard`) antes de criar novos.

## Identidade visual

- Paleta "Carbono" e "Neo-Mint": tons escuros com acento mint, foco em contraste e legibilidade em baixa luminosidade.
- Estética tecnológica com glassmorphism (painéis de vidro, glow de fundo).
- Logos, ícones e cores oficiais estão em `brand-kit/01-press-kit/` (`paleta/cores.css` é a fonte das cores). Não inventar logos nem cores novas fora da paleta.

## Performance

- Animações e canvas não podem pesar a thread principal: usar `requestAnimationFrame`, pausar durante transições de página (já existe esse comportamento em `usePageTransition`) e respeitar `prefers-reduced-motion`.
- Rotas com `() => import(...)` e componentes não críticos com `defineAsyncComponent` (como em `router/index.ts` e `App.vue`). Libs pontuais (ex.: `emailjs`) entram por `import()` dinâmico, não no bundle principal.
- **Imagens:** só `.webp`, com largura no máximo 2x o tamanho exibido. Nada de PNG/JPG com mais de ~200 KB em `src/assets` ou `public` (exceções: `og-banner.png`, que precisa ser PNG para redes sociais, e `icons/apple-touch-icon.png`, porque o iOS exige PNG). Os arquivos finais de `public/data/community/wallpapers/original/` (download em alta do Vault, nunca carregados na página) podem chegar a 2,5 MB, sempre em `.webp`. Imagens fora da primeira dobra usam `loading="lazy"` e `decoding="async"`.
- **Fundos e animações CSS contínuas** devem pausar fora da tela com `useOffscreenPause` (`composables/`; a classe `is-offscreen` está em `styles/main.css`) e respeitar `prefers-reduced-motion`.
- Evitar `backdrop-filter` e blur grande (`blur-3xl`, `blur(80px)`...) sobre elementos em movimento: são o custo de GPU mais alto do site.
- Loops de `requestAnimationFrame` devem dormir quando não há nada a animar (ver `CustomCursor`) e listeners de scroll/mouse usam `{ passive: true }`.
- Não adicionar animações pesadas sem lazy-load.

## Skills e bibliotecas de UI

- **Skills globais** (instaladas em `~/.claude/skills` com `npx skills add -g`, valem para qualquer projeto): `design-taste-frontend` (Taste Skill, direção de design), `transitions-dev`, `transitions-polish` e `transitions-ui-generation` (transitions.dev, motion). Atualizar: `npx skills update -g`.
  - Elas orientam, não mandam: a paleta Carbono/Neo-Mint, o brand-kit e as regras de Performance acima têm prioridade sobre qualquer sugestão de skill.
  - Motion via skill deve respeitar `prefers-reduced-motion` e usar CSS/`requestAnimationFrame`, sem lib nova só para uma transição.
- **Vue Bits** (https://vue-bits.dev): não é pacote npm. Os componentes são copiados para o projeto, um a um, e cada um traz suas dependências (gsap, ogl, three...). Licença MIT + Commons Clause: pode usar no site, **não** pode redistribuir os componentes.
  - Adicionar só sob demanda: `npx shadcn@latest add https://vue-bits.dev/r/<Componente>.json` (ou `npx jsrepo add ...`), em uma branch/card próprio.
  - **Perguntar antes**, pois cada componente pode adicionar dependências. Conferir o peso no bundle, carregar com `defineAsyncComponent`, pausar fora da tela (`useOffscreenPause`) e respeitar `prefers-reduced-motion`. Backgrounds com shader/canvas (ogl, three) são pesados: usar com cautela.
  - Textos visíveis continuam vindo dos locales (nunca hardcoded no componente copiado).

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
