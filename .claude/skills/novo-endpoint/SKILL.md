---
name: novo-endpoint
description: Cria ou altera um endpoint da API do Whiskline (Node + TypeScript, pasta backend/) com validação por schema, formato único de erro, testes, contrato documentado e consumo no frontend. Use ao adicionar ou mudar qualquer rota do backend.
---

# Novo endpoint

## 0. Antes de começar
- A stack é **Node + TypeScript**. Framework e hospedagem estão na issue #6: se `backend/` ainda não tiver projeto, ou a decisão não estiver no `CLAUDE.md` (seção Backend), **pare e pergunte**. Não escolha sozinho.
- Se o projeto já existir, siga a estrutura e o padrão das rotas que estão lá. Este guia não substitui o código.
- Há card para o trabalho? Sem card, use a skill `novo-card` (label `area:backend`).
- Dependência nova (framework, validador, testes): **pergunte antes** (CLAUDE.md).

## 1. Definir o contrato (antes do código)
Escreva e confirme com o usuário se algo não estiver na issue:
- método e caminho (`POST /feedback`, `GET /logs/:id`);
- campos de entrada: tipo, obrigatório, tamanho máximo, valores aceitos;
- resposta de sucesso e cada erro possível, com status;
- quem pode chamar (público ou só o time);
- quais dados são guardados ou repassados, e para onde.

## 2. Implementar
- **Schema único** para cada entrada (corpo, query e parâmetros): dele saem a validação em tempo de execução **e** o tipo TypeScript. Nada de `as Tipo` em dado vindo de fora, nada de `any`.
- Campos desconhecidos são rejeitados ou descartados, nunca repassados.
- Rota fina: lê, valida, chama a função de negócio e responde. A regra de negócio fica em função separada, testável sem servidor.
- **Um formato de erro para toda a API.** Se ainda não existir, proponha este e registre no `CLAUDE.md`:
```json
{ "error": { "code": "validation_error", "message": "...", "fields": { "message": "obrigatório" } } }
```
- Status: 400 entrada inválida, 401 sem credencial, 403 sem permissão, 404 não existe, 413 grande demais, 429 limite de envios. Entrada ruim **nunca** vira 500.
- Erro inesperado: registra no log do servidor e responde 500 genérico, sem stack trace nem detalhe interno.
- `code` é estável e em inglês: o frontend traduz a partir dele (pt, en, es). Não mostre `message` direto na tela.
- Chamada a serviço externo (e-mail, GitHub, banco): com timeout e com a falha tratada.
- Variável de ambiente nova: valide na inicialização e adicione em `backend/.env.example` sem o valor real.

## 3. Segurança
Rode a skill `checklist-seguranca-api` antes de considerar pronto.

## 4. Testar
Teste a rota sem abrir porta de rede quando o framework permitir. Mínimo:
- caminho feliz;
- campo obrigatório ausente, tipo errado e valor acima do limite;
- 401/403 em rota protegida;
- 429 em rota com limite;
- falha do serviço externo (sem vazar detalhe na resposta).

Testes não enviam e-mail, não criam issue e não tocam em banco de produção.

## 5. Documentar e ligar ao frontend
- Contrato no `CLAUDE.md` (seção Backend) ou no documento que ela indicar.
- No frontend: URL base por variável `VITE_*` (também em `frontend/.env.example`), chamada isolada num composable, estados de carregando, erro e "tentar de novo". Textos novos: skill `novo-texto-i18n`.
- Variável `VITE_*` vai para o navegador: **nunca** coloque segredo nela.

## 6. Fechar
Rode os testes e o type-check do backend (comandos no `backend/package.json`). Se mexeu no frontend, `npm run build`. Informe o que foi testado e o que não foi.
