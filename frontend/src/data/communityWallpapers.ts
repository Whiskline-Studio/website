import { isRecord } from "./communityJson";
import type { LocalizedText } from "./community";

// Wallpapers oficiais do Vault (campo `wallpapers` de public/data/community/manifest.json).
// Os arquivos ficam em public/data/community/wallpapers/{thumb,preview,original}/ (mesmo nome nas três pastas)
// e os caminhos abaixo são relativos a public/data/community/wallpapers/ (ex.: "thumb/bloomrise-praia-desktop.webp").

export const WALLPAPER_FORMATS = ["desktop", "mobile"] as const;
export type WallpaperFormat = (typeof WALLPAPER_FORMATS)[number];

// Orçamento de peso por imagem: thumb até ~60 KB, preview até ~250 KB, arquivo final até ~2,5 MB.
// A grade só baixa miniaturas; preview e arquivo final só sob demanda.

/** Uma versão do wallpaper (desktop ou mobile). Thumb, preview e arquivo têm a MESMA proporção. */
export type WallpaperVariant = {
    /** Miniatura .webp (~640 px no lado maior): é a única imagem carregada na grade. */
    thumb: string;
    /** Versão média .webp (~1280 px) exibida na visualização ampliada. */
    preview: string;
    /** Arquivo em alta resolução (.webp) baixado só ao clicar em baixar. */
    file: string;
    /** Resolução do arquivo em alta (também reserva o espaço da imagem, sem salto de layout). */
    width: number;
    height: number;
};

export type Wallpaper = {
    /** Estável e único (vai no nome do arquivo baixado). Minúsculas e hífens. */
    id: string;
    /** Mesmo id de src/data/projects.ts. Sem projeto = wallpaper do estúdio. */
    projectId?: string;
    title: LocalizedText;
    /** Pelo menos um formato. */
    formats: Partial<Record<WallpaperFormat, WallpaperVariant>>;
};

function isPath(value: unknown): value is string {
    return typeof value === "string" && /^[\w./-]+\.webp$/i.test(value) && !value.includes("..");
}

function isPositiveInt(value: unknown): value is number {
    return typeof value === "number" && Number.isInteger(value) && value > 0;
}

function isVariant(value: unknown): value is WallpaperVariant {
    return (
        isRecord(value) &&
        isPath(value.thumb) &&
        isPath(value.preview) &&
        isPath(value.file) &&
        isPositiveInt(value.width) &&
        isPositiveInt(value.height)
    );
}

export function isWallpaper(value: unknown): value is Wallpaper {
    if (!isRecord(value) || typeof value.id !== "string" || !/^[a-z0-9-]+$/.test(value.id)) return false;
    if (value.projectId !== undefined && typeof value.projectId !== "string") return false;
    if (!isRecord(value.title) || typeof value.title.pt !== "string") return false;
    if (!isRecord(value.formats)) return false;
    const entries = Object.entries(value.formats);
    return (
        entries.length > 0 &&
        entries.every(([format, variant]) => (WALLPAPER_FORMATS as readonly string[]).includes(format) && isVariant(variant))
    );
}

/** Nome amigável do arquivo baixado: whiskline-<id>-<formato>-<largura>x<altura>.webp */
export function wallpaperFileName(wallpaper: Wallpaper, format: WallpaperFormat, variant: WallpaperVariant): string {
    return `whiskline-${wallpaper.id}-${format}-${variant.width}x${variant.height}.webp`;
}
