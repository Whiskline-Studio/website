---
name: abrir-pr
description: Checklist e texto para abrir um PR no projeto Whiskline - roda lint, type-check e build, confere título e branch no padrão e monta a descrição em português com Closes #N. Use quando o usuário pedir para abrir/preparar um PR.
---

# Abrir PR

## 1. Validar (de dentro de `frontend/`)
```
npm run lint          # 0 erros; avisos não podem passar do teto de --max-warnings
npx vue-tsc --noEmit
npm run build
npx --yes knip@5 --no-progress
npx --yes jscpd@4 src --min-lines 8 --min-tokens 70 --threshold 3 --reporters console --ignore "**/locales/**,**/data/**"
```
Tudo precisa passar: o CI repete e bloqueia o PR. Se corrigiu avisos de lint, **baixe** o `--max-warnings` em `frontend/package.json` (nunca suba).

## 2. Conferir padrões
- **Branch** `<tipo>/<nº>-<descrição>` (sem isso o card não se move).
- **Título** `feat: ...`, `fix: ...`, `chore: ...` ou `fixture: ...` (vira a mensagem do squash). Minúsculas, imperativo, sem ponto final.
- Imagens novas só `.webp` e até 200 KB.
- Um PR = um card = um propósito.

## 3. Descrição (português)
```markdown
Closes #N

## O que mudou
- ...

## Como testar
1. ...

## Fora do escopo
- ...
```
Termine a descrição com a linha de atribuição que o ambiente indicar.

## 4. Regras
- Só faça commit/push/PR se o usuário pediu. Merge: **nunca** sem o usuário pedir; quando ele pedir, é **squash**.
- Code review: o ideal é outra pessoa revisar; quem abriu não revisa o próprio PR.
- Depois do push, a página da issue no GitHub só atualiza ao recarregar.
