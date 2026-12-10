import { ref } from "vue";

// Acesso ao Studio (/community/studio) por PIN local.
// ATENÇÃO: em um site estático isto é só uma barreira de conveniência, NÃO é segurança de verdade:
// o código e o hash ficam no navegador e qualquer pessoa pode lê-los ou apagá-los. Por isso o Studio
// não pode conter nada sensível nem gravar em dados públicos (só gera texto/JSON para copiar).

export const PIN_MIN = 4;
export const PIN_MAX = 8;
/** Tentativas erradas seguidas até o bloqueio temporário. */
const MAX_ATTEMPTS = 5;
const LOCK_SECONDS = 60;

const PIN_KEY = "wl-studio-pin";
const LOCK_KEY = "wl-studio-lock";
const SESSION_KEY = "wl-studio-session";

type StoredPin = { salt: string; hash: string };
type LockState = { fails: number; until: number };

export type UnlockResult = "ok" | "wrong" | "locked";

const isValidPin = (pin: string) => new RegExp(`^\\d{${PIN_MIN},${PIN_MAX}}$`).test(pin);

const toHex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

/** SHA-256(salt + pin) em hex (Web Crypto). O PIN nunca é guardado em texto puro. */
async function hashPin(pin: string, salt: string): Promise<string> {
  if (!globalThis.crypto?.subtle) throw new Error("crypto-unavailable");
  const data = new TextEncoder().encode(`${salt}:${pin}`);
  return toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", data)));
}

function readJson<T>(storage: Storage, key: string): T | null {
  try {
    return JSON.parse(storage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

const readPin = () => {
  const value = readJson<StoredPin>(localStorage, PIN_KEY);
  return value && typeof value.salt === "string" && typeof value.hash === "string" ? value : null;
};

// Estado compartilhado entre os componentes do Studio
const configured = ref(readPin() !== null);
const unlocked = ref(sessionStorage.getItem(SESSION_KEY) === "1");
const lock = ref<LockState>(readJson<LockState>(localStorage, LOCK_KEY) ?? { fails: 0, until: 0 });

function saveLock(next: LockState) {
  lock.value = next;
  localStorage.setItem(LOCK_KEY, JSON.stringify(next));
}

function openSession() {
  unlocked.value = true;
  sessionStorage.setItem(SESSION_KEY, "1");
}

/** Confere o PIN contra o hash salvo, sem tocar no bloqueio. */
async function matches(pin: string): Promise<boolean> {
  const stored = readPin();
  return !!stored && (await hashPin(pin, stored.salt)) === stored.hash;
}

export function useStudioAuth() {
  return {
    /** Já existe um PIN salvo neste navegador? (false = primeiro acesso) */
    configured,
    /** Sessão aberta (vale só nesta aba). */
    unlocked,
    /** Instante (ms) em que o bloqueio termina; no passado = sem bloqueio. */
    lockedUntil: () => lock.value.until,
    /** Tentativas que ainda restam antes do bloqueio. */
    attemptsLeft: () => Math.max(0, MAX_ATTEMPTS - lock.value.fails),
    isValidPin,

    /** Define o PIN (primeiro acesso) e já abre a sessão. */
    async setPin(pin: string): Promise<void> {
      const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
      localStorage.setItem(PIN_KEY, JSON.stringify({ salt, hash: await hashPin(pin, salt) } satisfies StoredPin));
      configured.value = true;
      saveLock({ fails: 0, until: 0 });
      openSession();
    },

    async unlock(pin: string): Promise<UnlockResult> {
      if (lock.value.until > Date.now()) return "locked";
      if (await matches(pin)) {
        saveLock({ fails: 0, until: 0 });
        openSession();
        return "ok";
      }
      const fails = lock.value.fails + 1;
      if (fails >= MAX_ATTEMPTS) {
        saveLock({ fails: 0, until: Date.now() + LOCK_SECONDS * 1000 });
        return "locked";
      }
      saveLock({ fails, until: 0 });
      return "wrong";
    },

    /** Troca o PIN exigindo o atual. Retorna false se o atual estiver errado. */
    async changePin(current: string, next: string): Promise<boolean> {
      if (!(await matches(current))) return false;
      const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
      localStorage.setItem(PIN_KEY, JSON.stringify({ salt, hash: await hashPin(next, salt) } satisfies StoredPin));
      return true;
    },

    /** Esqueci o PIN: apaga o PIN salvo (e a sessão) para definir um novo. */
    resetPin() {
      localStorage.removeItem(PIN_KEY);
      localStorage.removeItem(LOCK_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      configured.value = false;
      unlocked.value = false;
      lock.value = { fails: 0, until: 0 };
    },

    /** Sair: fecha a sessão (o PIN continua salvo). */
    logout() {
      sessionStorage.removeItem(SESSION_KEY);
      unlocked.value = false;
    },
  };
}
