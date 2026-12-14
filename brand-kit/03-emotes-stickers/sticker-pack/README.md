# Sticker pack — Whiskline

Pack com as 9 emotes oficiais do mascote (nenhuma arte nova: são os mesmos PNGs de `../emotes/png-512/`), já nos formatos exigidos pelos apps.

| Pasta | Conteúdo | Especificação |
| --- | --- | --- |
| `whatsapp/` | 9 figurinhas `.webp` + `tray-icon-96.png` | 512×512, WebP estático < 100 KB (todas ~32 KB), fundo transparente, margem de 16 px; ícone da bandeja 96×96 PNG < 50 KB |
| `telegram/` | as mesmas 9 figurinhas `.webp` | um lado = 512 px, WebP < 512 KB |
| Discord | `../emotes/` e `../preview-emotes-discord.png` | emotes de 128 px (já existiam) |

## Publicar no WhatsApp

O WhatsApp não aceita upload direto de pack: use um app de criação (ex.: "Sticker Maker", "Personal Stickers for WhatsApp").

1. Crie um pack novo: nome **Whiskline**, autor **Whiskline Studio**.
2. Use `tray-icon-96.png` como ícone do pack.
3. Importe os `.webp` de `whatsapp/` (mínimo 3, máximo 30 por pack) e publique.

## Publicar no Telegram

1. Abra o bot [@Stickers](https://t.me/Stickers) e envie `/newpack` (tipo: static).
2. Dê o nome **Whiskline** e envie cada `.webp` de `telegram/`; o bot pede um emoji por figurinha (sugestões abaixo).
3. Finalize com `/publish`, escolha o ícone (`/skip` usa a primeira) e o link curto (ex.: `whiskline`).

Sugestão de emoji por figurinha: piscadinha 😉 · uau 😮 · café ☕ · sono 😴 · feliz 😊 · amei 😍 · estiloso 😎 · confuso 😕 · triste 😢.

## Regenerar

Os arquivos saem dos PNGs de `../emotes/png-512/`: redimensionados para 480 px centralizados num canvas transparente de 512×512 e exportados em WebP (qualidade 90).
