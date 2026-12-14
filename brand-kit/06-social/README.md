# Templates de redes sociais

`templates.html` reúne 5 artes editáveis (arquivo único, sem dependências). Paleta Carbono/Neo-Mint e tipografia Montserrat (se não estiver instalada, cai para Segoe UI/Arial: instale a fonte para o resultado oficial).

| Arte | Tamanho | Uso |
| --- | --- | --- |
| Post quadrado | 1080 × 1080 | Instagram, LinkedIn, X |
| Post vertical (dica/carrossel) | 1080 × 1350 | Instagram 4:5, LinkedIn |
| Story / Reels / Shorts | 1080 × 1920 | Stories (zonas seguras: 250 px no topo e 340 px na base) |
| Capa LinkedIn | 1584 × 396 | Banner do perfil/página (a foto de perfil cobre o canto inferior esquerdo) |
| Capa YouTube | 2560 × 1440 | Banner do canal (conteúdo importante só na área central de 1546 × 423) |

A pasta `exemplos/` traz cada arte já exportada com o texto de exemplo.

## Editar

1. Abra `templates.html` no Chrome ou Edge.
2. Clique em **Editar textos** e altere título, subtítulo e demais textos direto na arte; **Concluir edição** tira os realces.
3. **Zonas seguras** mostra as áreas que as plataformas cortam (story e capa do YouTube).

## Exportar em PNG

**Jeito mais simples:** cada arte tem um botão **Baixar PNG** ao lado do título (e há **Baixar todas** na barra do topo). O arquivo sai em tamanho real, com o texto que você editou. Use Chrome ou Edge e deixe a fonte Montserrat instalada, senão o texto sai em fonte reserva.

Outras opções:

**Pelo DevTools (qualquer arte, tamanho real):**
1. Abra `templates.html?solo#a-sq` (troque o final por `a-pt`, `a-st`, `a-li` ou `a-yt`). A arte aparece em tamanho real, sem a barra.
2. F12 → clique com o botão direito no elemento `<div class="art">` → *Capture node screenshot*.

**Por linha de comando (Chrome headless):**

```
chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1080,1080 --screenshot=post.png "file:///caminho/templates.html?solo#a-sq"
```

Use `--window-size` com o tamanho da arte (tabela acima). Para telas retina/2x, use `--force-device-scale-factor=2`.

## Carrossel

Duplique o bloco `#a-pt`, mude o número (01, 02, ...) e o texto de cada slide, e exporte um por vez. Mantenha o mesmo layout em todos.
