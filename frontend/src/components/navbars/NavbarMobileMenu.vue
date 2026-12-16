<script setup lang="ts">
import { useNavbar } from '../../composables/useNavbar';
import { computed } from 'vue';
import type { NavLink } from '../../data/config';

const { isOpen, routeList, communityLinks, isCommunity, isActive, handleLinkClick, t } = useNavbar();

// No módulo Community o menu lista as páginas do módulo + volta ao site
const siteLink: NavLink = { href: 'site', labelKey: 'community.nav.site', to: '/' };
const menuList = computed<NavLink[]>(() => (isCommunity.value ? [...communityLinks, siteLink] : routeList));

const onLinkClick = (e: Event, item: NavLink) => {
  if (item.to) {
    isOpen.value = false;
    return;
  }
  e.preventDefault();
  handleLinkClick(item.href);
};
</script>

<template>
  <transition name="menu">
    <div v-if="isOpen" id="mobile-menu" class="mobile-menu-container" role="dialog" aria-modal="true">
      <div class="absolute top-5 left-5 right-5 flex items-center justify-between z-20">
        <div class="flex items-center">
          <img src="@/assets/brand/mark.svg" alt="" class="w-10 h-10 mr-2 object-contain" />
          <img src="@/assets/brand/lettering.webp" alt="Whiskline" class="h-9 object-contain" />
        </div>
        <button @click="isOpen = false" aria-label="Fechar menu"
          class="w-11 h-11 rounded-full bg-white/15 border border-white/15 flex items-center justify-center text-white active:scale-90 transition">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav class="flex flex-col justify-center h-full px-8 gap-3 relative z-10">
        <component :is="item.to ? 'router-link' : 'a'" v-for="(item, index) in menuList" :key="item.labelKey"
          v-bind="item.to ? { to: item.to } : { href: `#${item.href}` }"
          @click="onLinkClick($event, item)" class="nav-link group"
          :class="{ active: isActive(item) }" :style="{ '--i': index }">
          <span class="num">0{{ index + 1 }}</span>
          <span class="label">{{ t(item.labelKey) }}</span>
          <span v-if="item.badgeKey" class="badge">{{ t(item.badgeKey) }}</span>
          <span class="dot"></span>
        </component>
      </nav>

      <div class="absolute bottom-8 left-8 right-8 flex items-center justify-between z-10 foot">
        <span class="text-[11px] uppercase tracking-[0.35em] text-white/50 font-semibold">Whiskline Studio</span>
        <span class="text-[11px] text-accent font-bold tracking-widest">2026</span>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.mobile-menu-container {
  /* acima do CLI (z 1000), do mascote e do botão de topo: nada fica piscando por cima do menu */
  position: fixed; inset: 0; z-index: 1100; overflow: hidden;
  /* brilho estático (o GlowBackground animado pesava na hora de abrir e travava a animação) */
  background:
    radial-gradient(42rem 42rem at -10% -5%, rgb(var(--wl-accent-rgb) / .22), transparent 70%),
    radial-gradient(36rem 36rem at 110% 35%, rgba(54, 168, 128, .18), transparent 70%),
    radial-gradient(30rem 30rem at 40% 105%, rgba(106, 229, 187, .12), transparent 70%),
    #07110d;
}
.nav-link {
  display: flex; align-items: center; gap: .75rem; padding: .5rem 1.25rem; border-radius: 1.5rem;
  color: rgba(255, 255, 255, .55); text-decoration: none; border: 1px solid transparent;
  transition: background .3s, color .3s, border-color .3s;
}
.nav-link .num { font-size: .75rem; font-weight: 700; color: rgb(var(--wl-accent-rgb) / .6); width: 1.6rem; }
.nav-link .label { font-size: clamp(1.9rem, 7.5vw, 2.6rem); font-weight: 900; font-style: italic; text-transform: uppercase; letter-spacing: -.04em; line-height: 1.1; }
.nav-link .badge { padding: .15rem .5rem; border-radius: 9999px; background: var(--wl-accent); color: #07110d; font-size: .65rem; font-weight: 900; letter-spacing: .08em; flex-shrink: 0; }
.nav-link .dot { margin-left: auto; width: .5rem; height: .5rem; border-radius: 50%; background: var(--wl-accent); box-shadow: 0 0 12px var(--wl-accent); opacity: 0; transition: opacity .3s; }
.nav-link.active { color: #fff; background: rgba(255, 255, 255, .06); border-color: rgba(255, 255, 255, .12); }
.nav-link.active .dot { opacity: 1; }
.nav-link:active { background: rgb(var(--wl-accent-rgb) / .12); }

/* abertura: circulo que cresce a partir do botao + itens entrando em cascata */
/* o clip-path só existe durante a animação: com o menu aberto não sobra máscara na tela inteira */
.menu-enter-active { animation: reveal .7s cubic-bezier(.7, 0, .2, 1); }
.menu-leave-active { animation: reveal .5s cubic-bezier(.7, 0, .2, 1) reverse; }
@keyframes reveal {
  from { clip-path: circle(0 at calc(100% - 2.2rem) 2.6rem); }
  to { clip-path: circle(150% at calc(100% - 2.2rem) 2.6rem); }
}
.menu-enter-active .nav-link { animation: item-in .6s cubic-bezier(.16, 1, .3, 1) both; animation-delay: calc(.25s + var(--i) * 70ms); }
.menu-enter-active .foot { animation: item-in .6s ease both .6s; }
.menu-leave-active .nav-link { opacity: 0; transform: translateX(-20px); transition: all .25s ease; }
@keyframes item-in { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }
</style>
