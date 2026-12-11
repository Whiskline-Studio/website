---
name: checklist-seguranca-api
description: Checklist de segurança e LGPD da API do Whiskline (rate limit, anti-spam, CORS, autenticação, segredos, logs e dados pessoais). Use antes de concluir qualquer mudança em backend/ que receba dados, exija login, guarde informação ou chame serviço externo, e ao revisar um PR do backend.
---

# Checklist de segurança da API

O repositório é **público**: tudo que for commitado pode ser lido por qualquer pessoa.

Para cada item, responda **ok**, **não se aplica** (diga o motivo) ou **falta**. Não marque ok sem ver no código ou num teste.

## Entrada
- Corpo, query e parâmetros validados por schema, no servidor. Validação no frontend não conta.
- Tamanho máximo do corpo na requisição e de cada texto e lista.
- Valores fechados (`category`, `status`, `locale`) conferidos contra a lista aceita.
- **SQL injection:** toda consulta com valor vindo de fora usa parâmetros (`?`, `$1`, `:nome`) ou o query builder/ORM. Nunca montar SQL com template string ou `+`. Isso vale também para `ORDER BY`, nomes de coluna e tabela, que não aceitam parâmetro: use lista fixa (allowlist). Busca com `LIKE`: escape `%` e `_` do termo. Procure no diff por `query(\`` e `' +`.
- Texto do usuário é dado: escape ao colocar em HTML, e-mail ou Markdown; remova quebras de linha antes de usar em assunto ou cabeçalho de e-mail.

## Abuso e spam (toda rota pública de escrita)
- Rate limit por IP, com resposta 429.
- Atrás de proxy, o IP vem do cabeçalho do **proxy confiável** configurado. Não confie em `X-Forwarded-For` enviado pelo cliente.
- Serverless ou mais de uma instância: contador em memória não funciona; use armazenamento compartilhado ou o limite da hospedagem.
- Honeypot no formulário; se preenchido, responda como sucesso e descarte.
- Captcha só se o spam persistir (dependência nova: pergunte).

## CORS e transporte
- Origem permitida: só o domínio do site (`https://whisklinestudio.com`), mais `localhost` apenas em desenvolvimento. Nunca `*`.
- CORS **não protege a API** de chamadas fora do navegador: autenticação e limites continuam obrigatórios.
- Só HTTPS em produção.

## Autenticação e autorização (middleware de rota)
- **Negar por padrão:** toda rota nova nasce protegida. Rota pública é exceção, declarada explicitamente (lista ou marcação), e não o contrário.
- A verificação roda como **middleware no servidor**, aplicado ao grupo de rotas ou ao plugin, não dentro de cada handler que alguém pode esquecer. Confira no diff que a rota nova está registrada **dentro** do grupo protegido quando for de escrita ou dado interno.
- O middleware valida a credencial **antes** do handler e do corpo ser processado. Ordem típica: CORS/limite de tamanho → autenticação → validação do schema → handler.
- Autorização separada da autenticação: estar logado não basta para tudo. Se houver papéis, confira o papel na rota.
- Não há middleware global que pule a checagem por caminho (ex.: `if (req.url.startsWith('/public'))` com prefixo frouxo). Confira que `/logs/:id` não escapa por `/logs/..` ou barra final.
- Sem credencial, rota protegida responde 401 (ou 403 se a credencial é válida, mas sem permissão). Teste cada rota protegida, não só uma.
- Toda rota de escrita interna exige credencial, conferida no servidor. O PIN do Studio é só do navegador e **não** protege a API.
- Credencial nunca vai para o frontend nem em variável `VITE_*`, nem na URL.
- Comparação de token em tempo constante (`crypto.timingSafeEqual`).
- Senha, se houver: hash com algoritmo próprio para senha, nunca texto puro.
- Teste automatizado que percorre as rotas protegidas e confirma 401/403 sem credencial. Uma lista de rotas esquecida no teste é um buraco silencioso: o teste deve falhar quando surgir rota nova não listada.

## Segredos e erros
- Segredos só em `.env` ou no cofre da hospedagem. `.env.example` sem valores reais.
- `git diff` sem token, chave, senha ou e-mail pessoal. Se um segredo já foi commitado, **avise**: precisa ser trocado, apagar o arquivo não basta.
- Resposta de erro sem stack trace, consulta SQL ou caminho de arquivo.

## Dados pessoais (LGPD)
- Colete só o que a issue pede. Liste o que é guardado, onde, por quanto tempo e como apagar.
- Logs sem corpo da mensagem, e-mail, token ou cabeçalho de autorização. IP só se necessário para o limite, e pelo menor tempo possível.
- **Feedback nunca vira issue no repositório público** com dado pessoal. Se a entrega for por issue, use repositório privado ou publique sem identificação, e neutralize `@menções`.
- Se a coleta mudar, avise para revisar o aviso de privacidade do site.

## Dependências
- `npm audit` no `backend/`; informe o que for alto ou crítico.
- `package-lock.json` commitado.

## Relatório
Termine listando o que **falta**, do mais grave ao menos grave, e o que não deu para verificar. Para uma análise do diff, rode também `/security-review`.
