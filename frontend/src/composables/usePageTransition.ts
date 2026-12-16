import { nextTick } from 'vue';

// Transicao de pagina com a View Transitions API: o navegador guarda uma "foto" da pagina atual,
// monta a nova por baixo e faz o crossfade, sem nunca mostrar tela vazia.
// Sem suporte (ou com prefers-reduced-motion) a troca e instantanea.
type ViewTransitionDoc = Document & { startViewTransition?: (cb: () => Promise<void> | void) => unknown };

let finish: (() => void) | null = null;

// guarda o ponto do clique (ou o centro do link, se foi pelo teclado): a pagina nova se revela a partir dele
if (typeof window !== 'undefined') {
    document.addEventListener('click', (e) => {
        let x = e.clientX;
        let y = e.clientY;
        const link = (e.target as Element | null)?.closest?.('a');
        if (link && x === 0 && y === 0) {
            const r = link.getBoundingClientRect();
            x = r.left + r.width / 2;
            y = r.top + r.height / 2;
        }
        const style = document.documentElement.style;
        style.setProperty('--vt-x', `${Math.round(x)}px`);
        style.setProperty('--vt-y', `${Math.round(y)}px`);
    }, { capture: true, passive: true });
}

const supported = () =>
    typeof (document as ViewTransitionDoc).startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// resolve quando o navegador ja guardou a foto da pagina atual; a navegacao segue depois disso
export function coverScreen(): Promise<void> {
    if (!supported()) return Promise.resolve();
    return new Promise((resolve) => {
        (document as ViewTransitionDoc).startViewTransition!(() => {
            resolve();
            // mantem a foto antiga ate a pagina nova montar (revealScreen)
            return new Promise<void>((done) => {
                finish = done;
                setTimeout(revealScreen, 1500); // seguranca: nunca deixa a tela presa
            });
        });
    });
}

// a pagina nova ja esta montada: libera o crossfade
export function revealScreen() {
    if (!finish) return;
    const done = finish;
    finish = null;
    // nao usar requestAnimationFrame aqui: com a renderizacao suspensa pela transicao ele nunca dispara
    nextTick(done);
}
