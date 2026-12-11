---
name: novo-card
description: Começa o trabalho em um card do projeto Whiskline - confere a issue, cria a branch no padrão <tipo>/<nº>-<descrição> a partir da main atualizada e dá push para o card ir a "In progress". Use ao iniciar qualquer tarefa nova ou quando o usuário disser "pega o card #N".
---

# Novo card

Todo card começa numa branch nova. Nunca trabalhar na `main` nem reaproveitar a branch de outro card.

1. **Issue existe?** `gh issue view <N> --json number,title,state`.
   - Se não houver issue, peça ao usuário o título e crie com `gh issue create --title "..." --label "area:frontend"` (ou `area:backend`, ou `area:ambiente`). **A label de área é obrigatória**: as views do board (Frontend/Backend/Ambiente) filtram por ela, e sem ela o card não aparece em nenhuma. Pode somar `chore`/`bug`/`enhancement`, mas nunca no lugar da área.
   - `area:frontend`: código em `frontend/`. `area:backend`: código em `backend/`.
   - `area:ambiente`: CI, workflows (`.github/`), skills (`.claude/`) e ferramentas do projeto.
2. **Árvore limpa?** `git status --short`. Se houver mudanças soltas, pare e pergunte o que fazer (não misturar com o card novo).
3. **Atualiza a main:** `git checkout main && git pull --ff-only`.
4. **Cria a branch:** `git checkout -b <tipo>/<N>-<descrição-em-minúsculas-com-hifens>`.
   - Tipo: `feat`, `fix`, `chore` ou `fixture` (mesmo critério dos commits).
   - Regex que a automação exige: `^[a-z]+/([0-9]+)-`. Exemplos: `feat/28-test-card`, `fix/12-corrige-menu`.
5. **Push:** `git push -u origin <branch>`. É o push que dispara a automação: a issue vai para "In progress" e é atribuída a quem criou.
6. Confirme no board (`gh issue view <N> --json projectItems`) e comece o trabalho.

Não faça commit nem push de código sem o usuário pedir (CLAUDE.md). O push inicial da branch vazia é parte deste passo.
