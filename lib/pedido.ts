import { PRODUTOS, type Produto } from "./produtos.ts";
import { lerCodigoQuiz, type Nivel } from "./quiz.ts";

type Obj = Record<string, unknown>;
const obj = (v: unknown): Obj => (v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : {});
const txt = (...vs: unknown[]) => { for (const v of vs) if ((typeof v === "string" && v.trim()) || typeof v === "number") return String(v).trim(); return ""; };

export type Pedido = { id: string; pago: boolean; status: string; email: string; nome: string; produtos: Produto[]; naoReconhecidos: string[]; quiz: { nivel: Nivel; joelho: boolean } | null };

const PAGO = /^(paid|approved|aprovad[oa]|completed?|pago|paga|sale_approved|order_approved|purchase_approved)$/i;

/** Lê o corpo do webhook de forma tolerante (Payt, Kirvano, Kiwify e parecidos). */
export function lerPedido(corpo: unknown, mapa: Record<string, string>): Pedido {
  const b = obj(corpo), d = obj(b.data), c = { ...obj(d.customer), ...obj(b.customer), ...obj(b.Customer) }, t = { ...obj(d.transaction), ...obj(b.transaction) };
  const status = txt(b.status, t.payment_status, t.status, d.status, b.order_status, b.event);
  const candidatos: Obj[] = [];
  for (const fonte of [b, d]) for (const k of ["product", "Product", "products", "items", "order_items"]) {
    const v = fonte[k];
    for (const x of Array.isArray(v) ? v : [v]) { const o = obj(x); if (Object.keys(o).length) candidatos.push({ ...o, ...obj(o.product) }); }
  }
  const produtos = new Set<Produto>(), naoReconhecidos: string[] = [];
  for (const p of candidatos) {
    const cod = ["code", "id", "sku", "product_id", "offer_id"].map((k) => txt(p[k])).find((x) => x && mapa[x]);
    const nome = txt(p.name, p.title, p.product_name);
    const achado = (cod ? mapa[cod] : (Object.keys(PRODUTOS) as Produto[]).find((k) => PRODUTOS[k].nomeRegex.test(nome))) as Produto | undefined;
    if (achado && achado in PRODUTOS) produtos.add(achado); else naoReconhecidos.push(nome || txt(p.code, p.id) || "sem nome");
  }
  return {
    id: txt(b.transaction_id, t.id, b.order_id, b.sale_id, b.id, d.id),
    pago: PAGO.test(status), status,
    email: txt(c.email).toLowerCase(), nome: txt(c.name, c.full_name, c.first_name).split(/\s+/)[0] ?? "",
    produtos: [...produtos], naoReconhecidos, quiz: lerCodigoQuiz(JSON.stringify(corpo) ?? ""),
  };
}
