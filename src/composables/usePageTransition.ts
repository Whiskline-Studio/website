import { ref } from 'vue';

export type TransitionPhase = 'idle' | 'in' | 'out';
export const transitionPhase = ref<TransitionPhase>('idle');

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer = 0;

// cobre a tela (o gato corre) e resolve quando ela estiver coberta
export function coverScreen(): Promise<void> {
    if (reduced()) return Promise.resolve();
    clearTimeout(timer);
    transitionPhase.value = 'in';
    return new Promise((r) => setTimeout(r, 520));
}

// revela a nova pagina (o gato sai pelo outro lado)
export function revealScreen() {
    if (transitionPhase.value !== 'in') return;
    transitionPhase.value = 'out';
    timer = window.setTimeout(() => (transitionPhase.value = 'idle'), 620);
}
