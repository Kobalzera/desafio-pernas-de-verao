import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import type { Nivel } from "./quiz.ts";
import type { Produto } from "./produtos.ts";

/** Acesso sem banco de dados: o token é assinado e leva só nível, versão e produtos (nenhum dado pessoal). */
export type Acesso = { i: string; n: Nivel | 0; j: 0 | 1; p: Produto[] };

function segredo() {
  const s = process.env.TOKEN_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV === "production") throw new Error("Defina TOKEN_SECRET (mínimo de 16 caracteres).");
  return "segredo-somente-para-desenvolvimento";
}
const assinar = (corpo: string) => createHmac("sha256", segredo()).update(corpo).digest("base64url");
export const idPedido = (pedido: string) => createHash("sha256").update(pedido).digest("base64url").slice(0, 12);

export function criarToken(a: Acesso) {
  const corpo = Buffer.from(JSON.stringify(a)).toString("base64url");
  return `${corpo}.${assinar(corpo)}`;
}
export function lerToken(token: unknown): Acesso | null {
  if (typeof token !== "string") return null;
  const [corpo, ass, resto] = token.split(".");
  if (!corpo || !ass || resto !== undefined) return null;
  const a = Buffer.from(ass), b = Buffer.from(assinar(corpo));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const d = JSON.parse(Buffer.from(corpo, "base64url").toString()) as Acesso;
    const revogados = (process.env.PEDIDOS_REVOGADOS ?? "").split(",").map((s) => s.trim()).filter(Boolean).map(idPedido);
    return revogados.includes(d.i) ? null : d;
  } catch { return null; }
}
export function chaveConfere(recebida: unknown, esperada: string | undefined) {
  if (!esperada || typeof recebida !== "string") return false;
  const h = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(recebida), h(esperada));
}
