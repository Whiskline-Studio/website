---
name: checklist-performance
description: Checklist de performance do site Whiskline para usar ao adicionar imagem, animação, fundo, canvas, rota ou biblioteca nova. Aplica as regras da seção Performance do CLAUDE.md. Use antes de concluir qualquer mudança visual.
---

# Checklist de performance

**Imagem nova**
- Converta para `.webp` (largura no máximo 2x o tamanho exibido, até ~200 KB). Exceção: `og-banner.png`.
```
python - <<'PY'
from PIL import Image, ImageOps
src, dst, maxw = 'entrada.png', 'saida.webp', 1000
im = ImageOps.exif_transpose(Image.open(src))
if im.width > maxw: im = im.resize((maxw, round(im.height*maxw/im.width)), Image.LANCZOS)
im.save(dst, 'WEBP', quality=82, method=6)
PY
```
- Fora da primeira dobra: `loading="lazy" decoding="async"`. Defina `width`/`height` quando souber (evita layout shift).

**Animação / fundo**
- CSS contínuo: use `useOffscreenPause` (composable) no elemento raiz; respeite `@media (prefers-reduced-motion: reduce)`.
- Canvas/JS: `requestAnimationFrame`; o loop dorme quando não há o que animar (ver `CustomCursor`); pausa em transição de página (`usePageTransition`).
- Evite `backdrop-filter` e blur grande sobre elementos em movimento.
- Listeners de scroll/mouse: `{ passive: true }`.

**Rota / componente / lib**
- Rota: `component: () => import(...)`. Componente não crítico: `defineAsyncComponent`.
- Lib usada só num fluxo (ex.: `emailjs`): `await import('...')` no ponto de uso.
- Dependência nova: **pergunte antes** (CLAUDE.md).

**Fechar**
- `npm run build` e olhe o tamanho dos chunks; nada novo grande no bundle de entrada.
- Easter eggs (CLI, mascote, cursor) continuam funcionando.
