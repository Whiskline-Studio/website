<script setup lang="ts">
import { computed, defineAsyncComponent, ref, watch } from 'vue';
import { celebrateMascot } from '../composables/useMascot';
import { useTranslations } from "../composables/useTranslations";
import { useContactForm } from '../composables/useContactForm';
import FullScreenLoader from '../components/FullScreenLoader.vue';
import GlowBackground from '../components/anims/GlowBackground.vue';
// componentes do Vue Bits, carregados sob demanda (a seção fica no fim da página)
const GradientASCII = defineAsyncComponent(() => import('../components/vue-bits/GradientASCII.vue'));
const FolderFloat = defineAsyncComponent(() => import('../components/vue-bits/FolderFloat.vue'));
// rampa Carbono/Neo-Mint (brand-kit cores.css)
const asciiColors = ['#07110d', '#36a880', '#43cb9c', '#6ae5bb'];

const { t } = useTranslations();
const CONTACT_EMAIL = 'whisklinestudio@gmail.com';

const { name, email, message, status, sending, handleSubmit } = useContactForm();

watch(() => status.value.type, (v) => { if (v === 'success') celebrateMascot(); });

type ContactReason = 'project' | 'bug';
const contactReason = ref<ContactReason>('project');

// pasta de assuntos: escolher um item preenche o começo da mensagem (sem sobrescrever o que a pessoa já digitou)
const topics = computed(() => ['Games', 'Sites', 'Apps', 'Design'].map((key) => ({ label: t(`contact.folder${key}`), value: t(`contact.starter${key}`) })));
let lastStarter = '';
const pickTopic = (value: string) => {
    if (message.value && message.value !== lastStarter) return;
    message.value = lastStarter = value;
};

const setContactReason = (reason: ContactReason) => {
    contactReason.value = reason;
    status.value = { type: null, message: '' };
};
</script>

<template>
    <FullScreenLoader :show="sending" />

    <section id="contato" class="relative pb-24 pt-48 md:pt-64 -scroll-mt-24 md:-scroll-mt-40 overflow-hidden bg-[#07110d] min-h-screen flex items-center">
        <GlowBackground />
        <GradientASCII class="!absolute inset-x-0 top-0 z-0 h-[70%] opacity-40 [mask-image:radial-gradient(ellipse_60%_100%_at_50%_0%,#000_20%,transparent_72%)]"
            :colors="asciiColors" :cell-size="14" :density="0.6" :glyph-opacity="0.7" :grain="0" :click-effect="'none'" />

        <div class="max-w-4xl mx-auto px-6 relative z-10 w-full">
            <div class="mb-16 flex flex-col gap-12 text-left md:flex-row md:items-end md:justify-between">
                <div>
                <div class="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/[0.08] border border-white/10"><span class="w-1.5 h-1.5 rounded-full bg-[#43cb9c] shadow-[0_0_10px_#43cb9c]"></span><span class="text-[11px] font-bold text-[#43cb9c] uppercase tracking-[0.25em]">{{ t('nav.contact') }}</span></div>
                <h2 class="text-5xl md:text-7xl font-black uppercase italic tracking-tighter text-white leading-none">
                    {{ t('contact.title') }}<span class="text-[#43cb9c]">.</span>
                </h2>
                </div>
                <FolderFloat class="max-md:!hidden mt-24 self-start md:self-auto" :items="topics" :label="t('contact.folderLabel')" :sublabel="t('contact.folderSub')"
                    folder-color="#1f3d33" front-color="#2d5f4c" paper-color="#d9f5ea" item-color="#43cb9c" item-text-color="#07110d" @select="pickTopic" />
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-10 relative">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="group relative">
                        <label
                            class="text-[10px] uppercase font-black italic tracking-[0.2em] text-[#43cb9c] mb-2 block">
                            01. {{ t('contact.formName') }}
                        </label>
                        <div class="relative">
                            
                            <input v-model="name" type="text" :placeholder="t('contact.formName')" required
                                class="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white text-sm transition-all duration-300 focus:outline-none focus:border-[#43cb9c]/40 focus:bg-[#43cb9c]/5 placeholder:text-white/10" />
                        </div>
                    </div>

                    <div class="group relative">
                        <label
                            class="text-[10px] uppercase font-black italic tracking-[0.2em] text-[#43cb9c] mb-2 block">
                            02. {{ t('contact.formEmail') }}
                        </label>
                        <div class="relative">
                            
                            <input v-model="email" type="email" placeholder="email@exemplo.com" required
                                class="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white text-sm transition-all duration-300 focus:outline-none focus:border-[#43cb9c]/40 focus:bg-[#43cb9c]/5 placeholder:text-white/10" />
                        </div>
                    </div>
                </div>

                <div class="group relative">
                    <label class="text-[10px] uppercase font-black italic tracking-[0.2em] text-[#43cb9c] mb-2 block">
                        03. {{ t('contact.formMessageProject') }}
                    </label>
                    <div class="relative">
                        
                        <textarea v-model="message" rows="4" :placeholder="t('contact.formPlaceholder')" required
                            class="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-white text-sm transition-all duration-300 focus:outline-none focus:border-[#43cb9c]/40 focus:bg-[#43cb9c]/5 resize-none placeholder:text-white/10"></textarea>
                    </div>
                </div>

                <div class="flex flex-col md:flex-row items-center justify-between gap-8 pt-4">
                    <button type="submit" data-mascot-target :disabled="sending"
                        class="group rounded-2xl relative px-12 py-5 bg-white text-black font-black uppercase italic text-[11px] tracking-[0.3em] transition-all duration-300 hover:bg-[#43cb9c] hover:text-white hover:skew-x-[-10deg] disabled:opacity-50 overflow-hidden">
                        <div
                            class="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000">
                        </div>
                        <span v-if="!sending" class="relative z-10 flex items-center gap-2">
                            {{ t('contact.buttonSend') }}
                            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none"
                                viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                    d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </span>
                        <span v-else class="flex items-center gap-3">
                            <div class="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin">
                            </div>
                            …
                        </span>
                    </button>

                    <transition name="status-fade">
                        <div v-if="status.message" class="flex flex-col items-end gap-1 uppercase">
                            <div :class="status.type === 'success' ? 'text-[#43cb9c]' : 'text-red-500'"
                                class="text-[10px] font-bold flex items-center gap-2">
                                <span v-if="status.type === 'success'">✓</span>
                                <span v-else>!</span>
                                {{ status.message }}
                            </div>
                        </div>
                    </transition>
                </div>
            </form>

            <p class="mt-12 text-sm font-light text-gray-400">
                {{ t('contact.orEmail') }}
                <a :href="`mailto:${CONTACT_EMAIL}`" class="font-semibold text-[#43cb9c] underline decoration-[#43cb9c]/30 underline-offset-4 transition-colors hover:text-[#6ae5bb]">{{ CONTACT_EMAIL }}</a>
            </p>
        </div>

        </section>
</template>

<style scoped>
input:focus::placeholder,
textarea:focus::placeholder {
    opacity: 0;
}

input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus {
    -webkit-text-fill-color: white;
    -webkit-box-shadow: 0 0 0px 1000px transparent inset;
    transition: background-color 5000s ease-in-out 0s;
}

form::after {
    content: "";
    position: absolute;
    inset: -10%;
    background: radial-gradient(circle at center, rgba(67, 203, 156, 0.05) 0%, transparent 70%);
    z-index: -1;
    pointer-events: none;
}

.status-fade-enter-from {
    opacity: 0;
    transform: translateY(10px);
}

.status-fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>