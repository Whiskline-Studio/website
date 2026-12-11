---
name: novo-texto-i18n
description: Adiciona ou altera texto visível do site Whiskline nos três idiomas (pt, en, es) e confere se as chaves ficaram iguais nos três arquivos. Use sempre que um componente precisar de um texto novo, alt, aria-label ou título.
---

# Texto trilíngue

Nunca escreva texto visível hardcoded em componente. Todo texto vive em `frontend/src/locales/{pt,en,es}.json` e é lido com `useTranslations`.

1. Escolha a chave no padrão existente (ex.: `aboutPage.cat1Note`, `nav.about`): objeto por seção, camelCase.
2. Adicione a **mesma chave nos três arquivos**, com a tradução (pt é a base; en e es traduzidos, não copiados).
3. No componente: `const { t } = useTranslations();` e `{{ t('secao.chave') }}`. Para atributos: `:alt="t('...')"`, `:aria-label="t('...')"`.
4. Parâmetros: `t('chave', { n: 3 })` com `{n}` no texto.
5. Confira a paridade de chaves entre os três arquivos:
```
python - <<'PY'
import json
def keys(d, p=''):
    for k, v in d.items():
        yield from keys(v, f'{p}{k}.') if isinstance(v, dict) else [f'{p}{k}']
L = {l: set(keys(json.load(open(f'frontend/src/locales/{l}.json', encoding='utf-8')))) for l in ('pt','en','es')}
for l in L:
    for o in L:
        if l != o and (miss := L[o] - L[l]): print(f'falta em {l}:', sorted(miss))
print('ok' if len({frozenset(v) for v in L.values()}) == 1 else 'divergente')
PY
```
6. Não esqueça: `<title>`/meta de páginas novas, mensagens de erro e `placeholder`.
