<div align="center">

<img src="brand-kit/01-press-kit/logos/logo-horizontal.png" alt="Whiskline Studio" width="360" />

# Whiskline Studio

**Onde o Design encontra o Código.**

![Vue](https://img.shields.io/badge/Vue_3-42b883?logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-06b6d4?logo=tailwindcss&logoColor=white)

</div>

---

## 👀 Preview

<p align="center">
  <img src="brand-kit/01-press-kit/capturas-de-tela/01-home-desktop.png" alt="Home" width="100%" />
</p>

| Sobre | Portfólio |
| :---: | :---: |
| <img src="brand-kit/01-press-kit/capturas-de-tela/02-sobre-desktop.png" alt="Sobre" /> | <img src="brand-kit/01-press-kit/capturas-de-tela/03-portfolio-desktop.png" alt="Portfólio" /> |

| Labs | Contato |
| :---: | :---: |
| <img src="brand-kit/01-press-kit/capturas-de-tela/04-labs-desktop.png" alt="Labs" /> | <img src="brand-kit/01-press-kit/capturas-de-tela/05-contato-desktop.png" alt="Contato" /> |

<p align="center">
  <img src="brand-kit/01-press-kit/capturas-de-tela/06-home-mobile.png" alt="Home mobile" width="260" />
  &nbsp;&nbsp;
  <img src="brand-kit/01-press-kit/capturas-de-tela/07-portfolio-mobile.png" alt="Portfólio mobile" width="260" />
</p>

---

## 🚀 Como rodar

Requer [Node.js](https://nodejs.org) 18+.

```bash
git clone https://github.com/Whiskline-Studio/website.git
cd website/frontend
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção em `frontend/dist` |
| `npm run preview` | Serve o build localmente |
| `npm run deploy` | Build e publicação na branch `gh-pages` |

> O `backend/` ainda está em definição e não é necessário para rodar o site.

### 📲 Instalar como app

O site tem `manifest.webmanifest` e ícones em `frontend/public/` (ícones gerados do gato oficial do `brand-kit/`, com versão *maskable*). O nome e a descrição do manifest ficam em pt-BR, o idioma padrão do site, porque o manifest não é trilíngue.

Para testar, rode `npm run build && npm run preview` e abra a URL em HTTPS (ou `localhost`):

- **Chrome (desktop):** DevTools → Application → Manifest (sem erros) e o ícone de instalar na barra de endereço.
- **Chrome (Android):** menu ⋮ → "Instalar app" / "Adicionar à tela inicial"; abre em tela cheia, sem barra de endereço.
- **Safari (iOS):** Compartilhar → "Adicionar à Tela de Início"; usa o `apple-touch-icon`.
- **Lighthouse:** não deve apontar erros de manifest. O prompt automático de instalação só aparece depois do Service Worker (issue seguinte).

---

## 🛠️ Stack

- **Vue 3 (Composition API):** reatividade eficiente e arquitetura modular para sincronizar vários estados visuais ao mesmo tempo.
- **TypeScript:** tipagem estrita para manter o código seguro e escalável.
- **Vite:** dev server rápido e build enxuto.
- **Tailwind CSS:** design system *utility-first*, com glassmorphism e layouts responsivos de baixo peso.
- **Pinia + Vue Router:** estado global e navegação com transições entre páginas.
- **Canvas & JavaScript:** efeitos de fundo e partículas sem sobrecarregar a thread principal.

---

## ✨ Destaques

### 🎨 Design System
Paleta "Carbono" e "Neo-Mint", pensada para legibilidade e contraste em baixa luminosidade, com visual de interface tecnológica.

### 🌍 Multilíngue
Site disponível em **português, inglês e espanhol**.

### ⚡ Performance
- Carregamento assíncrono de componentes.
- Manipulação direta do DOM só quando necessário (via refs do Vue).
- Animações pausadas durante as transições de página.

### 🕵️ Interatividade oculta
Além da navegação visual, há uma camada de interação por comandos que permite explorar os "Labs" do estúdio de forma alternativa e técnica. Descubra como acessá-la. 😉

### 🔐 Studio (área interna)
A rota `/community/studio` (fora do menu, do sitemap e com `noindex`) reúne as ferramentas internas da equipe e pede um PIN de 4 a 8 dígitos.

> **Limitação de segurança:** o PIN é só uma barreira de conveniência, **não é segurança de verdade**. O site é estático: o código é público e o PIN (guardado como hash SHA-256 com salt no `localStorage`) pode ser lido ou apagado por qualquer pessoa no próprio navegador. Por isso o Studio **não contém nada sensível** e **nenhuma ferramenta grava em dados públicos**: elas só geram texto/JSON para copiar. A sessão fica no `sessionStorage` (expira ao fechar a aba) e há bloqueio de 60 s após 5 tentativas erradas.

---

## 📂 Organização do repositório

```text
├── frontend/              # Site (Vue 3 + Vite + Tailwind)
│   └── src/
│       ├── components/    # Componentes modulares e reutilizáveis
│       ├── sections/      # Seções das páginas (Hero, Sobre, Projetos...)
│       ├── views/         # Páginas principais
│       ├── composables/   # Lógica reutilizável
│       ├── locales/       # Traduções (pt, en, es)
│       ├── styles/        # Tema e animações globais
│       └── router/        # Navegação
├── backend/               # API/servidor (em definição)
└── brand-kit/             # Material de marca
```

---

## 🤝 Contribuindo

Os commits seguem o padrão `feat:`, `fix:`, `chore:` e `fixture:` (detalhes no [CLAUDE.md](CLAUDE.md)).

---

<p align="center">Feito com 💚 pela <strong>Whiskline Studio</strong></p>
