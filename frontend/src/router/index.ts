import { createRouter, createWebHistory, RouteRecordRaw, START_LOCATION } from 'vue-router';
import { coverScreen, revealScreen } from '../composables/usePageTransition';
import { communityEnabled } from '../data/config';

const routes: Array<RouteRecordRaw> = [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
    { path: '/sobre', name: 'about', component: () => import('../views/AboutView.vue') },
    { path: '/projeto/:id', name: 'projectDetail', component: () => import('../views/ProjectDetailView.vue'), props: true },
    { path: '/brand', name: 'brand', component: () => import('../views/BrandView.vue') },
    { path: '/labs', name: 'labs', component: () => import('../views/LabsView.vue') },
    // Community só existe quando a feature flag estiver ligada (ver data/config.ts)
    ...(communityEnabled
        ? [
            { path: '/community', name: 'community', component: () => import('../views/CommunityView.vue') },
            { path: '/community/logs', name: 'communityLogs', component: () => import('../views/CommunityLogsView.vue') },
            { path: '/community/studio', name: 'communityStudio', component: () => import('../views/CommunityStudioView.vue') },
            { path: '/community/vault', name: 'communityVault', component: () => import('../views/CommunityVaultView.vue') },
            { path: '/community/archives', name: 'communityArchives', component: () => import('../views/CommunityArchivesView.vue') },
            { path: '/community/archives/:projectId', name: 'communityGuide', component: () => import('../views/CommunityGuideView.vue') },
        ]
        : []),
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('../views/NotFoundView.vue')
    }
];

const redirectPath = sessionStorage.getItem('redirectPath');
if (redirectPath) {
    sessionStorage.removeItem('redirectPath');
    history.replaceState(null, '', redirectPath);
}

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        // só a query mudou (ex.: filtros do feed): não mexe na rolagem
        if (to.path === from.path && !to.hash) return false;

        if (to.hash) {
            return { el: to.hash, behavior: 'smooth' };
        }

        if (savedPosition) {
            return { ...savedPosition, behavior: 'instant' };
        }
        return { top: 0, behavior: 'instant' };
    },
});

let lastPos: number | undefined = history.state?.position;
router.beforeEach(async (to, from) => {
    if (from === START_LOCATION || to.path === from.path) return;
    const pos: number | undefined = history.state?.position;
    // ao voltar (botao voltar do navegador), o estado do historico ja aponta para uma posicao anterior
    const back = pos !== undefined && lastPos !== undefined && pos < lastPos;
    await coverScreen(back ? 'back' : 'forward');
});
router.afterEach(() => {
    lastPos = history.state?.position;
    revealScreen();
});
router.onError(() => revealScreen());

router.isReady().then(() => {
    const redirectPath = sessionStorage.getItem('redirectPath');
    if (redirectPath) {
        sessionStorage.removeItem('redirectPath');
        router.replace(redirectPath);
    }
});

export default router;