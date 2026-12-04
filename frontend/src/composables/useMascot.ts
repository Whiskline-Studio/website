import { ref } from 'vue';

// Estado compartilhado do mascote (qualquer componente pode "comemorar")
export const mascotBurst = ref(0);
export const mascotCelebrate = ref(0);

export function celebrateMascot() {
    mascotBurst.value++;
    mascotCelebrate.value++;
}
