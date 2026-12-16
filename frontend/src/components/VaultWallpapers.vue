<script setup lang="ts">
import { ref } from "vue";
import { useTranslations } from "../composables/useTranslations";
import { useWallpaperGallery, type WallpaperItem } from "../composables/useWallpaperGallery";
import { WALLPAPER_FORMATS } from "../data/communityWallpapers";
import CommunityStateBox from "./CommunityStateBox.vue";
import WallpaperModal from "./WallpaperModal.vue";

const { t } = useTranslations();
const { all, items, projects, format, project, reset, loading, error, reload } = useWallpaperGallery();

const selected = ref<WallpaperItem | null>(null);
const chip = (active: boolean) =>
  active
    ? "border-[var(--wl-mint)] bg-[var(--wl-mint)] text-[var(--wl-ink)]"
    : "border-white/15 text-white/70 hover:border-white/40 hover:text-white";
const chipBase =
  "rounded-xl border px-4 py-2 text-xs font-black uppercase italic tracking-widest transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]";
</script>

<template>
  <div>
    <div v-if="loading && !all.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-busy="true" :aria-label="t('community.vault.loading')">
      <div v-for="n in 3" :key="n" class="aspect-video rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse"></div>
    </div>
    <CommunityStateBox v-else-if="error && !all.length" tone="error" :message="t('community.vault.error')" :action-label="t('community.vault.retry')" @action="reload()" />
    <CommunityStateBox v-else-if="!all.length" :message="t('community.vault.empty')" />

    <template v-else>
      <div class="mb-8 space-y-4">
        <div class="flex flex-wrap gap-2" role="group" :aria-label="t('community.vault.formatLabel')">
          <button type="button" :aria-pressed="format === 'all'" :class="[chipBase, chip(format === 'all')]" @click="format = 'all'">
            {{ t("community.vault.all") }}
          </button>
          <button v-for="f in WALLPAPER_FORMATS" :key="f" type="button" :aria-pressed="format === f" :class="[chipBase, chip(format === f)]" @click="format = f">
            {{ t(`community.vault.format.${f}`) }}
          </button>
        </div>
        <div v-if="projects.length > 1" class="flex flex-wrap gap-2" role="group" :aria-label="t('community.vault.projectLabel')">
          <button type="button" :aria-pressed="project === 'all'" :class="[chipBase, chip(project === 'all')]" @click="project = 'all'">
            {{ t("community.vault.all") }}
          </button>
          <button v-for="p in projects" :key="p.id" type="button" :aria-pressed="project === p.id" :class="[chipBase, chip(project === p.id)]" @click="project = p.id">
            {{ p.name }}
          </button>
        </div>
      </div>

      <CommunityStateBox v-if="!items.length" :message="t('community.vault.emptyFiltered')" :action-label="t('community.vault.clear')" @action="reset()" />

      <!-- colunas (masonry): wallpapers mobile são altos e deixariam buracos num grid de linhas -->
      <ul v-else class="columns-1 gap-6 sm:columns-2 lg:columns-3">
        <li v-for="item in items" :key="item.key" class="mb-6 break-inside-avoid">
          <button
            type="button"
            class="group block w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] text-left transition-[border-color,transform] duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-[var(--wl-mint)]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--wl-mint)]"
            :aria-label="t('community.vault.view', { title: item.title, format: t(`community.vault.format.${item.format}`) })"
            @click="selected = item"
          >
            <img
              v-img-skeleton
              :src="item.thumbUrl"
              :alt="t('community.vault.alt', { title: item.title, format: t(`community.vault.format.${item.format}`) })"
              :width="item.width"
              :height="item.height"
              loading="lazy"
              decoding="async"
              class="h-auto w-full transition-transform duration-[var(--duration-slow)] ease-[var(--ease-smooth-out)] motion-reduce:transition-none group-hover:scale-[1.03]"
              :class="item.format === 'mobile' ? 'mx-auto max-w-[16rem]' : ''"
            />
            <span class="flex items-center justify-between gap-3 px-4 py-3">
              <span class="truncate text-sm font-bold">{{ item.title }}</span>
              <span class="shrink-0 font-mono text-[10px] uppercase tracking-widest text-[var(--wl-mint)]">
                {{ t(`community.vault.format.${item.format}`) }}
              </span>
            </span>
          </button>
        </li>
      </ul>

      <WallpaperModal :item="selected" @close="selected = null" />
    </template>
  </div>
</template>
