import { computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { useScroll } from './useScroll';
import { navLinks, communityLinks, type NavLink } from '../data/config';
import { projects } from '../data/projects';
import { useNavbarScroll } from './useNavbarScroll';
import { useTranslations } from "./useTranslations";
import { ref } from 'vue';

export const isMobileMenuOpen = ref(false);

export function useNavbar() {
    const { t, currentLocale } = useTranslations();
    const route = useRoute();
    const routeList = navLinks;
    const { scrollToSection } = useScroll();

    const { isScrolled, activeSection } = useNavbarScroll(routeList);

    const handleKeydown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
            isMobileMenuOpen.value = false;
        }
    };
    onMounted(() => document.addEventListener('keydown', handleKeydown));
    onUnmounted(() => document.removeEventListener('keydown', handleKeydown));

    const handleLinkClick = (id: string) => {
        scrollToSection(id, () => {
            isMobileMenuOpen.value = false;
        });
    };

    // Qualquer rota /community/* usa a navbar e o menu próprios do módulo
    const isCommunity = computed(() => route.path === '/community' || route.path.startsWith('/community/'));

    // Item ativo: rotas por caminho (o hub só no caminho exato), âncoras pela seção visível
    const isActive = (item: NavLink) => {
        if (!item.to) return activeSection.value === item.href;
        if (item.to === '/community' || item.to === '/') return route.path === item.to;
        return route.path === item.to || route.path.startsWith(item.to + '/');
    };

    const currentProject = computed(() => {
        if (route.name === 'projectDetail') {
            const projectId = String(route.params.id);
            return projects.find(p => p.id === projectId);
        }
        return null;
    });

    const accentColor = computed(() => {
        if (route.name === 'about') return '#aaaaaa';
        if (route.name === 'labs') return '#d946ef';
        return currentProject.value ? currentProject.value.accentColor : '#43cb9c';
    });

    return {
        t,
        route,
        routeList,
        communityLinks,
        isCommunity,
        isActive,
        isOpen: isMobileMenuOpen,
        isScrolled,
        activeSection,
        currentProject,
        accentColor,
        handleLinkClick,
        currentLocale,
    };
}