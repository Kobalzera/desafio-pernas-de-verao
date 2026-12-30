import { readFile } from "node:fs/promises";
import path from "node:path";
import { lerPedido } from "../../../lib/pedido.ts";
import { chaveConfere, criarToken, idPedido } from "../../../lib/token.ts";
import { montarEmail } from "../../../lib/email.ts";
import { arquivoPlano } from "../../../lib/produtos.ts";
import { EMPRESA } from "../../../lib/config.ts";

export const runtime = "nodejs";
const json = (d: unknown, status = 200) => Response.json(d, { status });

export async function POST(req: Request) {
  let corpo: Record<string, unknown>;
  try { corpo = await req.json(); } catch { return json({ erro: "JSON inválido" }, 400); }
  if (!corpo || typeof corpo !== "object") return json({ erro: "JSON inválido" }, 400);

  // Aceita a chave na URL (?chave=), no cabeçalho ou no integration_key da Payt.
  const chaves = [new URL(req.url).searchParams.get("chave"), req.headers.get("x-webhook-secret"), corpo.integration_key];
  if (!chaves.some((c) => chaveConfere(c, process.env.WEBHOOK_SECRET))) return json({ erro: "não autorizado" }, 401);

  let mapa: Record<string, string> = {};
  try { mapa = JSON.parse(process.env.PRODUTOS_MAP || "{}"); } catch { console.error("PRODUTOS_MAP não é um JSON válido"); }
  const p = lerPedido(corpo, mapa);
  if (!p.pago) return json({ ok: true, ignorado: p.status || "sem status" });
  if (!p.id || !p.email) return json({ erro: "pedido sem id ou e-mail" }, 422);
  if (p.naoReconhecidos.length) console.warn("Webhook: produtos não reconhecidos:", p.naoReconhecidos);
  if (!p.produtos.length) return json({ erro: "nenhum produto reconhecido. Confira PRODUTOS_MAP.", produtos: p.naoReconhecidos }, 422);

  const site = (process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin).replace(/\/$/, "");
  const token = criarToken({ i: idPedido(p.id), n: p.quiz?.nivel ?? 0, j: p.quiz?.joelho ? 1 : 0, p: p.produtos });
  const link = `${site}/plano?token=${token}`;
  const chave = process.env.RESEND_API_KEY, de = process.env.EMAIL_REMETENTE;
  if (!chave || !de) { console.error("Webhook: configure RESEND_API_KEY e EMAIL_REMETENTE"); return json({ erro: "e-mail não configurado" }, 500); }

  const { assunto, html, text } = montarEmail(p.nome, link, p.produtos, EMPRESA.email);
  // Sem o nível do quiz, o PDF certo é baixado na área do aluno, depois da escolha.
  const attachments: { filename: string; content: string }[] = [];
  if (p.produtos.includes("desafio") && p.quiz) {
    try {
      const arq = `${arquivoPlano(p.quiz.nivel, p.quiz.joelho)}.pdf`;
      attachments.push({ filename: "desafio-pernas-de-verao.pdf", content: (await readFile(path.join(process.cwd(), "conteudo/pdfs", arq))).toString("base64") });
    } catch { console.error("Webhook: PDF não encontrado, enviando só o link"); }
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json", "Idempotency-Key": `dpv-${idPedido(p.id)}-${p.produtos.join("-")}` },
    body: JSON.stringify({ from: de, to: [p.email], subject: assunto, html, text, attachments }),
  });
  // 502 faz a plataforma tentar de novo; a Idempotency-Key evita e-mail duplicado.
  if (!r.ok) { console.error("Resend respondeu", r.status); return json({ erro: "falha no envio do e-mail" }, 502); }
  return json({ ok: true, produtos: p.produtos });
}
