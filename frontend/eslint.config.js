// Qualidade de codigo: regras de erro (bugs reais) + avisos de tamanho/componentizacao.
// Os avisos de estrutura nao bloqueiam o CI; viram erro quando os arquivos grandes forem divididos.
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import pluginVue from 'eslint-plugin-vue';

export default tseslint.config(
  // vue-bits: componentes de terceiros copiados como estão (MIT + Commons Clause), não seguem o limite de linhas
  { ignores: ['dist/**', 'node_modules/**', 'public/**', 'src/components/vue-bits/**'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/essential'],

  {
    files: ['**/*.{ts,vue}'],
    languageOptions: {
      globals: { ...globals.browser },
      parserOptions: { parser: tseslint.parser, extraFileExtensions: ['.vue'] },
    },
    rules: {
      // ---- bugs: erro ----
      // limpeza pendente no codigo antigo: aviso por enquanto, vira erro quando zerar
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'vue/no-unused-vars': 'warn',
      'no-case-declarations': 'warn',
      // evitar `any` (convencao do projeto) - aviso para nao travar codigo antigo
      '@typescript-eslint/no-explicit-any': 'warn',
      // nomes de componente de uma palavra sao usados no projeto (ex.: BackToTop e ok; Home nao)
      'vue/multi-word-component-names': 'off',

      // ---- componentizacao / tamanho: aviso ----
      'max-lines': ['warn', { max: 300, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['warn', { max: 120, skipBlankLines: true, skipComments: true }],
      complexity: ['warn', 15],
      'max-depth': ['warn', 4],
      'vue/max-template-depth': ['warn', { maxDepth: 8 }],
      'vue/max-props': ['warn', { maxProps: 8 }],
    },
  },

  // arquivos de configuracao rodam no Node
  { files: ['*.config.{js,ts}', 'scripts/**/*.js'], languageOptions: { globals: { ...globals.node } } },

  // shim padrao do Vue para importar .vue no TypeScript
  { files: ['src/env.d.ts'], rules: { '@typescript-eslint/no-empty-object-type': 'off', '@typescript-eslint/no-explicit-any': 'off' } },

  // dados estaticos sao longos por natureza
  { files: ['src/data/**', 'src/locales/**'], rules: { 'max-lines': 'off' } },
);
