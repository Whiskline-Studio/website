import { onMounted, onBeforeUnmount, type Ref } from 'vue';

// pausa as animacoes CSS de um elemento enquanto ele esta fora da viewport (classe `is-offscreen`, ver styles/main.css)
export function useOffscreenPause(el: Ref<HTMLElement | null>, margin = '200px') {
    let io: IntersectionObserver | null = null;

    onMounted(() => {
        const node = el.value;
        if (!node || typeof IntersectionObserver === 'undefined') return;
        io = new IntersectionObserver(
            ([entry]) => node.classList.toggle('is-offscreen', !entry.isIntersecting),
            { rootMargin: margin },
        );
        io.observe(node);
    });

    onBeforeUnmount(() => io?.disconnect());
}
