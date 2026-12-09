// Utilitários para carregar e validar os JSONs do Community (manifest e guias).

export function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

export class HttpError extends Error {
    constructor(readonly status: number) {
        super(`HTTP ${status}`);
    }
}

/** Busca e interpreta um JSON. Lança HttpError se a resposta não for 2xx e SyntaxError se o JSON for inválido. */
export async function fetchJson(url: string): Promise<unknown> {
    const response = await fetch(url);
    if (!response.ok) throw new HttpError(response.status);
    return response.json();
}
