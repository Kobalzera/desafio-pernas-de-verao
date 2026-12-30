import { PARAM_QUIZ } from "./config.ts";
type Fbq = (...a: unknown[]) => void;
/** Nunca envie aqui respostas do quiz sobre dor ou saúde: a Meta não pode receber esse dado. */
export function rastrear(evento: string, dados?: Record<string, unknown>, opc: { proprio?: boolean; eventID?: string } = {}) {
  const enviar = (tentativas: number) => {
    const f = (window as unknown as { fbq?: Fbq }).fbq;
    if (f) f(opc.proprio ? "trackCustom" : "track", evento, dados, opc.eventID ? { eventID: opc.eventID } : undefined);
    else if (tentativas > 0) setTimeout(() => enviar(tentativas - 1), 400);
  };
  if (typeof window !== "undefined" && process.env.NEXT_PUBLIC_PIXEL_ID) enviar(10);
}
const CHAVE = "dpv:origem";
/** Guarda UTMs e fbclid da chegada para repassar ao checkout. */
export function guardarOrigem() {
  const q = new URLSearchParams(location.search), o: Record<string, string> = {};
  q.forEach((v, k) => { if (/^utm_|^(fbclid|sck|xcod)$/.test(k)) o[k] = v; });
  try { if (Object.keys(o).length) sessionStorage.setItem(CHAVE, JSON.stringify(o)); } catch {}
}
export function montarLink(base: string, codigo?: string) {
  if (!base) return "";
  try {
    const u = new URL(base);
    let o: Record<string, string> = {};
    try { o = JSON.parse(sessionStorage.getItem(CHAVE) ?? "{}"); } catch {}
    for (const [k, v] of Object.entries(o)) if (!u.searchParams.has(k)) u.searchParams.set(k, v);
    if (codigo) u.searchParams.set(PARAM_QUIZ, codigo);
    return u.toString();
  } catch { return base; }
}
