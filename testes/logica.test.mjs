import test from "node:test";
import assert from "node:assert/strict";
import { calcularNivel, codigoQuiz, lerCodigoQuiz, PERGUNTAS } from "../lib/quiz.ts";
import { criarToken, lerToken, idPedido, chaveConfere } from "../lib/token.ts";
import { lerPedido } from "../lib/pedido.ts";
import planos from "../data/planos.json" with { type: "json" };

test("nível segue a regra do briefing", () => {
  const n = (f, a) => calcularNivel({ frequencia: String(f), agachamentos: String(a) });
  assert.deepEqual([n(0, 0), n(1, 0), n(0, 1), n(1, 1), n(0, 2), n(2, 1), n(2, 2)], [1, 1, 1, 2, 2, 2, 3]);
  assert.equal(PERGUNTAS.length, 8); // + carregamento = 9 etapas
});
test("código do quiz vai e volta", () => {
  for (const n of [1, 2, 3]) for (const j of [true, false]) for (const t of ["5", "10", "15"])
    assert.deepEqual(lerCodigoQuiz(`x=${codigoQuiz(n, j, t)}&y`), { nivel: n, joelho: j });
  assert.equal(lerCodigoQuiz("nada"), null);
});
test("token adulterado ou revogado não abre", () => {
  const t = criarToken({ i: idPedido("P1"), n: 2, j: 0, p: ["desafio"] });
  assert.equal(lerToken(t).n, 2);
  const falso = Buffer.from(JSON.stringify({ i: "x", n: 3, j: 0, p: ["verao"] })).toString("base64url") + "." + t.split(".")[1];
  assert.equal(lerToken(falso), null);
  assert.equal(lerToken("lixo"), null);
  process.env.PEDIDOS_REVOGADOS = "P1"; assert.equal(lerToken(t), null); delete process.env.PEDIDOS_REVOGADOS;
  assert.equal(chaveConfere("a", undefined), false);
});
test("pedido pago com order bump", () => {
  const p = lerPedido({ transaction_id: "T9", status: "paid", customer: { name: "Ana Lima", email: "ANA@EXEMPLO.COM" }, product: { code: "F1", name: "Qualquer" }, items: [{ name: "Abdômen e postura em 7 minutos" }], link: { sources: { src: "dpv3b10" } } }, { F1: "desafio" });
  assert.deepEqual([p.pago, p.email, p.nome, p.produtos, p.quiz], [true, "ana@exemplo.com", "Ana", ["desafio", "abdomen"], { nivel: 3, joelho: true }]);
});
test("pedido não pago não libera", () => {
  for (const s of ["waiting_payment", "refunded", "unpaid", "", "canceled"]) assert.equal(lerPedido({ status: s }, {}).pago, false);
});
test("cada treino dura 10 minutos", () => {
  for (const n of Object.values(planos.niveis)) { assert.equal(n.dias.length, 28);
    for (const d of n.dias.filter((x) => x.tipo === "treino")) assert.equal(d.aquecimento.length * 30 + d.circuito.length * (d.trabalho + d.descanso) + d.alongamento.length * 30, 600); }
});
