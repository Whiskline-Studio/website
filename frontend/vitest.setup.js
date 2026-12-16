// Ambiente node não tem localStorage: alguns módulos o leem ao carregar (ex.: useTranslations).
// Cada teste pode sobrescrever com vi.stubGlobal.
const data = new Map()
globalThis.localStorage = {
  getItem: (k) => data.get(k) ?? null,
  setItem: (k, v) => void data.set(k, String(v)),
  removeItem: (k) => void data.delete(k),
  clear: () => data.clear(),
}
