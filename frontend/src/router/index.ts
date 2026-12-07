import { createRouter, createWebHistory, RouteRecordRaw, START_LOCATION } from 'vue-router';
import { coverScreen, revealScreen } from '../composables/usePageTransition';
import NotFoundView from '../views/NotFoundView.vue';
import HomeView from '../views/HomeView.vue';
import ProjectDetailView from '../views/ProjectDetailView.vue';
import AboutView from '../views/AboutView.vue';
import LabsView from '../views/LabsView.vue';
import { communityEnabled } from '../data/config';

const routes: Array<RouteRecordRaw> = [
    { path: '/', name: 'home', component: HomeView },
    { path: '/sobre', name: 'about', component: AboutView },
    { path: '/projeto/:id', name: 'projectDetail', component: ProjectDetailView, props: true },
    { path: '/labs', name: 'labs', component: LabsView },
    // Community só existe quando a feature flag estiver ligada (ver data/config.ts)
    ...(communityEnabled
        ? [{ path: '/community', name: 'community', component: () => import('../views/CommunityView.vue') }]
        : []),
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFoundView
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