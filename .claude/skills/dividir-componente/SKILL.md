---
name: dividir-componente
description: Divide uma view ou componente grande do site Whiskline em componentes e composables menores, guiado pelos avisos do ESLint (max-lines, max-template-depth, complexity). Use quando o lint apontar arquivo grande ou quando o usuário pedir para componentizar.
---

# Dividir componente

Limites (avisos do ESLint): arquivo > 300 linhas, template > 8 níveis, função > 120 linhas, > 8 props, complexidade > 15.

1. **Medir:** `cd frontend && npx eslint src/views/AboutView.vue` (ou o arquivo alvo). Veja quais regras disparam.
2. **Achar as emendas:** blocos do template com cara de seção (cabeçalho comentado, `v-for` de cards, grupos que mexem em estado próprio). Cada um vira um componente.
3. **Onde colocar:** seções de página em `src/sections/`; peças reutilizáveis em `src/components/`; lógica reutilizável em `src/composables/use...`; dados estáticos em `src/data/`. Siga o padrão de `BaseCard`, `ProjectCard`, `ExperimentCard`.
4. **Extrair sem mudar o visual:** mesmas classes Tailwind, mesma ordem de elementos, mesmas animações. Props tipadas (`defineProps<{...}>()`), textos continuam em `t(...)` (nada hardcoded).
5. **Não quebrar:** CLI, mascote e cursor; refs usadas por `useAnimateOnScroll`/`IntersectionObserver` precisam ir junto com o elemento.
6. **Validar:** `npm run lint`, `npx vue-tsc --noEmit`, `npm run build`, e abrir a página (`/run`) para conferir que ficou igual.
7. **Baixar o teto:** se o número de avisos caiu, reduza `--max-warnings` em `frontend/package.json` para o novo total. Nunca suba.
8. Um componente grande por card/PR; não misture refatoração com mudança de comportamento.
