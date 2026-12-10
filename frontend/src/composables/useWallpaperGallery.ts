import { computed, ref } from "vue";
import { useCommunityManifest } from "./useCommunityManifest";
import { useTranslations } from "./useTranslations";
import { localizedText } from "./useGuide";
import { useProjectStore } from "../stores/projectStore";
import {
    WALLPAPER_FORMATS,
    wallpaperFileName,
    type WallpaperFormat,
    type WallpaperVariant,
} from "../data/communityWallpapers";

const BASE = `${import.meta.env.BASE_URL}data/community/wallpapers/`;

export type WallpaperItem = {
    key: string;
    format: WallpaperFormat;
    title: string;
    projectId?: string;
    projectName?: string;
    width: number;
    height: number;
    thumbUrl: string;
    previewUrl: string;
    fileUrl: string;
    /** Nome amigável do arquivo ao baixar. */
    fileName: string;
};

function toItem(
    wallpaper: { id: string; projectId?: string },
    format: WallpaperFormat,
    variant: WallpaperVariant,
    title: string,
    projectName: string | undefined,
    fileName: string,
): WallpaperItem {
    return {
        key: `${wallpaper.id}-${format}`,
        format,
        title,
        projectId: wallpaper.projectId,
        projectName,
        width: variant.width,
        height: variant.height,
        thumbUrl: BASE + variant.thumb,
        previewUrl: BASE + variant.preview,
        fileUrl: BASE + variant.file,
        fileName,
    };
}

/** Itens da galeria (um por wallpaper × formato) e filtros de formato e projeto. */
export function useWallpaperGallery() {
    const { t, currentLocale } = useTranslations();
    const projectStore = useProjectStore();
    const { wallpapers, loading, error, reload } = useCommunityManifest();

    const format = ref<WallpaperFormat | "all">("all");
    const project = ref<string>("all");

    const projectName = (id?: string) => {
        const found = id ? projectStore.getProjectById(id) : undefined;
        return found ? found[currentLocale.value ?? "pt"].title : id ? undefined : t("community.vault.studio");
    };

    const all = computed<WallpaperItem[]>(() =>
        wallpapers.value.flatMap((w) =>
            WALLPAPER_FORMATS.flatMap((f) => {
                const variant = w.formats[f];
                if (!variant) return [];
                const title = localizedText(w.title, currentLocale.value);
                return [toItem(w, f, variant, title, projectName(w.projectId), wallpaperFileName(w, f, variant))];
            }),
        ),
    );

    // só projetos que têm wallpaper; wallpaper do estúdio (sem projeto) entra como "studio"
    const projects = computed(() => {
        const seen = new Map<string, string>();
        for (const item of all.value) {
            const id = item.projectId ?? "studio";
            if (!seen.has(id)) seen.set(id, item.projectName ?? id);
        }
        return [...seen].map(([id, name]) => ({ id, name }));
    });

    const items = computed(() =>
        all.value.filter(
            (item) =>
                (format.value === "all" || item.format === format.value) &&
                (project.value === "all" || (item.projectId ?? "studio") === project.value),
        ),
    );

    const reset = () => {
        format.value = "all";
        project.value = "all";
    };

    return { all, items, projects, format, project, reset, loading, error, reload };
}
