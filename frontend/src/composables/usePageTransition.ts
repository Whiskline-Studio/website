import { ref } from 'vue';

export type TransitionPhase = 'idle' | 'in' | 'out';
export const transitionPhase = ref<TransitionPhase>('idle');
export const transitionDir = ref<'forward' | 'back'>('forward');

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer = 0;

// cobre a tela (o gato corre) e resolve quando ela estiver coberta
export function coverScreen(dir: 'forward' | 'back' = 'forward'): Promise<void> {
    if (reduced()) return Promise.resolve();
    transitionDir.value = dir;
    // pausa as animacoes pesadas da pagina enquanto cobre, para a transicao rodar a 60fps
    document.documentElement.classList.add('pt-cover');
    clearTimeout(timer);
    transitionPhase.value = 'in';
    return new Promise((r) => setTimeout(r, 650));
}

// revela a nova pagina (o gato sai pelo outro lado)
export function revealScreen() {
    if (transitionPhase.value !== 'in') return;
    // espera a nova pagina montar (2 frames + folga) antes de iniciar a saida, senao trava
    requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => {
        document.documentElement.classList.remove('pt-cover');
        transitionPhase.value = 'out';
        timer = window.setTimeout(() => (transitionPhase.value = 'idle'), 1150);
    }, 160)));
}
