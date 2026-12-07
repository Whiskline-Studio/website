# WHISKLINE_CORE_OS // Plano de Arquitetura & Implementação
**Módulo:** Whiskline Community (`whisklinestudio.com/community`)  
**Abordagem:** Rota Nativa no Site Principal + PWA (Instalável no Celular) + Local-First  
**Idiomas:** Português (PT-BR) • English (EN) • Español (ES)  

---

## 1. Por que `whisklinestudio.com/community` (e não App Nativo / Subdomínio)

* **Zero Fricção de Acesso:** O jogador abre direto pelo navegador no PC ou celular sem precisar baixar APK ou passar por aprovação de loja.
* **Instalável como App (PWA):** Com `manifest.webmanifest` e Service Worker configurados para `/community`, quem quiser pode clicar em *"Adicionar à tela inicial"* e usar com o ícone do gato em tela cheia.
* **SEO & Identidade Unificada:** Soma autoridade direta ao domínio principal `whisklinestudio.com` e reaproveita 100% do design system `WHISKLINE_CORE_OS` (tema escuro, verde-água `#2DD4BF`, tipografia mono/sans e seletor de idiomas).
* **Manutenção Enxuta:** Um único repositório, um único deploy e compartilhamento direto dos dados dos projetos já exibidos no portfólio.

---

## 2. Direção Visual & Design System (`WHISKLINE_CORE_OS`)

* **Background Primário (`--bg-core`):** `#070A0D`
* **Painéis & Cards (`--bg-panel`):** `#0F1419` com borda `1px solid #1E293B`
* **Verde-Água Assinatura (`--accent-mint`):** `#2DD4BF` / `#34D399`
* **Texto Principal:** `#F8FAFC` | **Metadados / Mono:** `#94A3B8`
* **Badges de Status:**
  * `● RELEASED / READY`: `#34D399`
  * `● IN_TEST / BETA`: `#FBBF24`
  * `● IN_DEV / PROTOTYPE`: `#38BDF8` *(com aviso claro de que está em desenvolvimento e sujeito a ajustes/bugs)*
* **Navegação:** Integrado ao menu principal como `06nav.community` (ou destacado no header com badge `NEW`).

---

## 3. Arquitetura de Rotas & Dados (Web + Offline Cache)

```text
whisklinestudio.com/
├── /community                  # Hub principal (Mascote, Radar de Updates, Atalhos)
│   ├── /archives/[projectId]   # Guias offline e Checklists interativos por jogo/app
│   ├── /logs                   # Feed completo de Patch Notes bilíngues (PT / EN / ES)
│   ├── /vault                  # Cofre de Mimos (wallpapers oficiais) + Terminal de Bugs/Ideias
│   └── /studio                 # Modo Estúdio oculto (PIN local) para uso interno
└── /data/community/
    ├── manifest.json           # Índice versionado de projetos, logs e goodies
    └── guides/[projectId].json # Tabelas e checklists específicos por projeto
```

### 3.1 Persistência no Navegador (Local-First)
* **Progresso do Jogador (`localStorage` / `IndexedDB`):** Os checklists marcados pelo usuário (itens, conquistas, metas dos jogos) ficam salvos automaticamente no navegador do dispositivo sem exigir criação de conta.
* **Cache PWA (Service Worker):** Faz cache estático das páginas `/community/*` e dos JSONs de guias, permitindo que o jogador consulte tabelas e checklists mesmo sem internet.
* **Exportação/Backup de Progresso:** Botão rápido para exportar ou importar o progresso dos checklists em `.json` caso o usuário troque de aparelho.

---

## 4. Especificação Funcional por Seção

### 01 // COMMUNITY_HUB (`/community`)
* **Barra de Status OS:** `WHISKLINE_CORE_OS[+] // COMMUNITY_MODULE • ● ONLINE` + botão *"Instalar App (PWA)"* quando disponível.
* **Mascote Interativo:** O gato da Whiskline exibe dicas aleatórias dos jogos, curiosidades de desenvolvimento e reage ao clique.
* **Destaques Ativos:** Cards rápidos para a última atualização de jogo/app e acesso direto aos guias mais usados.

### 02 // ARCHIVES & GUIAS (`/community/archives/[project]`)
* **Guias de Bolso Pesquisáveis:** Tabelas leves com filtro instantâneo por texto/categoria (ex.: receitas, itens, personagens, mecânicas de *Tales of Bloomrise*).
* **Checklists Interativos:** Barra de progresso visual (`X / Y concluídos`) com salvamento local instantâneo.

### 03 // RADAR & PATCH NOTES (`/community/updates`)
* **Feed Bilíngue (PT-BR / EN / ES):** Sincronizado com o seletor de idioma do site.
* **Modo Leitura Rápida:** Alterna entre resumo curto (180 caracteres) e changelog completo com filtros por projeto e status.

### 04 // VAULT & TERMINAL (`/community/vault`)
* **Cofre de Mimos:** Wallpapers oficiais para desktop e mobile (com preview e download direto em alta resolução).
* **Terminal de Feedback:** Formulário leve integrado ao fluxo de contato já existente no site, categorizado por `[BUG_REPORT]`, `[SUGGESTION]` ou `[FEEDBACK]`, preenchendo automaticamente o projeto e o dispositivo/navegador.

### 05 // STUDIO_MODE (`/community/studio` — Uso Interno)
* Protegido por senha/PIN local no navegador.
* **Gerador de Patch Notes & Releases:** Você digita os tópicos brutos do update e a ferramenta formata automaticamente em PT-BR e EN, valida o limite de 180 caracteres para eventos de loja e gera o bloco JSON pronto para colar no `manifest.json` do site.

---

## 5. Roadmap de Implementação (4 Sprints)

### Sprint 1 — Estrutura & Identidade (`whisklinestudio.com/community`)
* [ ] Criar rota `/community` herdando o layout base, fontes, cores e sistema de tradução (`PT / EN / ES`) do site.
* [ ] Estruturar `/data/community/manifest.json` com os projetos ativos e primeiros patch notes.
* [ ] Adicionar link `06nav.community` na navegação principal do `WHISKLINE_CORE_OS`.

### Sprint 2 — Guias & Checklists Local-First
* [ ] Criar página `/community/archives/[projectId]` com busca instantânea em tabelas de guia.
* [ ] Implementar checklist interativo com persistência em `localStorage`/`IndexedDB` e barra de progresso.
* [ ] Adicionar opção de exportar/importar backup do progresso em JSON.

### Sprint 3 — Radar, Cofre de Mimos & PWA
* [ ] Implementar `/community/updates` com filtros por projeto e tags de status (*Lançado*, *Em testes*, *Em desenvolvimento*).
* [ ] Criar `/community/vault` com galeria de wallpapers oficiais e terminal de envio de bugs/sugestões.
* [ ] Configurar `manifest.webmanifest` e Service Worker para instalação como PWA no celular.

### Sprint 4 — Studio Mode (Produtividade Interna)
* [ ] Implementar `/community/studio` com acesso protegido.
* [ ] Construir o gerador de notas de atualização bilíngues + contador de 180 caracteres + exportação direta para o formato JSON do site.