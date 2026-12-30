import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/webhook/route.ts";
import { lerToken } from "../lib/token.ts";
Object.assign(process.env, { WEBHOOK_SECRET: "chave", RESEND_API_KEY: "x", EMAIL_REMETENTE: "a@exemplo.com", NEXT_PUBLIC_SITE_URL: "https://site.exemplo", TOKEN_SECRET: "segredo-de-teste-1234" });
const enviar = (corpo, chave = "chave") => POST(new Request(`https://site.exemplo/api/webhook?chave=${chave}`, { method: "POST", body: JSON.stringify(corpo) }));
const venda = { transaction_id: "T1", status: "paid", customer: { name: "Ana <b>", email: "ana@exemplo.com" }, product: { name: "Desafio Pernas de Verão" }, link: { sources: { src: "dpv2b10" } } };
test("venda paga envia e-mail com link válido e PDF", async (t) => {
  let env; t.mock.method(globalThis, "fetch", async (u, o) => { env = { u, o, b: JSON.parse(o.body) }; return new Response("{}"); });
  assert.equal((await enviar(venda)).status, 200);
  const a = lerToken(/token=([\w.-]+)/.exec(env.b.text)[1]);
  assert.deepEqual([a.n, a.j, a.p], [2, 1, ["desafio"]]);
  assert.ok(env.b.attachments[0].content.length > 1e5);
  assert.ok(!env.b.html.includes("<b>,") && env.o.headers["Idempotency-Key"]);
  assert.ok(!env.b.text.split("token=")[1].includes("ana@"));
});
test("chave errada, produto desconhecido e falha do e-mail", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response("", { status: 500 }));
  assert.equal((await enviar(venda, "errada")).status, 401);
  assert.equal((await enviar({ ...venda, product: { name: "Outro" } })).status, 422);
  assert.equal((await enviar(venda)).status, 502);
});
